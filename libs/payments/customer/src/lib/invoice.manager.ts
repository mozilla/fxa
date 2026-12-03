/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Inject, Injectable, Logger } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { StatsD } from 'hot-shots';
import { Stripe } from 'stripe';

import { StatsDService } from '@fxa/shared/metrics/statsd';
import {
  ACTIVE_SUBSCRIPTION_STATUSES,
  StripeClient,
  StripeCustomer,
  StripeInvoice,
  StripePromotionCode,
  StripeSubscription,
  StripeSubscriptionItem,
} from '@fxa/payments/stripe';
import {
  ChargeOptions,
  ChargeResponse,
  PayPalClient,
  PayPalClientError,
} from '@fxa/payments/paypal';
import { CurrencyManager } from '@fxa/payments/currency';
import {
  InvoicePreview,
  STRIPE_CUSTOMER_METADATA,
  STRIPE_INVOICE_METADATA,
  TaxAddress,
} from './types';
import { isCustomerTaxEligible } from './util/isCustomerTaxEligible';
import { stripeInvoiceToInvoicePreviewDTO } from './util/stripeInvoiceToFirstInvoicePreviewDTO';
import { getMinimumChargeAmountForCurrency } from './util/getMinimumChargeAmountForCurrency';
import {
  InvalidInvoiceStateCustomerError,
  PayPalPaymentFailedError,
  StripePayPalAgreementNotFoundError,
  TransactionMissingOnPaidInvoiceError,
  UpgradeCustomerMissingCurrencyInvoiceError,
} from './customer.error';

@Injectable()
export class InvoiceManager {
  constructor(
    private stripeClient: StripeClient,
    private paypalClient: PayPalClient,
    private currencyManager: CurrencyManager,
    @Inject(Logger) private log: LoggerService,
    @Inject(StatsDService) private statsd: StatsD
  ) {}

  // Finalize an invoice, rejecting re-finalization of an invoice
  async finalizeWithoutAutoAdvance(invoiceId: string) {
    return this.stripeClient.invoicesFinalizeInvoice(invoiceId, {
      auto_advance: false,
    });
  }

  // Finalize an invoice, permitting re-finalization of an invoice
  async safeFinalizeWithoutAutoAdvance(invoiceId: string) {
    try {
      return await this.finalizeWithoutAutoAdvance(invoiceId);
    } catch (err) {
      // This is Stripe's only unique way of identifying this error. Remove as part of FXA-11460
      if (
        err?.raw?.message !==
        "This invoice is already finalized, you can't re-finalize a non-draft invoice."
      ) {
        throw err;
      } else {
        return this.stripeClient.invoicesRetrieve(invoiceId);
      }
    }
  }

  async previewUpcoming({
    priceId,
    currency,
    customer,
    taxAddress,
    couponCode,
  }: {
    priceId: string;
    currency: string;
    customer?: StripeCustomer;
    taxAddress?: TaxAddress;
    couponCode?: string;
  }): Promise<InvoicePreview> {
    let promoCode: StripePromotionCode | undefined;
    if (couponCode) {
      const promotionCodes = await this.stripeClient.promotionCodesList({
        active: true,
        code: couponCode,
      });
      promoCode = promotionCodes.data.at(0);
    }
    const automaticTax = !!(
      (customer && isCustomerTaxEligible(customer)) ||
      (!customer && taxAddress)
    );

    const shipping = taxAddress
      ? {
          name: '',
          address: {
            country: taxAddress.countryCode,
            postal_code: taxAddress.postalCode,
          },
        }
      : undefined;

    const requestObject: Stripe.InvoiceCreatePreviewParams = {
      currency,
      customer: customer?.id,
      automatic_tax: {
        enabled: automaticTax,
      },
      customer_details: {
        tax_exempt: 'none', // Param required when shipping address not present
        shipping,
      },
      subscription_details: {
        items: [{ price: priceId }],
      },
      discounts: [{ promotion_code: promoCode?.id }],
    };

    const upcomingInvoice =
      await this.stripeClient.invoicesCreatePreview(requestObject);

    return stripeInvoiceToInvoicePreviewDTO(upcomingInvoice);
  }

