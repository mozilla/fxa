/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Logger } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { StatsD } from 'hot-shots';
import { MockLoggerProvider } from '@fxa/shared/log';

import {
  ACTIVE_SUBSCRIPTION_STATUSES,
  StripeClient,
  MockStripeConfigProvider,
  StripeApiListFactory,
  StripeCouponFactory,
  StripeCustomerFactory,
  StripeInvoiceFactory,
  StripeInvoiceLineItemTaxFactory,
  StripePriceFactory,
  StripePromotionCodeFactory,
  StripeResponseFactory,
  StripeSubscriptionFactory,
  StripeUpcomingInvoiceFactory,
  StripeAddressFactory,
  StripeSubscriptionItemFactory,
  StripeSubscription,
} from '@fxa/payments/stripe';
import { TaxAddressFactory } from './factories/tax-address.factory';
import { InvoicePreviewFactory } from './invoice.factories';
import { InvoiceManager } from './invoice.manager';
import { stripeInvoiceToInvoicePreviewDTO } from './util/stripeInvoiceToFirstInvoicePreviewDTO';
import { getMinimumChargeAmountForCurrency } from '../lib/util/getMinimumChargeAmountForCurrency';
import {
  ChargeResponseFactory,
  PayPalClient,
  PaypalClientConfig,
} from '@fxa/payments/paypal';
import {
  CurrencyManager,
  MockCurrencyConfigProvider,
} from '@fxa/payments/currency';
import { STRIPE_CUSTOMER_METADATA, STRIPE_INVOICE_METADATA } from './types';
import { MockStatsDProvider, StatsDService } from '@fxa/shared/metrics/statsd';
import { UpgradeCustomerMissingCurrencyInvoiceError } from './customer.error';

jest.mock('../lib/util/stripeInvoiceToFirstInvoicePreviewDTO');
const mockedStripeInvoiceToFirstInvoicePreviewDTO = jest.mocked(
  stripeInvoiceToInvoicePreviewDTO
);

jest.mock('../lib/util/getMinimumChargeAmountForCurrency');
const mockedGetMinimumChargeAmountForCurrency = jest.mocked(
  getMinimumChargeAmountForCurrency
);