  async previewUpcomingUpgrade({
    priceId,
    customer,
    fromSubscriptionItem,
    trialEnd,
  }: {
    priceId: string;
    customer: StripeCustomer;
    fromSubscriptionItem: StripeSubscriptionItem;
    trialEnd?: number;
  }): Promise<InvoicePreview> {
    const requestObject: Stripe.InvoiceCreatePreviewParams = {
      customer: customer.id,
      subscription_details: {
        items: [
          {
            price: priceId,
            id: fromSubscriptionItem.id,
          },
        ],
        proration_behavior: 'always_invoice',
        proration_date: Math.floor(Date.now() / 1000),
        ...(trialEnd && { trial_end: trialEnd }),
      },
      subscription: fromSubscriptionItem.subscription,
    };

    const upcomingInvoice =
      await this.stripeClient.invoicesCreatePreview(requestObject);

    return stripeInvoiceToInvoicePreviewDTO(upcomingInvoice);
  }

  async previewUpcomingForUpgrade({
    priceId,
    customer,
    fromSubscriptionItem,
    trialEnd,
  }: {
    priceId: string;
    customer: StripeCustomer;
    fromSubscriptionItem: StripeSubscriptionItem;
    trialEnd?: number;
  }): Promise<InvoicePreview> {
    if (!customer.currency) {
      throw new UpgradeCustomerMissingCurrencyInvoiceError(customer.id);
    }

    // This is a preview of the invoice a customer would receive on checkout of an upgrade
    return this.previewUpcomingUpgrade({
      priceId,
      customer,
      fromSubscriptionItem,
      trialEnd,
    });
  }

  async previewUpcomingSubscription({
    customer,
    subscription,
    excludeDiscounts,
  }: {
    customer: StripeCustomer;
    subscription: StripeSubscription;
    excludeDiscounts?: boolean;
  }): Promise<InvoicePreview> {
    const upcomingInvoice = await this.stripeClient.invoicesCreatePreview({
      customer: customer.id,
      subscription: subscription.id,
      ...(subscription.cancel_at_period_end
        ? { subscription_details: { cancel_at_period_end: false } }
        : {}),
      ...(excludeDiscounts ? { discounts: '' } : {}),
    });

    return stripeInvoiceToInvoicePreviewDTO(upcomingInvoice);
  }

  /**
   * Fetch the invoice preview for the latest invoice associated with a cart
   */
  async preview(invoiceId: string): Promise<InvoicePreview> {
    const invoice = await this.retrieve(invoiceId);
    return stripeInvoiceToInvoicePreviewDTO(invoice);
  }

  /**
   * Retrieves an invoice
   */
  async retrieve(invoiceId: string) {
    return this.stripeClient.invoicesRetrieve(invoiceId);
  }

  /**
   * Voids an invoice. Invoice must be in Open or Uncollectable states.
   */
  async void(invoiceId: string) {
    return this.stripeClient.invoicesVoid(invoiceId);
  }

  /**
   * Process an invoice when amount is greater than minimum amount
   */
  async processPayPalNonZeroInvoice(
    customer: StripeCustomer,
    invoice: StripeInvoice,
    ipaddress?: string
  ) {
    if (!customer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement]) {
      throw new StripePayPalAgreementNotFoundError(customer.id);
    }
    if (invoice.status === 'paid') {
      if (!invoice.metadata?.[STRIPE_INVOICE_METADATA.PaypalTransactionId]) {
        throw new TransactionMissingOnPaidInvoiceError(invoice.id, customer.id);
      }
      return invoice;
    } else if (!['draft', 'open'].includes(invoice.status ?? '')) {
      throw new InvalidInvoiceStateCustomerError(
        invoice.id,
        invoice.status ?? undefined
      );
    }

    const countryCode =
      invoice.customer_shipping?.address?.country ??
      this.currencyManager.getDefaultCountryForCurrency(invoice.currency);
    if (!countryCode) {
      throw new Error(
        'No valid country code could be found for invoice or currency'
      );
    }

    // PayPal allows for idempotent retries on payment attempts to prevent double charging.
    const paymentAttemptCount = parseInt(
      invoice?.metadata?.[STRIPE_INVOICE_METADATA.RetryAttempts] ?? '0'
    );
    const idempotencyKey = `${invoice.id}-${paymentAttemptCount}`;

    const taxAmountInCents = invoice.total_taxes?.length
      ? invoice.total_taxes.reduce((total, tax) => total + tax.amount, 0)
      : null;