describe('InvoiceManager', () => {
  let invoiceManager: InvoiceManager;
  let stripeClient: StripeClient;
  let paypalClient: PayPalClient;
  let mockLogger: LoggerService;
  let mockStatsd: StatsD;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        StripeClient,
        PayPalClient,
        PaypalClientConfig,
        CurrencyManager,
        MockCurrencyConfigProvider,
        MockStripeConfigProvider,
        InvoiceManager,
        MockStatsDProvider,
        MockLoggerProvider,
      ],
    }).compile();

    invoiceManager = module.get(InvoiceManager);
    stripeClient = module.get(StripeClient);
    paypalClient = module.get(PayPalClient);
    mockLogger = module.get(Logger);
    mockStatsd = module.get(StatsDService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('finalizeWithoutAutoAdvance', () => {
    class MockStripeError extends Error {
      raw: { message: string };
      constructor(message: string) {
        super('Invoice already finalized');
        this.raw = { message: message };
      }
    }
    it('works successfully', async () => {
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          auto_advance: false,
        })
      );

      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);

      const result = await invoiceManager.finalizeWithoutAutoAdvance(
        mockInvoice.id
      );
      expect(result).toEqual(mockInvoice);
    });
    it('throws an error when finalizing a non-draft invoice', async () => {
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'open' })
      );
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockRejectedValue(
          new MockStripeError(
            "This invoice is already finalized, you can't re-finalize a non-draft invoice."
          )
        );
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);

      await expect(
        invoiceManager.finalizeWithoutAutoAdvance(mockInvoice.id)
      ).rejects.toThrow();
    });
  });

  describe('safeFinalizeWithoutAutoAdvance', () => {
    class MockStripeError extends Error {
      raw: { message: string };
      constructor(message: string) {
        super('Invoice already finalized');
        this.raw = { message: message };
      }
    }
    it('works successfully', async () => {
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'draft',
          auto_advance: false,
        })
      );

      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);

      const result = await invoiceManager.safeFinalizeWithoutAutoAdvance(
        mockInvoice.id
      );
      expect(result).toEqual(mockInvoice);
    });
    it('allows re-finalization of an invoice', async () => {
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'open' })
      );
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockRejectedValue(
          new MockStripeError(
            "This invoice is already finalized, you can't re-finalize a non-draft invoice."
          )
        );
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);

      const invoice = await invoiceManager.safeFinalizeWithoutAutoAdvance(
        mockInvoice.id
      );
      expect(invoice).toBe(mockInvoice);
      expect(stripeClient.invoicesRetrieve).toHaveBeenCalled();
    });
  });

  describe('previewUpcoming', () => {
    it('returns upcoming invoice', async () => {
      const mockCustomer = StripeCustomerFactory();
      const mockPrice = StripePriceFactory();
      const mockUpcomingInvoice = StripeResponseFactory(
        StripeUpcomingInvoiceFactory()
      );

      const mockTaxAddress = TaxAddressFactory();
      const mockInvoicePreview = InvoicePreviewFactory();

      jest
        .spyOn(stripeClient, 'invoicesCreatePreview')
        .mockResolvedValue(mockUpcomingInvoice);

      mockedStripeInvoiceToFirstInvoicePreviewDTO.mockReturnValue(
        mockInvoicePreview
      );

      const result = await invoiceManager.previewUpcoming({
        priceId: mockPrice.id,
        currency: mockPrice.currency,
        customer: mockCustomer,
        taxAddress: mockTaxAddress,
      });
      expect(result).toEqual(mockInvoicePreview);
    });

    it('returns upcoming invoice with coupon', async () => {
      const mockCustomer = StripeCustomerFactory();
      const mockPrice = StripePriceFactory();
      const mockUpcomingInvoice = StripeResponseFactory(
        StripeUpcomingInvoiceFactory()
      );
      const mockPromotionCode = StripePromotionCodeFactory({
        promotion: {
          type: 'coupon',
          coupon: StripeCouponFactory({
            valid: true,
          }),
        },
      });

      const mockTaxAddress = TaxAddressFactory();
      const mockInvoicePreview = InvoicePreviewFactory();

      jest
        .spyOn(stripeClient, 'promotionCodesList')
        .mockResolvedValue(
          StripeResponseFactory(StripeApiListFactory([mockPromotionCode]))
        );
      jest
        .spyOn(stripeClient, 'invoicesCreatePreview')
        .mockResolvedValue(mockUpcomingInvoice);

      mockedStripeInvoiceToFirstInvoicePreviewDTO.mockReturnValue(
        mockInvoicePreview
      );

      const result = await invoiceManager.previewUpcoming({
        priceId: mockPrice.id,
        currency: mockPrice.currency,
        customer: mockCustomer,
        taxAddress: mockTaxAddress,
        couponCode: mockPromotionCode.code,
      });
      expect(result).toEqual(mockInvoicePreview);
    });
  });

  describe('previewUpcomingUpgrade', () => {
    it('returns upcoming invoice for an upgrade', async () => {
      const mockCustomer = StripeCustomerFactory();
      const mockPrice = StripePriceFactory();
      const mockUpcomingInvoice = StripeResponseFactory(
        StripeUpcomingInvoiceFactory()
      );
      const mockInvoicePreview = InvoicePreviewFactory();
      const mockSubscriptionItem = StripeSubscriptionItemFactory();

      jest
        .spyOn(stripeClient, 'invoicesCreatePreview')
        .mockResolvedValue(mockUpcomingInvoice);

      mockedStripeInvoiceToFirstInvoicePreviewDTO.mockReturnValue(
        mockInvoicePreview
      );

      const result = await invoiceManager.previewUpcomingUpgrade({
        priceId: mockPrice.id,
        customer: mockCustomer,
        fromSubscriptionItem: mockSubscriptionItem,
      });
      expect(result).toEqual(mockInvoicePreview);
    });
  });

  describe('previewUpcomingForUpgrade', () => {
    const mockPrice = StripePriceFactory();
    const mockSubscriptionItem = StripeSubscriptionItemFactory();

    it('returns upcoming invoice for upgrade', async () => {
      const mockCustomer = StripeCustomerFactory({ currency: 'usd' });
      const mockPreviewSubsequentInvoice = InvoicePreviewFactory();
      const mockPreviewUpcomingUpgradeInvoice = InvoicePreviewFactory();

      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockPreviewSubsequentInvoice);
      jest
        .spyOn(invoiceManager, 'previewUpcomingUpgrade')
        .mockResolvedValue(mockPreviewUpcomingUpgradeInvoice);

      const result = await invoiceManager.previewUpcomingForUpgrade({
        priceId: mockPrice.id,
        customer: mockCustomer,
        fromSubscriptionItem: mockSubscriptionItem,
      });

      expect(result).toEqual(mockPreviewUpcomingUpgradeInvoice);
    });

    it('throws an error if customer is missing currency', async () => {
      const mockCustomer = StripeCustomerFactory();

      await expect(
        invoiceManager.previewUpcomingForUpgrade({
          priceId: mockPrice.id,
          customer: mockCustomer,
          fromSubscriptionItem: mockSubscriptionItem,
        })
      ).rejects.toThrow(UpgradeCustomerMissingCurrencyInvoiceError);
    });
  });

  describe('previewUpcomingSubscription', () => {
    it('omits the cancel override when the subscription is not set to cancel', async () => {
      const mockCustomer = StripeCustomerFactory({ currency: 'usd' });
      const mockSubscription = StripeSubscriptionFactory({
        cancel_at_period_end: false,
      });
      const mockUpcomingInvoice = StripeResponseFactory(
        StripeUpcomingInvoiceFactory()
      );
      const mockPreviewUpcomingInvoice = InvoicePreviewFactory();

      const spy = jest
        .spyOn(stripeClient, 'invoicesCreatePreview')
        .mockResolvedValue(mockUpcomingInvoice);

      mockedStripeInvoiceToFirstInvoicePreviewDTO.mockReturnValue(
        mockPreviewUpcomingInvoice
      );

      const result = await invoiceManager.previewUpcomingSubscription({
        customer: mockCustomer,
        subscription: mockSubscription,
      });
      expect(result).toEqual(mockPreviewUpcomingInvoice);
      expect(spy).toHaveBeenCalledWith({
        customer: mockCustomer.id,
        subscription: mockSubscription.id,
      });
    });

    it('previews as renewing when the subscription is set to cancel at period end', async () => {
      const mockCustomer = StripeCustomerFactory({ currency: 'usd' });
      const mockSubscription = StripeSubscriptionFactory({
        cancel_at_period_end: true,
      });
      const mockUpcomingInvoice = StripeResponseFactory(
        StripeUpcomingInvoiceFactory()
      );
      const mockPreviewUpcomingInvoice = InvoicePreviewFactory();

      const spy = jest
        .spyOn(stripeClient, 'invoicesCreatePreview')
        .mockResolvedValue(mockUpcomingInvoice);

      mockedStripeInvoiceToFirstInvoicePreviewDTO.mockReturnValue(
        mockPreviewUpcomingInvoice
      );

      const result = await invoiceManager.previewUpcomingSubscription({
        customer: mockCustomer,
        subscription: mockSubscription,
      });
      expect(result).toEqual(mockPreviewUpcomingInvoice);
      expect(spy).toHaveBeenCalledWith({
        customer: mockCustomer.id,
        subscription: mockSubscription.id,
        subscription_details: {
          cancel_at_period_end: false,
        },
      });
    });

    it('passes empty string discounts when excludeDiscounts is true', async () => {
      const mockCustomer = StripeCustomerFactory({ currency: 'usd' });
      const mockSubscription = StripeSubscriptionFactory();
      const mockUpcomingInvoice = StripeResponseFactory(
        StripeUpcomingInvoiceFactory()
      );
      const mockPreviewUpcomingInvoice = InvoicePreviewFactory();

      const spy = jest
        .spyOn(stripeClient, 'invoicesCreatePreview')
        .mockResolvedValue(mockUpcomingInvoice);

      mockedStripeInvoiceToFirstInvoicePreviewDTO.mockReturnValue(
        mockPreviewUpcomingInvoice
      );

      const result = await invoiceManager.previewUpcomingSubscription({
        customer: mockCustomer,
        subscription: mockSubscription,
        excludeDiscounts: true,
      });
      expect(result).toEqual(mockPreviewUpcomingInvoice);
      expect(spy).toHaveBeenCalledWith({
        customer: mockCustomer.id,
        subscription: mockSubscription.id,
        discounts: '',
      });
    });
  });

  describe('retrieve', () => {
    it('retrieves an invoice', async () => {
      const mockInvoice = StripeResponseFactory(StripeInvoiceFactory());
      const mockResponse = StripeResponseFactory(mockInvoice);

      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockResponse);

      const result = await invoiceManager.retrieve(mockInvoice.id);

      expect(stripeClient.invoicesRetrieve).toHaveBeenCalledWith(
        mockInvoice.id
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('processInvoice', () => {
    it('calls processZeroInvoice when amount is less than minimum amount', async () => {
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          amount_due: 0,
          currency: 'usd',
        })
      );

      mockedGetMinimumChargeAmountForCurrency.mockReturnValue(10);
      jest
        .spyOn(invoiceManager, 'processPayPalZeroInvoice')
        .mockResolvedValue(mockInvoice);
      jest
        .spyOn(invoiceManager, 'processPayPalNonZeroInvoice')
        .mockResolvedValue(StripeResponseFactory(mockInvoice));

      await invoiceManager.processPayPalInvoice(mockInvoice);
      expect(invoiceManager.processPayPalZeroInvoice).toHaveBeenCalledWith(
        mockInvoice.id
      );
      expect(invoiceManager.processPayPalNonZeroInvoice).not.toHaveBeenCalled();
    });

    it('calls InvoiceManager processNonZeroInvoice when amount is greater than minimum amount', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeInvoiceFactory({
        amount_due: 50,
        currency: 'usd',
        customer_shipping: { address: StripeAddressFactory() },
      });

      mockedGetMinimumChargeAmountForCurrency.mockReturnValue(10);
      jest
        .spyOn(stripeClient, 'customersRetrieve')
        .mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'processPayPalZeroInvoice')
        .mockResolvedValue(StripeResponseFactory(mockInvoice));
      jest
        .spyOn(invoiceManager, 'processPayPalNonZeroInvoice')
        .mockResolvedValue(StripeResponseFactory(mockInvoice));

      await invoiceManager.processPayPalInvoice(mockInvoice);

      expect(invoiceManager.processPayPalNonZeroInvoice).toHaveBeenCalledWith(
        mockCustomer,
        mockInvoice
      );
      expect(invoiceManager.processPayPalZeroInvoice).not.toHaveBeenCalled();
    });
  });

  describe('processZeroInvoice', () => {
    it('finalizes invoices with no amount set to zero', async () => {
      const mockInvoice = StripeResponseFactory(StripeInvoiceFactory());

      jest
        .spyOn(invoiceManager, 'safeFinalizeWithoutAutoAdvance')
        .mockResolvedValue(mockInvoice);

      const result = await invoiceManager.processPayPalZeroInvoice(
        mockInvoice.id
      );

      expect(result).toEqual(mockInvoice);
      expect(
        invoiceManager.safeFinalizeWithoutAutoAdvance
      ).toHaveBeenCalledWith(mockInvoice.id);
    });
  });

  describe('processNonZeroInvoice', () => {
    class MockStripeError extends Error {
      raw: { message: string };
      constructor(message: string) {
        super(message);
        this.raw = { message };
      }
    }
    it('successfully processes non-zero invoice', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      const mockPayPalCharge = ChargeResponseFactory({
        paymentStatus: 'Completed',
      });

      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(mockPayPalCharge);
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      const result = await invoiceManager.processPayPalNonZeroInvoice(
        mockCustomer,
        mockInvoice
      );

      expect(result).toEqual(mockInvoice);

      expect(paypalClient.chargeCustomer).toHaveBeenCalledWith({
        amountInCents: mockInvoice.amount_due,
        billingAgreementId:
          mockCustomer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement],
        invoiceNumber: mockInvoice.id,
        currencyCode: mockInvoice.currency,
        countryCode: mockInvoice.customer_shipping?.address?.country,
        idempotencyKey: `${mockInvoice.id}-${mockPaymentAttemptCount}`,
      });
      expect(stripeClient.invoicesFinalizeInvoice).toHaveBeenCalledWith(
        mockInvoice.id,
        { auto_advance: false }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenNthCalledWith(
        1,
        mockInvoice.id,
        {
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]:
              mockPaymentAttemptCount + 1,
          },
        }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenNthCalledWith(
        2,
        mockInvoice.id,
        {
          metadata: {
            [STRIPE_INVOICE_METADATA.PaypalTransactionId]:
              mockPayPalCharge.transactionId,
          },
        }
      );
      expect(stripeClient.invoicesPay).toHaveBeenCalledWith(mockInvoice.id, {
        paid_out_of_band: true,
      });
    });
    it('resolves when the invoice was already marked paid in Stripe', async () => {
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          customer_shipping: { address: StripeAddressFactory() },
        })
      );

      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(
          ChargeResponseFactory({ paymentStatus: 'Completed' })
        );
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesPay')
        .mockRejectedValue(new Error('Invoice is already paid'));

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).resolves.toEqual(mockInvoice);
    });
    it('rejects when marking the invoice paid fails for another reason', async () => {
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          customer_shipping: { address: StripeAddressFactory() },
        })
      );

      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(
          ChargeResponseFactory({ paymentStatus: 'Completed' })
        );
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesPay')
        .mockRejectedValue(new Error('Stripe is unavailable'));

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).rejects.toThrow('Stripe is unavailable');
    });
    it('throws an error if the customer has no paypal agreement id', async () => {
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({ metadata: {} })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          customer_shipping: { address: StripeAddressFactory() },
        })
      );

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).rejects.toThrow();
    });
    it('throws an error for an already-paid invoice', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'paid',
          customer_shipping: { address: StripeAddressFactory() },
        })
      );

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).rejects.toThrow();
    });
    it('throws an error for an uncollectible invoice', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'uncollectible',
          customer_shipping: { address: StripeAddressFactory() },
        })
      );

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).rejects.toThrow();
    });
    it('returns on pending invoices without marking it as paid', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      const mockPayPalCharge = ChargeResponseFactory({
        paymentStatus: 'Pending',
      });

      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(mockPayPalCharge);
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      const result = await invoiceManager.processPayPalNonZeroInvoice(
        mockCustomer,
        mockInvoice
      );

      expect(result).toEqual(mockInvoice);

      expect(paypalClient.chargeCustomer).toHaveBeenCalledWith({
        amountInCents: mockInvoice.amount_due,
        billingAgreementId:
          mockCustomer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement],
        invoiceNumber: mockInvoice.id,
        currencyCode: mockInvoice.currency,
        countryCode: mockInvoice.customer_shipping?.address?.country,
        idempotencyKey: `${mockInvoice.id}-${mockPaymentAttemptCount}`,
      });
      expect(stripeClient.invoicesFinalizeInvoice).toHaveBeenCalledWith(
        mockInvoice.id,
        { auto_advance: false }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenNthCalledWith(
        1,
        mockInvoice.id,
        {
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]:
              mockPaymentAttemptCount + 1,
          },
        }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenCalledTimes(1);
      expect(stripeClient.invoicesPay).not.toHaveBeenCalled();
    });
    it('throws an error for "Denied" paypal transaction state', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      const mockPayPalCharge = ChargeResponseFactory({
        paymentStatus: 'Failed',
      });

      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(mockPayPalCharge);
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).rejects.toThrow();

      expect(paypalClient.chargeCustomer).toHaveBeenCalledWith({
        amountInCents: mockInvoice.amount_due,
        billingAgreementId:
          mockCustomer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement],
        invoiceNumber: mockInvoice.id,
        currencyCode: mockInvoice.currency,
        countryCode: mockInvoice.customer_shipping?.address?.country,
        idempotencyKey: `${mockInvoice.id}-${mockPaymentAttemptCount}`,
      });
      expect(stripeClient.invoicesFinalizeInvoice).toHaveBeenCalledWith(
        mockInvoice.id,
        { auto_advance: false }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenNthCalledWith(
        1,
        mockInvoice.id,
        {
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]:
              mockPaymentAttemptCount + 1,
          },
        }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenCalledTimes(1);
      expect(stripeClient.invoicesPay).not.toHaveBeenCalled();
    });
    it('successfully processes non-zero invoice with tax', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          total_taxes: [StripeInvoiceLineItemTaxFactory({ amount: 100 })],
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      const mockPayPalCharge = ChargeResponseFactory({
        paymentStatus: 'Completed',
      });

      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(mockPayPalCharge);
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      const result = await invoiceManager.processPayPalNonZeroInvoice(
        mockCustomer,
        mockInvoice
      );

      expect(result).toEqual(mockInvoice);

      expect(paypalClient.chargeCustomer).toHaveBeenCalledWith({
        amountInCents: mockInvoice.amount_due,
        billingAgreementId:
          mockCustomer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement],
        invoiceNumber: mockInvoice.id,
        currencyCode: mockInvoice.currency,
        countryCode: mockInvoice.customer_shipping?.address?.country,
        idempotencyKey: `${mockInvoice.id}-${mockPaymentAttemptCount}`,
        taxAmountInCents: 100,
      });
      expect(stripeClient.invoicesFinalizeInvoice).toHaveBeenCalledWith(
        mockInvoice.id,
        { auto_advance: false }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenNthCalledWith(
        1,
        mockInvoice.id,
        {
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]:
              mockPaymentAttemptCount + 1,
          },
        }
      );
      expect(stripeClient.invoicesUpdate).toHaveBeenNthCalledWith(
        2,
        mockInvoice.id,
        {
          metadata: {
            [STRIPE_INVOICE_METADATA.PaypalTransactionId]:
              mockPayPalCharge.transactionId,
          },
        }
      );
      expect(stripeClient.invoicesPay).toHaveBeenCalledWith(mockInvoice.id, {
        paid_out_of_band: true,
      });
    });
    it('successfully handles invoices that were already finalized', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(invoiceManager, 'safeFinalizeWithoutAutoAdvance');

      jest.spyOn(paypalClient, 'chargeCustomer').mockResolvedValue(
        ChargeResponseFactory({
          paymentStatus: 'Completed',
        })
      );
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);

      await invoiceManager.processPayPalNonZeroInvoice(
        mockCustomer,
        mockInvoice
      );

      expect(stripeClient.invoicesFinalizeInvoice).toHaveBeenCalled();
      expect(
        invoiceManager.safeFinalizeWithoutAutoAdvance
      ).toHaveBeenLastCalledWith(mockInvoice.id);
    });

    it('aborts the PayPal charge when invoice finalization fails', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'draft',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );

      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockRejectedValue(
          new MockStripeError('An unexpected error occurred.')
        );
      jest.spyOn(paypalClient, 'chargeCustomer').mockResolvedValue(
        ChargeResponseFactory({
          paymentStatus: 'Completed',
        })
      );
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      await expect(
        invoiceManager.processPayPalNonZeroInvoice(mockCustomer, mockInvoice)
      ).rejects.toThrow('An unexpected error occurred.');

      expect(paypalClient.chargeCustomer).not.toHaveBeenCalled();
      expect(stripeClient.invoicesUpdate).not.toHaveBeenCalled();
      expect(stripeClient.invoicesPay).not.toHaveBeenCalled();
    });

    it('charges the customer when the invoice was already finalized', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      const mockPayPalCharge = ChargeResponseFactory({
        paymentStatus: 'Completed',
      });

      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockRejectedValue(
          new MockStripeError(
            "This invoice is already finalized, you can't re-finalize a non-draft invoice."
          )
        );
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);
      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockResolvedValue(mockPayPalCharge);
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      await invoiceManager.processPayPalNonZeroInvoice(
        mockCustomer,
        mockInvoice
      );

      expect(paypalClient.chargeCustomer).toHaveBeenCalledWith({
        amountInCents: mockInvoice.amount_due,
        billingAgreementId:
          mockCustomer.metadata[STRIPE_CUSTOMER_METADATA.PaypalAgreement],
        invoiceNumber: mockInvoice.id,
        currencyCode: mockInvoice.currency,
        countryCode: mockInvoice.customer_shipping?.address?.country,
        idempotencyKey: `${mockInvoice.id}-${mockPaymentAttemptCount}`,
      });
      expect(stripeClient.invoicesPay).toHaveBeenCalledWith(mockInvoice.id, {
        paid_out_of_band: true,
      });
    });

    it('finalizes the invoice before dispatching the PayPal charge', async () => {
      const mockPaymentAttemptCount = 1;
      const mockCustomer = StripeResponseFactory(
        StripeCustomerFactory({
          metadata: {
            [STRIPE_CUSTOMER_METADATA.PaypalAgreement]: '1',
          },
        })
      );
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'draft',
          currency: 'usd',
          metadata: {
            [STRIPE_INVOICE_METADATA.RetryAttempts]: String(
              mockPaymentAttemptCount
            ),
          },
          customer_shipping: { address: StripeAddressFactory() },
        })
      );
      const mockPayPalCharge = ChargeResponseFactory({
        paymentStatus: 'Completed',
      });
      const callOrder: string[] = [];

      jest
        .spyOn(stripeClient, 'invoicesFinalizeInvoice')
        .mockImplementation(async () => {
          await Promise.resolve();
          callOrder.push('invoicesFinalizeInvoice');
          return mockInvoice;
        });
      jest
        .spyOn(paypalClient, 'chargeCustomer')
        .mockImplementation(async () => {
          callOrder.push('chargeCustomer');
          return mockPayPalCharge;
        });
      jest.spyOn(stripeClient, 'invoicesUpdate').mockResolvedValue(mockInvoice);
      jest
        .spyOn(stripeClient, 'invoicesRetrieve')
        .mockResolvedValue(mockInvoice);
      jest.spyOn(stripeClient, 'invoicesPay').mockResolvedValue(mockInvoice);

      await invoiceManager.processPayPalNonZeroInvoice(
        mockCustomer,
        mockInvoice
      );

      expect(callOrder).toEqual(['invoicesFinalizeInvoice', 'chargeCustomer']);
    });
  });

  describe('retryPaymentForOpenInvoices', () => {
    const mockCustomerId = 'cus_retry123';
    const mockPaymentMethodId = 'pm_retry123';
    const inactiveSubscriptionStatuses: StripeSubscription['status'][] = [
      'canceled',
      'incomplete',
      'incomplete_expired',
      'paused',
      'unpaid',
    ];

    let subscription: StripeSubscription;
    let invoicesPaySpy: jest.SpyInstance;
    let incrementSpy: jest.SpyInstance;
    let warnSpy: jest.SpyInstance;

    const openInvoice = (subscriptionId: string | null = subscription.id) =>
      StripeInvoiceFactory({
        status: 'open',
        customer: mockCustomerId,
        parent: subscriptionId
          ? {
              quote_details: null,
              subscription_details: {
                metadata: null,
                subscription: subscriptionId,
              },
              type: 'subscription_details',
            }
          : null,
      });

    const stubSubscriptions = (subscriptions: StripeSubscription[]) =>
      jest
        .spyOn(stripeClient, 'subscriptionsList')
        .mockResolvedValue(StripeApiListFactory(subscriptions));

    beforeEach(() => {
      subscription = StripeSubscriptionFactory({
        customer: mockCustomerId,
        status: 'past_due',
      });
      stubSubscriptions([subscription]);
      invoicesPaySpy = jest
        .spyOn(stripeClient, 'invoicesPay')
        .mockImplementation((invoiceId) =>
          Promise.resolve(
            StripeResponseFactory(StripeInvoiceFactory({ id: invoiceId }))
          )
        );
      incrementSpy = jest.spyOn(mockStatsd, 'increment');
      warnSpy = jest.spyOn(mockLogger, 'warn');
    });

    const stubOpenInvoices = (invoices: ReturnType<typeof openInvoice>[]) =>
      jest
        .spyOn(stripeClient, 'invoicesList')
        .mockResolvedValue(StripeApiListFactory(invoices));

    it('lists only open invoices collected automatically for the customer', async () => {
      stubOpenInvoices([]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(stripeClient.invoicesList).toHaveBeenCalledWith({
        customer: mockCustomerId,
        status: 'open',
        collection_method: 'charge_automatically',
      });
    });

    it('lists the subscriptions for the customer', async () => {
      stubOpenInvoices([]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(stripeClient.subscriptionsList).toHaveBeenCalledWith({
        customer: mockCustomerId,
      });
    });

    it.each(ACTIVE_SUBSCRIPTION_STATUSES)(
      'attempts payment on an open invoice whose subscription is %s',
      async (status) => {
        subscription = StripeSubscriptionFactory({
          customer: mockCustomerId,
          status,
        });
        stubSubscriptions([subscription]);
        const invoice = openInvoice();
        stubOpenInvoices([invoice]);

        await invoiceManager.retryPaymentForOpenInvoices(
          mockCustomerId,
          mockPaymentMethodId
        );

        expect(invoicesPaySpy).toHaveBeenCalledWith(invoice.id, {
          off_session: true,
          payment_method: mockPaymentMethodId,
        });
      }
    );

    it.each(inactiveSubscriptionStatuses)(
      'does not attempt payment on an open invoice whose subscription is %s',
      async (status) => {
        subscription = StripeSubscriptionFactory({
          customer: mockCustomerId,
          status,
        });
        stubSubscriptions([subscription]);
        stubOpenInvoices([openInvoice()]);

        await invoiceManager.retryPaymentForOpenInvoices(
          mockCustomerId,
          mockPaymentMethodId
        );

        expect(invoicesPaySpy).not.toHaveBeenCalled();
      }
    );

    it('attempts payment only on the invoice of the active subscription when a canceled subscription also has an open invoice', async () => {
      const canceledSubscriptionInvoice = openInvoice(
        'sub_canceledNotListed123'
      );
      const activeSubscriptionInvoice = openInvoice();
      stubOpenInvoices([
        canceledSubscriptionInvoice,
        activeSubscriptionInvoice,
      ]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(invoicesPaySpy).toHaveBeenCalledTimes(1);
      expect(invoicesPaySpy).toHaveBeenCalledWith(
        activeSubscriptionInvoice.id,
        {
          off_session: true,
          payment_method: mockPaymentMethodId,
        }
      );
    });

    it('does not attempt payment on an open invoice that has no subscription', async () => {
      stubOpenInvoices([openInvoice(null)]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(invoicesPaySpy).not.toHaveBeenCalled();
    });

    it('attempts payment on each open invoice with the supplied payment method', async () => {
      const invoice1 = openInvoice();
      const invoice2 = openInvoice();
      stubOpenInvoices([invoice1, invoice2]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(invoicesPaySpy).toHaveBeenCalledTimes(2);
      expect(invoicesPaySpy).toHaveBeenNthCalledWith(1, invoice1.id, {
        off_session: true,
        payment_method: mockPaymentMethodId,
      });
      expect(invoicesPaySpy).toHaveBeenNthCalledWith(2, invoice2.id, {
        off_session: true,
        payment_method: mockPaymentMethodId,
      });
    });

    it('counts a successful charge', async () => {
      stubOpenInvoices([openInvoice()]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(incrementSpy).toHaveBeenCalledWith(
        'invoice_retry_payment_success'
      );
    });

    it('does not attempt payment when there are no open invoices', async () => {
      stubOpenInvoices([]);

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(invoicesPaySpy).not.toHaveBeenCalled();
    });

    it('does not reject when the charge attempt is declined', async () => {
      stubOpenInvoices([openInvoice()]);
      invoicesPaySpy.mockRejectedValue(new Error('Your card was declined'));

      await expect(
        invoiceManager.retryPaymentForOpenInvoices(
          mockCustomerId,
          mockPaymentMethodId
        )
      ).resolves.toBeUndefined();
    });

    it('counts and logs a failed charge attempt', async () => {
      stubOpenInvoices([openInvoice()]);
      invoicesPaySpy.mockRejectedValue(new Error('Your card was declined'));

      await invoiceManager.retryPaymentForOpenInvoices(
        mockCustomerId,
        mockPaymentMethodId
      );

      expect(incrementSpy).toHaveBeenCalledWith(
        'invoice_retry_payment_failure'
      );
      expect(warnSpy).toHaveBeenCalledWith('retryPaymentForOpenInvoices', {
        message: 'Failed to retry payment for open invoices',
        customerId: mockCustomerId,
        error: 'Your card was declined',
      });
    });

    it('does not reject when listing invoices fails', async () => {
      jest
        .spyOn(stripeClient, 'invoicesList')
        .mockRejectedValue(new Error('Stripe API error'));

      await expect(
        invoiceManager.retryPaymentForOpenInvoices(
          mockCustomerId,
          mockPaymentMethodId
        )
      ).resolves.toBeUndefined();
      expect(invoicesPaySpy).not.toHaveBeenCalled();
    });

    it('does not reject when listing subscriptions fails', async () => {
      stubOpenInvoices([openInvoice()]);
      jest
        .spyOn(stripeClient, 'subscriptionsList')
        .mockRejectedValue(new Error('Stripe API error'));

      await expect(
        invoiceManager.retryPaymentForOpenInvoices(
          mockCustomerId,
          mockPaymentMethodId
        )
      ).resolves.toBeUndefined();
      expect(invoicesPaySpy).not.toHaveBeenCalled();
    });
  });
});