    // Charge the customer on PayPal
    const chargeOptions = {
      amountInCents: invoice.amount_due,
      billingAgreementId:
        customer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement],
      invoiceNumber: invoice.id,
      currencyCode: invoice.currency,
      countryCode,
      idempotencyKey,
      ...(ipaddress && { ipaddress }),
      ...(taxAmountInCents !== null && { taxAmountInCents }),
    } satisfies ChargeOptions;
    let paypalCharge: ChargeResponse;
    try {
      // Charge the PayPal customer after the invoice is finalized to prevent charges with a failed invoice
      await this.safeFinalizeWithoutAutoAdvance(invoice.id);
      paypalCharge = await this.paypalClient.chargeCustomer(chargeOptions);
    } catch (error) {
      if (PayPalClientError.hasPayPalNVPError(error)) {
        PayPalClientError.throwPaypalCodeError(error);
      }
      throw error;
    }

    // update Stripe payment charge attempt count
    const updatedPaymentAttemptCount = paymentAttemptCount + 1;
    let updatedInvoice = await this.stripeClient.invoicesUpdate(invoice.id, {
      metadata: {
        [STRIPE_INVOICE_METADATA.RetryAttempts]: updatedPaymentAttemptCount,
      },
    });

    // Process the transaction by PayPal charge status
    switch (paypalCharge.paymentStatus) {
      case 'Completed':
      case 'Processed':
        [updatedInvoice] = await Promise.all([
          this.stripeClient.invoicesUpdate(invoice.id, {
            metadata: {
              [STRIPE_INVOICE_METADATA.PaypalTransactionId]:
                paypalCharge.transactionId,
            },
          }),
          this.markInvoicePaidOutOfBand(invoice.id),
        ]);

        return await this.stripeClient.invoicesRetrieve(updatedInvoice.id);
      case 'Pending':
      case 'In-Progress':
        return updatedInvoice;
      case 'Denied':
      case 'Failed':
      case 'Voided':
      case 'Expired':
      default:
        throw new PayPalPaymentFailedError(
          customer.id,
          paypalCharge.paymentStatus
        );
    }
  }

  /**
   * Marks an invoice paid without collecting funds, for money already received
   * out of band (PayPal). Does not charge a payment method.
   */
  private async markInvoicePaidOutOfBand(invoiceId: string) {
    try {
      await this.stripeClient.invoicesPay(invoiceId, {
        paid_out_of_band: true,
      });
    } catch (err) {
      if (err?.message?.includes('Invoice is already paid')) {
        // This was already marked paid, we can ignore the error.
        return;
      }
      throw err;
    }
  }

  /**
   * Finalize and process a draft invoice that has no amounted owed.
   */
  async processPayPalZeroInvoice(invoiceId: string) {
    // It appears for subscriptions that do not require payment, the invoice
    // transitions to paid automatially.
    // https://stripe.com/docs/billing/invoices/subscription#sub-invoice-lifecycle
    return this.safeFinalizeWithoutAutoAdvance(invoiceId);
  }

  /**
   * Attempt immediate payment on the open invoices of a customer's active
   * subscriptions, so someone who fixes their card does not wait for Stripe's
   * automatic retry (24h+).
   */
  async retryPaymentForOpenInvoices(
    customerId: string,
    paymentMethodId: string
  ): Promise<void> {
    try {
      const [invoices, subscriptions] = await Promise.all([
        this.stripeClient.invoicesList({
          customer: customerId,
          status: 'open',
          collection_method: 'charge_automatically',
        }),
        this.stripeClient.subscriptionsList({ customer: customerId }),
      ]);

      const activeSubscriptionIds = new Set(
        subscriptions.data
          .filter((sub) => ACTIVE_SUBSCRIPTION_STATUSES.includes(sub.status))
          .map((sub) => sub.id)
      );

      for (const invoice of invoices.data) {
        const subscriptionId =
          invoice.parent?.subscription_details?.subscription;
        if (!subscriptionId || !activeSubscriptionIds.has(subscriptionId)) {
          continue;
        }

        await this.stripeClient.invoicesPay(invoice.id, {
          off_session: true,
          payment_method: paymentMethodId,
        });
        this.statsd.increment('invoice_retry_payment_success');
      }
    } catch (err) {
      this.statsd.increment('invoice_retry_payment_failure');
      this.log.warn('retryPaymentForOpenInvoices', {
        message: 'Failed to retry payment for open invoices',
        customerId,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  /**
   * Process an invoice
   * If amount is less than minimum amount, call processZeroInvoice
   * If amount is greater than minimum amount, call processNonZeroInvoice (legacy PaypalHelper processInvoice)
   */
  async processPayPalInvoice(invoice: StripeInvoice) {
    if (!invoice.customer) throw new Error('Customer not present on invoice');
    const amountInCents = invoice.amount_due;

    if (amountInCents < getMinimumChargeAmountForCurrency(invoice.currency)) {
      return await this.processPayPalZeroInvoice(invoice.id);
    }

    const customer = await this.stripeClient.customersRetrieve(
      invoice.customer
    );
    if (customer.deleted)
      throw new Error('Processing paypal invoice on deleted customer');

    return await this.processPayPalNonZeroInvoice(customer, invoice);
  }
}
