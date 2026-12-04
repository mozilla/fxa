/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Inject, Injectable, Logger } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import * as Sentry from '@sentry/node';
import assert from 'assert';
import assertNotNull from 'assert';
import { StatsD } from 'hot-shots';

import {
  CustomerManager,
  CouponErrorCannotRedeem,
  InvoiceManager,
  SubplatInterval,
  PromotionCodeManager,
  SubscriptionManager,
  InvoicePreview,
  PaymentMethodManager,
  CustomerSessionManager,
  PaymentIntentManager,
  retrieveSubscriptionItem,
  TaxAddress,
  PriceManager,
  getSubplatInterval,
  SetupIntentManager,
  PromotionCodeError,
  STRIPE_INVOICE_METADATA,
  STRIPE_SUBSCRIPTION_METADATA,
  SubPlatPaymentMethodType,
} from '@fxa/payments/customer';
import {
  EligibilityService,
  EligibilityStatus,
} from '@fxa/payments/eligibility';
import {
  AccountCustomerManager,
  AccountCustomerNotFoundError,
  ACTIVE_SUBSCRIPTION_STATUSES,
  type StripeCustomer,
  type StripeSubscription,
} from '@fxa/payments/stripe';
import {
  FreeTrial,
  ProductConfigError,
  ProductConfigurationManager,
} from '@fxa/shared/cms';
import { CurrencyManager } from '@fxa/payments/currency';
import { AccountManager } from '@fxa/shared/account/account';
import {
  CartEligibilityStatus,
  CartErrorReasonId,
  CartState,
} from '@fxa/shared/db/mysql/account';
import { SanitizeExceptions } from '@fxa/shared/error';
import { StatsDService } from '@fxa/shared/metrics/statsd';
import {
  CHECKOUT_EVENT_EMITTER_TOKEN,
  type CheckoutEventEmitter,
  type CommonMetrics,
} from '@fxa/payments/metrics';

import {
  PaidInvoiceOnFailedCartError,
  CartIntentNotFoundError,
  PaidPaymentIntendOnFailedCartError,
  SuccessfulIntentMissingPaymentMethodCartError,
  FinalizeWithoutUidCartError,
  TaxAndCurrencyRequiredCartError,
  UpdateStripeProcessingCartError,
  UpdatePayPalProcessingCartError,
  CartSetupInvalidPromoCodeError,
  CartRestartInvalidPromoCodeError,
  CartCouldNotRetrievePriceForCurrencyWhenAttemptingToGetCartCartError,
  GetCartSubscriptionIdCartError,
  SetupCartCurrencyNotFoundError,
  SetupCartAccountNotFoundError,
  UpdateCartCurrencyNotFoundError,
  FinalizeWithoutSubscriptionIdCartError,
  FinalizeWithoutSubscriptionCartError,
  InvalidPromoCodeCartError,
  CartVersionMismatchError,
  CartInvalidStateForActionError,
  GetCartMissingTaxAddressError,
  GetCartFromPriceMissingError,
  GetCartCustomerMissingError,
  GetCartSubscriptionMissingError,
  GetCartPaymentInfoMissingError,
  GetCartLatestInvoicePreviewMissingError,
  GetCartFailureFromPriceMissingError,
  GetCartIntervalMissingError,
  GetCartUnitAmountForCurrencyMissingError,
  GetCartPriceForCurrencyRecurringMissingError,
  SubmitNeedsInputCustomerIdMissingError,
  SubmitNeedsInputSubscriptionIdMissingError,
  SubmitNeedsInputUidMissingError,
  CartSubscriptionDeletionFailedError,
} from './cart.error';
import { CartManager } from './cart.manager';
import type {
  CartDTO,
  FromPrice,
  GetNeedsInputResponse,
  NoInputNeededResponse,
  PaymentInfo,
  ResultCart,
  SetupCart,
  StripeHandleNextActionResponse,
  UpdateCart,
  UpdateCartInput,
} from './cart.types';
import { NeedsInputType } from './cart.types';
import {
  handleEligibilityStatusMap,
  convertStripePaymentMethodTypeToSubPlat,
} from './cart.utils';
import { SubmitNeedsInputFailedError } from './checkout.error';
import { CheckoutService } from './checkout.service';
import { resolveErrorInstance } from './util/resolveErrorInstance';
import { isPaymentIntentId } from './util/isPaymentIntentId';
import { isPaymentIntent } from './util/isPaymentIntent';
import { throwIntentFailedError } from './util/throwIntentFailedError';
import type { SubscriptionAttributionParams } from './checkout.types';
import { handleException } from '@fxa/shared/error';
import type { AsyncLocalStorage } from 'async_hooks';
import { AsyncLocalStorageCart } from './cart-als.provider';
import type { CartStore } from './cart-als.types';

type Constructor<T> = new (...args: any[]) => T;
type ResultCartWithTaxAddressAndCurrency = ResultCart & {
  taxAddress: TaxAddress;
  currency: string;
};
interface WrapWithCartCatchOptions {
  errorAllowList?: Constructor<Error>[];
  // Invoked after the cart is finalized to FAIL. Only the submit-attempt call
  // sites (checkoutCartWithStripe, checkoutCartWithPaypal, submitNeedsInput)
  // pass this so that pay_setup.fail Glean telemetry fires for genuine
  // checkout failures and not for incidental wrapWithCartCatch failures in
  // other cart operations (updateCart, restartCart, getNeedsInput, …).
  // The cart has its errorReasonId already set by finishErrorCart, so the
  // callback can read it from the cart record itself.
  onCheckoutFail?: (cart: ResultCart) => Promise<void>;
}

const IGNORED_EXPECTED_ERRORS_STATSD = new Set([
  'PromotionCodePriceNotValidError',
  'PromotionCodeNotFoundError',
  'CouponErrorInvalidCode',
]);

@Injectable()
export class CartService {
  constructor(
    private accountCustomerManager: AccountCustomerManager,
    private accountManager: AccountManager,
    @Inject(AsyncLocalStorageCart)
    private asyncLocalStorage: AsyncLocalStorage<CartStore>,
    private cartManager: CartManager,
    private checkoutService: CheckoutService,
    @Inject(CHECKOUT_EVENT_EMITTER_TOKEN)
    private checkoutEmitter: CheckoutEventEmitter,
    private currencyManager: CurrencyManager,
    private customerManager: CustomerManager,
    private customerSessionManager: CustomerSessionManager,
    private eligibilityService: EligibilityService,
    private invoiceManager: InvoiceManager,
    @Inject(Logger) private log: LoggerService,
    private paymentMethodManager: PaymentMethodManager,
    private paymentIntentManager: PaymentIntentManager,
    private setupIntentManager: SetupIntentManager,
    private priceManager: PriceManager,
    private productConfigurationManager: ProductConfigurationManager,
    private promotionCodeManager: PromotionCodeManager,
    private subscriptionManager: SubscriptionManager,
    @Inject(StatsDService) private statsd: StatsD
  ) {}

  /**
   * Should be used to wrap any method that mutates an existing cart.
   * This transforms errors into a cart error reason ID and finalizes the cart with an error.
   */
  private async wrapWithCartCatch<T>(
    cartId: string,
    method: () => Promise<T>
  ): Promise<T>;
  private async wrapWithCartCatch<T>(
    cartId: string,
    options: WrapWithCartCatchOptions,
    method: () => Promise<T>
  ): Promise<T>;
  private async wrapWithCartCatch<T>(
    cartId: string,
    arg2: WrapWithCartCatchOptions | (() => Promise<T>),
    arg3?: () => Promise<T>
  ): Promise<T> {
    let options: WrapWithCartCatchOptions | undefined;
    let method: () => Promise<T>;
    if (typeof arg2 === 'function') {
      method = arg2;
    } else {
      options = arg2;
      method = arg3 as () => Promise<T>;
    }
    try {
      return await method();
    } catch (error) {
      // If the error is in the allowlist, rethrow it
      if (
        error instanceof Error &&
        options?.errorAllowList &&
        options.errorAllowList.some((ErrorClass) => error instanceof ErrorClass)
      ) {
        throw error;
      }

      if (error.name && IGNORED_EXPECTED_ERRORS_STATSD.has(error.name)) {
        this.statsd.increment('checkout_failure_ignored_error', {
          errorName: error.name,
        });
      }
      const errorReasonId = resolveErrorInstance(error);

      this.statsd.increment('checkout_failure_unexpected', {
        errorReasonId,
      });

      try {
        await this.cartManager.finishErrorCart(cartId, {
          errorReasonId,
        });

        const cart = await this.cartManager.fetchCartById(cartId);
        const store = this.asyncLocalStorage.getStore();
        const subscriptionId =
          cart.stripeSubscriptionId || store?.checkout.subscriptionId;

        // Gated emission: pay_setup.fail fires only when the caller opts
        // in via onCheckoutFail. Submit-attempt call sites do; cart-edit
        // / read-only paths (updateCart, restartCart, getNeedsInput) do
        // not, so an incidental error in those paths does not skew the
        // checkout conversion numbers.
        if (options?.onCheckoutFail) {
          await options.onCheckoutFail(cart);
        }

        if (subscriptionId) {
          const subscription =
            await this.subscriptionManager.retrieve(subscriptionId);
          let invoice = subscription.latest_invoice
            ? await this.invoiceManager.retrieve(subscription.latest_invoice)
            : undefined;
          // Finalizing a $0 draft moves it straight to paid, which cannot be voided
          if (invoice?.status === 'draft') {
            invoice = await this.invoiceManager.safeFinalizeWithoutAutoAdvance(
              invoice.id
            );
          }
          if (invoice) {
            // A PayPal transaction id means money was captured even if Stripe
            // has not yet recorded the invoice as paid
            const invoiceStatus = invoice.metadata?.[
              STRIPE_INVOICE_METADATA.PaypalTransactionId
            ]
              ? 'paid'
              : invoice.status;
            switch (invoiceStatus) {
              case 'open':
              case 'uncollectible':
                await this.invoiceManager.void(invoice.id);
                break;
              case 'paid':
                const paidInvoiceError = new PaidInvoiceOnFailedCartError(
                  cartId,
                  invoice.id,
                  error,
                  cart.stripeCustomerId ?? undefined
                );
                this.log.error(paidInvoiceError);

                // swallow the error to allow cancellation of the subscription only when payment total is 0
                if (invoice.total !== 0) {
                  this.statsd.increment('non_zero_paid_invoice_on_failed_cart');
                  Sentry.captureException(paidInvoiceError, {
                    extra: {
                      cartId,
                    },
                  });
                  throw paidInvoiceError;
                }
            }
          }

          if (cart.stripeIntentId) {
            const intent = isPaymentIntentId(cart.stripeIntentId)
              ? await this.paymentIntentManager.retrieve(cart.stripeIntentId)
              : await this.setupIntentManager.retrieve(cart.stripeIntentId);
            if (intent?.status === 'succeeded') {
              throw new PaidPaymentIntendOnFailedCartError(
                cartId,
                intent.id,
                cart.stripeCustomerId ?? undefined
              );
            }

            if (!isPaymentIntentId(cart.stripeIntentId)) {
              try {
                await this.setupIntentManager.cancel(intent.id, intent.status);
              } catch (e) {
                // swallow the error to allow cancellation of the subscription
                this.log.error(e);
                Sentry.captureException(e, {
                  extra: {
                    cartId,
                  },
                });
              }
            }
          }

          const isZeroPaidInvoice =
            invoice?.status === 'paid' && invoice.total === 0;
          // Card subscriptions start incomplete and expire once their first
          // invoice is voided. PayPal (send_invoice) subscriptions start
          // active, so they must be cancelled explicitly.
          const isActiveSubscription = ACTIVE_SUBSCRIPTION_STATUSES.includes(
            subscription.status
          );
          // Another request on the same cart can fail while the creating
          // attempt is still collecting payment
          const isCreatedByThisAttempt =
            store?.checkout.subscriptionId === subscriptionId;

          if (cart.eligibilityStatus === CartEligibilityStatus.CREATE) {
            if (
              isZeroPaidInvoice ||
              (isActiveSubscription && isCreatedByThisAttempt)
            ) {
              try {
                await this.subscriptionManager.update(subscriptionId, {
                  metadata: {
                    [STRIPE_SUBSCRIPTION_METADATA.SuppressCancellationEmail]:
                      'true',
                  },
                });
                await this.subscriptionManager.cancel(subscriptionId, {
                  cancellation_details: {
                    comment: 'Automatic Cancellation: Cart checkout failed.',
                  },
                });
              } catch (e) {
                if (
                  e.code === 'resource_missing' ||
                  e.message?.startsWith('No such subscription')
                ) {
                  this.log.log(
                    'cartService.wrapWithCartCatch.subscriptionNotFound',
                    {
                      subscriptionId,
                      eligibilityStatus: cart.eligibilityStatus,
                      offeringId: cart.offeringConfigId,
                      interval: cart.interval,
                    }
                  );
                  this.statsd.increment(
                    'subscription_deletion_failed_not_found'
                  );
                } else {
                  throw new CartSubscriptionDeletionFailedError(
                    cartId,
                    subscriptionId,
                    e
                  );
                }
              }
            }
          } else {
            this.statsd.increment(
              'checkout_failure_subscription_not_cancelled'
            );

            this.log.log(
              'cartService.wrapWithCartCatch.subscriptionNotCancelled',
              {
                eligibilityStatus: cart.eligibilityStatus,
                offeringId: cart.offeringConfigId,
                interval: cart.interval,
              }
            );
          }
        }
      } catch (e) {
        // All errors thrown during the cleanup process should go to Sentry
        Sentry.captureException(e, {
          extra: {
            cartId,
          },
        });
      }

      throw error;
    }
  }

  @SanitizeExceptions()
  async getCoupon(args: {
    cartId: string;
    version: number;
  }): Promise<{ couponCode: string | null }> {
    const cart = await this.cartManager.fetchAndValidateCartVersion(
      args.cartId,
      args.version
    );

    return {
      couponCode: cart.couponCode,
    };
  }

  private async evaluateIsFreeTrial(args: {
    uid?: string;
    offeringConfigId: string;
    countryCode: string;
    interval: SubplatInterval;
    cartEligibilityStatus: CartEligibilityStatus;
  }): Promise<boolean> {
    if (args.cartEligibilityStatus !== CartEligibilityStatus.CREATE) {
      return false;
    }

    if (!args.uid) {
      return !!(await this.checkoutService.getProductFreeTrialOffer({
        offeringConfigId: args.offeringConfigId,
        countryCode: args.countryCode,
        interval: args.interval,
      }));
    } else {
      const { offer, userEligible } =
        await this.checkoutService.getFreeTrialEligibility({
          uid: args.uid,
          offeringConfigId: args.offeringConfigId,
          countryCode: args.countryCode,
          interval: args.interval,
          eligibilityStatus: EligibilityStatus.CREATE,
        });
      return !!offer && !!userEligible;
    }
  }

  /**
   * Initialize a brand new cart
   * **Note**: This method is currently a placeholder. The arguments will likely change, and the internal implementation is far from complete.
   */
  @SanitizeExceptions({
    allowlist: [
      CouponErrorCannotRedeem,
      InvalidPromoCodeCartError,
      ProductConfigError,
      SetupCartAccountNotFoundError,
    ],
  })
  async setupCart(args: {
    interval: SubplatInterval;
    offeringConfigId: string;
    taxAddress: TaxAddress;
    experiment?: string;
    promoCode?: string;
    uid?: string;
  }): Promise<ResultCart> {
    const currency = this.currencyManager.getCurrencyForCountry(
      args.taxAddress.countryCode
    );
    if (!currency) {
      throw new SetupCartCurrencyNotFoundError(
        currency,
        args.taxAddress.countryCode
      );
    }

    if (args.uid) {
      const accounts = await this.accountManager.getAccounts([args.uid]);
      if (accounts.length === 0) {
        throw new SetupCartAccountNotFoundError(args.uid);
      }
    }

    let accountCustomer;
    if (args.uid) {
      accountCustomer = await this.accountCustomerManager
        .getAccountCustomerByUid(args.uid)
        .catch((error) => {
          if (!(error instanceof AccountCustomerNotFoundError)) {
            throw error;
          }
        });
    }

    const customerPromise = accountCustomer?.stripeCustomerId
      ? await this.customerManager.retrieve(accountCustomer?.stripeCustomerId)
      : undefined;

    const [customer, price, eligibility] = await Promise.all([
      customerPromise,
      this.productConfigurationManager.retrieveStripePrice(
        args.offeringConfigId,
        args.interval
      ),
      this.eligibilityService.checkEligibility(
        args.interval,
        args.offeringConfigId,
        args.uid,
        accountCustomer?.stripeCustomerId
      ),
    ]);

    const cartEligibilityStatus =
      handleEligibilityStatusMap[eligibility.subscriptionEligibilityResult];

    let couponCode = args.promoCode;
    const checkoutAmount = await this.checkoutService.determineCheckoutAmount({
      eligibility,
      priceId: price.id,
      currency,
      taxAddress: args.taxAddress,
      customer,
    });
    if (cartEligibilityStatus === CartEligibilityStatus.UPGRADE) {
      // Coupons are currently not supported by upgrades
      couponCode = undefined;
    } else {
      if (couponCode) {
        try {
          await this.promotionCodeManager.assertValidForPriceAndCustomer(
            couponCode,
            price,
            currency,
            customer,
            args.taxAddress
          );
        } catch (error) {
          throw new CartSetupInvalidPromoCodeError(
            couponCode,
            args.offeringConfigId,
            error
          );
        }
      }
    }

    const isFreeTrial = await this.evaluateIsFreeTrial({
      uid: args.uid,
      offeringConfigId: args.offeringConfigId,
      countryCode: args.taxAddress.countryCode,
      interval: args.interval,
      cartEligibilityStatus,
    });

    const createCartParams: SetupCart = {
      interval: args.interval,
      offeringConfigId: args.offeringConfigId,
      amount: checkoutAmount,
      uid: args.uid,
      stripeCustomerId: accountCustomer?.stripeCustomerId || undefined,
      experiment: args.experiment,
      taxAddress: args.taxAddress,
      currency,
      eligibilityStatus: cartEligibilityStatus,
      couponCode,
      isFreeTrial,
    };

    if (eligibility.subscriptionEligibilityResult === EligibilityStatus.SAME) {
      return this.cartManager.createErrorCart(
        createCartParams,
        CartErrorReasonId.CART_ELIGIBILITY_STATUS_SAME
      );
    }

    if (cartEligibilityStatus === CartEligibilityStatus.INVALID) {
      return this.cartManager.createErrorCart(
        createCartParams,
        CartErrorReasonId.CART_ELIGIBILITY_STATUS_INVALID
      );
    }

    if (cartEligibilityStatus === CartEligibilityStatus.DOWNGRADE) {
      return this.cartManager.createErrorCart(
        createCartParams,
        CartErrorReasonId.CART_ELIGIBILITY_STATUS_DOWNGRADE
      );
    }

    if (cartEligibilityStatus === CartEligibilityStatus.BLOCKED_IAP) {
      return this.cartManager.createErrorCart(
        createCartParams,
        CartErrorReasonId.IAP_BLOCKED_CONTACT_SUPPORT
      );
    }
    return this.cartManager.createCart(createCartParams);
  }

  /**
   * Create a new cart with the contents of an existing cart, in the initial state.
   */
  @SanitizeExceptions({ allowlist: [InvalidPromoCodeCartError] })
  async restartCart(cartId: string): Promise<ResultCart> {
    return this.wrapWithCartCatch(cartId, async () => {
      const oldCart = await this.cartManager.fetchCartById(cartId);

      if (oldCart.couponCode) {
        try {
          const price =
            await this.productConfigurationManager.retrieveStripePrice(
              oldCart.offeringConfigId,
              oldCart.interval as SubplatInterval
            );

          await this.promotionCodeManager.assertValidPromotionCodeNameForPrice(
            oldCart.couponCode,
            price,
            oldCart.currency
          );
        } catch (error) {
          throw new CartRestartInvalidPromoCodeError(
            oldCart.couponCode,
            oldCart.offeringConfigId,
            error,
            cartId
          );
        }
      }

      const accountCustomer = oldCart.uid
        ? await this.accountCustomerManager
            .getAccountCustomerByUid(oldCart.uid)
            .catch((error) => {
              if (!(error instanceof AccountCustomerNotFoundError)) {
                throw error;
              }
            })
        : undefined;

      if (!(oldCart.taxAddress && oldCart.currency)) {
        throw new TaxAndCurrencyRequiredCartError(
          oldCart.id,
          oldCart.taxAddress ?? undefined,
          oldCart.currency
        );
      }

      const eligibility = await this.eligibilityService.checkEligibility(
        oldCart.interval as SubplatInterval,
        oldCart.offeringConfigId,
        oldCart.uid,
        accountCustomer?.stripeCustomerId
      );
      const cartEligibilityStatus =
        handleEligibilityStatusMap[eligibility.subscriptionEligibilityResult];

      const createCartParams: SetupCart = {
        uid: oldCart.uid,
        interval: oldCart.interval,
        offeringConfigId: oldCart.offeringConfigId,
        experiment: oldCart.experiment || undefined,
        taxAddress: oldCart.taxAddress,
        currency: oldCart.currency,
        couponCode: oldCart.couponCode || undefined,
        stripeCustomerId: accountCustomer?.stripeCustomerId || undefined,
        amount: oldCart.amount,
        eligibilityStatus: cartEligibilityStatus,
        isFreeTrial: oldCart.isFreeTrial,
      };

      if (
        eligibility.subscriptionEligibilityResult === EligibilityStatus.SAME
      ) {
        return this.cartManager.createErrorCart(
          createCartParams,
          CartErrorReasonId.CART_ELIGIBILITY_STATUS_SAME
        );
      }

      if (cartEligibilityStatus === CartEligibilityStatus.INVALID) {
        return this.cartManager.createErrorCart(
          createCartParams,
          CartErrorReasonId.CART_ELIGIBILITY_STATUS_INVALID
        );
      }

      if (cartEligibilityStatus === CartEligibilityStatus.DOWNGRADE) {
        return this.cartManager.createErrorCart(
          createCartParams,
          CartErrorReasonId.CART_ELIGIBILITY_STATUS_DOWNGRADE
        );
      }

      if (cartEligibilityStatus === CartEligibilityStatus.BLOCKED_IAP) {
        return this.cartManager.createErrorCart(
          createCartParams,
          CartErrorReasonId.IAP_BLOCKED_CONTACT_SUPPORT
        );
      }
      return await this.cartManager.createCart(createCartParams);
    });
  }

  @SanitizeExceptions()
  async checkoutCartWithStripe(
    cartId: string,
    version: number,
    confirmationTokenId: string,
    attribution: SubscriptionAttributionParams,
    requestArgs: CommonMetrics,
    sessionUid?: string
  ) {
    const onCheckoutFail = async (cart: ResultCart) => {
      await this.checkoutEmitter.emit('checkoutFail', {
        ...requestArgs,
        params: {
          ...requestArgs.params,
          cartId: cart.id,
          offeringId: cart.offeringConfigId,
          interval: cart.interval,
        },
      });
    };
    return this.wrapWithCartCatch(cartId, { onCheckoutFail }, async () => {
      let updatedCart: ResultCart | null = null;
      try {
        //Ensure that the cart version matches the value passed in from FE
        await this.cartManager.fetchAndValidateCartVersion(cartId, version);

        await this.cartManager.setProcessingCart(cartId);

        // Ensure we have a positive lock on the processing cart
        updatedCart = await this.cartManager.fetchAndValidateCartVersion(
          cartId,
          version + 1
        );
      } catch (error) {
        throw new UpdateStripeProcessingCartError(cartId, error);
      }

      this.asyncLocalStorage.run(
        { checkout: { subscriptionId: undefined } },
        () => {
          // Intentionally non-blocking
          this.wrapWithCartCatch(cartId, { onCheckoutFail }, async () => {
            await this.checkoutService.payWithStripe(
              updatedCart,
              confirmationTokenId,
              attribution,
              requestArgs,
              sessionUid
            );
          }).catch((error) => {
            handleException({
              error,
              className: 'CartService',
              methodName: 'checkoutCartWithStripe',
              allowlist: [],
              logger: this.log as Logger,
              statsd: this.statsd,
            });
          });
        }
      );
    });
  }

  @SanitizeExceptions()
  async checkoutCartWithPaypal(
    cartId: string,
    version: number,
    attribution: SubscriptionAttributionParams,
    requestArgs: CommonMetrics,
    sessionUid?: string,
    token?: string
  ) {
    const onCheckoutFail = async (cart: ResultCart) => {
      await this.checkoutEmitter.emit('checkoutFail', {
        ...requestArgs,
        params: {
          ...requestArgs.params,
          cartId: cart.id,
          offeringId: cart.offeringConfigId,
          interval: cart.interval,
        },
      });
    };
    return this.wrapWithCartCatch(cartId, { onCheckoutFail }, async () => {
      let updatedCart: ResultCart | null = null;
      try {
        //Ensure that the cart version matches the value passed in from FE
        await this.cartManager.fetchAndValidateCartVersion(cartId, version);

        await this.cartManager.setProcessingCart(cartId);

        // Ensure we have a positive lock on the processing cart
        updatedCart = await this.cartManager.fetchAndValidateCartVersion(
          cartId,
          version + 1
        );
      } catch (error) {
        throw new UpdatePayPalProcessingCartError(cartId, error);
      }

      this.asyncLocalStorage.run(
        { checkout: { subscriptionId: undefined } },
        () => {
          // Intentionally non-blocking
          this.wrapWithCartCatch(cartId, { onCheckoutFail }, async () => {
            await this.checkoutService.payWithPaypal(
              updatedCart,
              attribution,
              requestArgs,
              sessionUid,
              token
            );
          }).catch((error) => {
            handleException({
              error,
              className: 'CartService',
              methodName: 'checkoutCartWithPaypal',
              allowlist: [],
              logger: this.log as Logger,
              statsd: this.statsd,
            });
          });
        }
      );
    });
  }

  @SanitizeExceptions()
  async finalizeProcessingCart(cartId: string): Promise<void> {
    return this.wrapWithCartCatch(cartId, async () => {
      const cart = await this.cartManager.fetchCartById(cartId);

      if (!cart.uid) {
        throw new FinalizeWithoutUidCartError(cartId);
      }

      if (!cart.stripeSubscriptionId) {
        throw new FinalizeWithoutSubscriptionIdCartError(cartId);
      }
      const subscription = await this.subscriptionManager.retrieve(
        cart.stripeSubscriptionId
      );
      if (!subscription) {
        throw new FinalizeWithoutSubscriptionCartError(
          cartId,
          cart.stripeSubscriptionId
        );
      }

      let paymentForm: SubPlatPaymentMethodType;
      if (
        this.subscriptionManager.getPaymentProvider(subscription) === 'paypal'
      ) {
        paymentForm = SubPlatPaymentMethodType.PayPal;
      } else {
        const stripePaymentMethod = await this.paymentMethodManager.retrieve(
          subscription.default_payment_method ?? ''
        );
        paymentForm =
          convertStripePaymentMethodTypeToSubPlat(stripePaymentMethod);
      }

      await this.checkoutService.postPaySteps({
        cart,
        version: cart.version,
        subscription,
        uid: cart.uid,
        paymentProvider:
          this.subscriptionManager.getPaymentProvider(subscription),
        paymentForm,
        isCancelInterstitialOffer: false,
      });
    });
  }

  /**
   * Update a cart in the database by ID or with an existing cart reference
   * **Note**: This method is currently a placeholder. The arguments will likely change, and the internal implementation is far from complete.
   */
  @SanitizeExceptions()
  async finalizeCartWithError(
    cartId: string,
    errorReasonId: CartErrorReasonId | string
  ): Promise<void> {
    try {
      await this.cartManager.finishErrorCart(cartId, {
        errorReasonId,
      });
    } catch (e) {
      const cart = await this.cartManager.fetchCartById(cartId);
      if (cart.state !== CartState.FAIL) {
        throw e;
      }
    }
  }

  /**
   * Update a cart in the database by ID or with an existing cart reference
   */
  @SanitizeExceptions({
    allowlist: [
      PromotionCodeError,
      CartVersionMismatchError,
      CartInvalidStateForActionError,
    ],
  })
  async updateCart(
    cartId: string,
    version: number,
    cartDetailsInput: UpdateCartInput
  ): Promise<ResultCart> {
    return this.wrapWithCartCatch(
      cartId,
      {
        errorAllowList: [
          PromotionCodeError,
          CartVersionMismatchError,
          CartInvalidStateForActionError,
        ],
      },
      async () => {
        const oldCart = await this.cartManager.fetchCartById(cartId);
        const cartDetails: UpdateCart = {
          ...cartDetailsInput,
        };

        if (cartDetailsInput.taxAddress?.countryCode) {
          cartDetails.currency = this.currencyManager.getCurrencyForCountry(
            cartDetailsInput.taxAddress?.countryCode
          );
          if (!cartDetails.currency) {
            throw new UpdateCartCurrencyNotFoundError(
              cartDetails.currency,
              cartDetailsInput.taxAddress.countryCode,
              cartId
            );
          }

          if (cartDetails.currency !== oldCart.currency) {
            const price =
              await this.productConfigurationManager.retrieveStripePrice(
                oldCart.offeringConfigId,
                oldCart.interval as SubplatInterval
              );

            const upcomingInvoice = await this.invoiceManager.previewUpcoming({
              priceId: price.id,
              currency: cartDetails.currency,
              taxAddress: cartDetailsInput.taxAddress,
              couponCode: cartDetailsInput.couponCode,
            });
            cartDetails.amount = upcomingInvoice.subtotal;
            // If the currency has changed, and the cart already has a coupon code, and
            // no new coupon is being added, then the coupon code needs to revalidated.
            // If the code is invalid, then update the cart with an empty coupon code.
            if (!!oldCart.couponCode && !cartDetailsInput.couponCode) {
              try {
                const customer = oldCart?.stripeCustomerId
                  ? await this.customerManager.retrieve(
                      oldCart.stripeCustomerId
                    )
                  : undefined;

                await this.promotionCodeManager.assertValidForPriceAndCustomer(
                  oldCart.couponCode,
                  price,
                  cartDetails.currency,
                  customer
                );
              } catch (error) {
                cartDetails.couponCode = null;
              }
            }
          }
        }

        if (cartDetailsInput?.couponCode) {
          const price =
            await this.productConfigurationManager.retrieveStripePrice(
              oldCart.offeringConfigId,
              oldCart.interval as SubplatInterval
            );

          const customer = oldCart?.stripeCustomerId
            ? await this.customerManager.retrieve(oldCart.stripeCustomerId)
            : undefined;

          await this.promotionCodeManager.assertValidForPriceAndCustomer(
            cartDetailsInput.couponCode,
            price,
            cartDetails.currency || oldCart.currency,
            customer
          );
        }

        cartDetails.isFreeTrial = await this.evaluateIsFreeTrial({
          uid: cartDetailsInput.uid ?? oldCart.uid,
          offeringConfigId: oldCart.offeringConfigId,
          countryCode:
            cartDetailsInput.taxAddress?.countryCode ??
            oldCart.taxAddress?.countryCode ??
            '',
          interval: oldCart.interval as SubplatInterval,
          cartEligibilityStatus: oldCart.eligibilityStatus,
        });

        await this.cartManager.updateFreshCart(cartId, version, cartDetails);

        return this.cartManager.fetchCartById(cartId);
      }
    );
  }

  /**
   * Fetch a cart from the database by ID, limited to values in the database
   */
  @SanitizeExceptions()
  async getDbCart(
    cartId: string
  ): Promise<{ state: CartState; isFreeTrial: boolean }> {
    const cart = await this.cartManager.fetchCartById(cartId);

    return {
      state: cart.state,
      isFreeTrial: cart.isFreeTrial,
    };
  }

  private async previewInvoiceForCart(
    cart: ResultCartWithTaxAddressAndCurrency,
    priceId: string,
    subscriptionId?: string,
    customer?: StripeCustomer,
    subscription?: StripeSubscription,
    latestInvoicePreview?: InvoicePreview
  ): Promise<InvoicePreview> {
    // Once subscription is created, preview from it as it keeps any discount.
    // Resending a redeemed code (e.g. single-use) can be rejected by Stripe.
    if (customer && subscriptionId) {
      const cartSubscription =
        subscription ??
        (await this.subscriptionManager.retrieve(subscriptionId));

      // A trial's latest invoice is $0, so preview the first charge after it.
      if (cartSubscription.status === 'trialing') {
        return this.invoiceManager.previewUpcomingSubscription({
          customer,
          subscription: cartSubscription,
        });
      }

      // Otherwise use the invoice checkout created, which has the discount.
      if (latestInvoicePreview) {
        return latestInvoicePreview;
      }
      assert(
        cartSubscription.latest_invoice,
        new GetCartSubscriptionIdCartError(cart.id)
      );
      return this.invoiceManager.preview(cartSubscription.latest_invoice);
    }

    return this.invoiceManager.previewUpcoming({
      priceId,
      currency: cart.currency,
      customer,
      taxAddress: cart.taxAddress,
      couponCode: cart.couponCode || undefined,
    });
  }

  /**
   * Fetch a cart from the database by ID
   */
  @SanitizeExceptions()
  async getCart(cartId: string): Promise<CartDTO> {
    const cart = (await this.cartManager.fetchCartById(
      cartId
    )) as ResultCartWithTaxAddressAndCurrency;

    assert(cart.taxAddress !== null, new GetCartMissingTaxAddressError(cartId));
    const [
      price,
      metricsOptedOut,
      eligibility,
      customer,
      subscriptions,
      customerSession,
    ] = await Promise.all([
      this.productConfigurationManager.retrieveStripePrice(
        cart.offeringConfigId,
        cart.interval as SubplatInterval
      ),
      this.metricsOptedOut(cart.uid),
      this.eligibilityService.checkEligibility(
        cart.interval as SubplatInterval,
        cart.offeringConfigId,
        cart.uid,
        cart.stripeCustomerId
      ),
      cart.stripeCustomerId
        ? this.customerManager.retrieve(cart.stripeCustomerId)
        : undefined,
      cart.stripeCustomerId
        ? this.subscriptionManager.listForCustomer(cart.stripeCustomerId)
        : undefined,
      cart.stripeCustomerId
        ? this.customerSessionManager.createCheckoutSession(
            cart.stripeCustomerId
          )
        : undefined,
    ]);
    const cartEligibilityStatus =
      handleEligibilityStatusMap[eligibility.subscriptionEligibilityResult];

    // Checkout saves an upgrade's subscription ID only after Stripe applies it;
    // until then, match by the new price. Stored eligibility is used because the
    // fresh result is SAME once the upgrade is applied.
    const cartSubscriptionId =
      cart.stripeSubscriptionId ||
      (cart.state === CartState.PROCESSING &&
      cart.eligibilityStatus === CartEligibilityStatus.UPGRADE
        ? subscriptions?.find((subscription) =>
            subscription.items.data.some((item) => item.price.id === price.id)
          )?.id
        : undefined);

    // Use Stripe's trial dates as the source of truth if applicable
    const trialSubscription =
      cartSubscriptionId && subscriptions
        ? subscriptions.find((s) => s.id === cartSubscriptionId)
        : undefined;
    const trialStartDate = trialSubscription?.trial_start ?? undefined;
    const trialEndDate = trialSubscription?.trial_end ?? undefined;

    let freeTrialOffer: FreeTrial | null = null;
    let freeTrialUserEligible = false;
    if (cart.state === CartState.START) {
      if (cart.uid) {
        const freeTrialResult =
          await this.checkoutService.getFreeTrialEligibility({
            uid: cart.uid,
            offeringConfigId: cart.offeringConfigId,
            countryCode: cart.taxAddress.countryCode || '',
            interval: cart.interval as SubplatInterval,
            eligibilityStatus: eligibility.subscriptionEligibilityResult,
          });
        freeTrialOffer = freeTrialResult.offer;
        freeTrialUserEligible = freeTrialResult.userEligible;
      } else {
        freeTrialOffer = await this.checkoutService.getProductFreeTrialOffer({
          offeringConfigId: cart.offeringConfigId,
          countryCode: cart.taxAddress.countryCode || '',
          interval: cart.interval as SubplatInterval,
        });
      }
    }

    const { unitAmountForCurrency: offeringPrice } =
      await this.priceManager.retrievePricingForCurrency(
        price.id,
        cart.currency
      );
    if (!offeringPrice) {
      throw new CartCouldNotRetrievePriceForCurrencyWhenAttemptingToGetCartCartError(
        cart.id,
        cart.interval,
        cart.offeringConfigId,
        cart.currency,
        price.id
      );
    }

    // Cart latest invoice data
    let latestInvoicePreview: InvoicePreview | undefined;
    if (
      customer &&
      cartSubscriptionId &&
      subscriptions &&
      cart.state !== CartState.FAIL
    ) {
      const subscription =
        subscriptions.find(
          (subscription) => subscription.id === cartSubscriptionId
        ) || (await this.subscriptionManager.retrieve(cartSubscriptionId));

      // fetch latest payment info from subscription
      assert(
        subscription?.latest_invoice,
        new GetCartSubscriptionIdCartError(cartId)
      );
      latestInvoicePreview = await this.invoiceManager.preview(
        subscription.latest_invoice
      );
    }

    let upcomingInvoicePreview: InvoicePreview | undefined;
    let isUpgradeFromTrial: boolean | undefined;
    if (
      cartEligibilityStatus === CartEligibilityStatus.UPGRADE &&
      cart.state !== CartState.FAIL
    ) {
      assert(
        'fromPrice' in eligibility,
        new GetCartFromPriceMissingError(cartId)
      );
      assert(customer, new GetCartCustomerMissingError(cartId));
      const fromSubscription =
        await this.subscriptionManager.retrieveForCustomerAndPrice(
          customer.id,
          eligibility.fromPrice.id
        );
      assert(fromSubscription, new GetCartSubscriptionMissingError(cartId));
      isUpgradeFromTrial = fromSubscription.status === 'trialing';
      const fromSubscriptionItem = retrieveSubscriptionItem(fromSubscription);
      const hasPaymentMethod =
        !!customer.invoice_settings.default_payment_method;
      if (isUpgradeFromTrial && !hasPaymentMethod) {
        upcomingInvoicePreview = await this.previewInvoiceForCart(
          cart,
          price.id,
          cartSubscriptionId,
          customer,
          trialSubscription,
          latestInvoicePreview
        );
      } else {
        upcomingInvoicePreview =
          await this.invoiceManager.previewUpcomingForUpgrade({
            priceId: price.id,
            customer,
            fromSubscriptionItem,
            ...(isUpgradeFromTrial && {
              trialEnd: Math.floor(Date.now() / 1000),
            }),
          });
      }
    } else {
      upcomingInvoicePreview = await this.previewInvoiceForCart(
        cart,
        price.id,
        cartSubscriptionId,
        customer,
        trialSubscription,
        latestInvoicePreview
      );
    }

    let paymentInfo: PaymentInfo | undefined;
    const paymentMethodType = await this.paymentMethodManager.determineType(
      customer,
      subscriptions
    );

    switch (paymentMethodType?.type) {
      case SubPlatPaymentMethodType.PayPal:
        paymentInfo = {
          type: 'external_paypal',
        };
        break;
      case SubPlatPaymentMethodType.Link:
      case SubPlatPaymentMethodType.Card:
      case SubPlatPaymentMethodType.ApplePay:
      case SubPlatPaymentMethodType.GooglePay:
      case SubPlatPaymentMethodType.Stripe: {
        const paymentMethod = await this.paymentMethodManager.retrieve(
          paymentMethodType.paymentMethodId
        );
        const walletType = paymentMethod.card?.wallet?.type;
        paymentInfo = {
          type: paymentMethod.type,
          last4: paymentMethod.card?.last4,
          brand: paymentMethod.card?.brand,
          customerSessionClientSecret: customerSession?.client_secret,
          ...(walletType ? { walletType } : {}),
        };
        break;
      }
    }

    if (cart.state === CartState.SUCCESS) {
      assert(
        latestInvoicePreview,
        new GetCartLatestInvoicePreviewMissingError(cartId)
      );
      assert(paymentInfo, new GetCartPaymentInfoMissingError(cartId));

      return {
        ...cart,
        state: CartState.SUCCESS,
        offeringPrice,
        upcomingInvoicePreview,
        metricsOptedOut,
        latestInvoicePreview,
        paymentInfo,
        hasActiveSubscriptions: !!subscriptions?.length,
        freeTrialOffer,
        freeTrialUserEligible,
        trialStartDate,
        trialEndDate,
        isUpgradeFromTrial,
      };
    }

    let fromPrice: FromPrice | undefined;
    if (cartEligibilityStatus === CartEligibilityStatus.UPGRADE) {
      assert(
        'fromPrice' in eligibility,
        new GetCartFailureFromPriceMissingError(cartId)
      );

      const { price: priceForCurrency, unitAmountForCurrency } =
        await this.priceManager.retrievePricingForCurrency(
          eligibility.fromPrice.id,
          cart.currency
        );
      assertNotNull(
        unitAmountForCurrency,
        new GetCartUnitAmountForCurrencyMissingError(cartId)
      );
      assertNotNull(
        priceForCurrency.recurring,
        new GetCartPriceForCurrencyRecurringMissingError(cartId)
      );

      const interval = getSubplatInterval(
        priceForCurrency.recurring.interval,
        priceForCurrency.recurring.interval_count
      );
      assert(interval, new GetCartIntervalMissingError(cartId));

      fromPrice = {
        currency: cart.currency,
        interval,
        unitAmount: unitAmountForCurrency,
      };
    }

    return {
      ...cart,
      state: cart.state,
      upcomingInvoicePreview,
      latestInvoicePreview,
      metricsOptedOut,
      paymentInfo,
      offeringPrice,
      fromOfferingConfigId:
        'fromOfferingConfigId' in eligibility
          ? eligibility.fromOfferingConfigId
          : undefined,
      fromPrice: 'fromPrice' in eligibility ? fromPrice : undefined,
      hasActiveSubscriptions: !!subscriptions?.length,
      freeTrialOffer,
      freeTrialUserEligible,
      trialStartDate,
      trialEndDate,
      isUpgradeFromTrial,
    };
  }

  async metricsOptedOut(accountId?: string): Promise<boolean> {
    if (accountId) {
      const accountResp = await this.accountManager.getAccounts([accountId]);
      return accountResp && accountResp.length > 0
        ? accountResp[0].metricsOptOutAt !== null
        : false;
    } else {
      return false;
    }
  }

  @SanitizeExceptions()
  async getNeedsInput(cartId: string): Promise<GetNeedsInputResponse> {
    return this.wrapWithCartCatch(cartId, async () => {
      const cart = await this.cartManager.fetchCartById(cartId);

      if (!cart.stripeIntentId) {
        throw new CartIntentNotFoundError(cartId);
      }

      const intent = isPaymentIntentId(cart.stripeIntentId)
        ? await this.paymentIntentManager.retrieve(cart.stripeIntentId)
        : await this.setupIntentManager.retrieve(cart.stripeIntentId);

      if (intent.status === 'requires_action') {
        return {
          inputType: NeedsInputType.StripeHandleNextAction,
          data: { clientSecret: intent.client_secret },
        } as StripeHandleNextActionResponse;
      } else {
        await this.cartManager.setProcessingCart(cartId);
        return {
          inputType: NeedsInputType.NotRequired,
        } as NoInputNeededResponse;
      }
    });
  }

  @SanitizeExceptions()
  async submitNeedsInput(cartId: string, requestArgs: CommonMetrics) {
    const onCheckoutFail = async (cart: ResultCart) => {
      await this.checkoutEmitter.emit('checkoutFail', {
        ...requestArgs,
        params: {
          ...requestArgs.params,
          cartId: cart.id,
          offeringId: cart.offeringConfigId,
          interval: cart.interval,
        },
      });
    };
    return this.wrapWithCartCatch(cartId, { onCheckoutFail }, async () => {
      const cart = await this.cartManager.fetchCartById(cartId);
      assert(
        cart.stripeCustomerId,
        new SubmitNeedsInputCustomerIdMissingError(cartId)
      );
      assert(
        cart.stripeSubscriptionId,
        new SubmitNeedsInputSubscriptionIdMissingError(cartId)
      );
      assert(cart.uid, new SubmitNeedsInputUidMissingError(cartId));

      if (!cart.stripeIntentId) {
        throw new CartIntentNotFoundError(cartId);
      }

      const intent = isPaymentIntentId(cart.stripeIntentId)
        ? await this.paymentIntentManager.retrieve(cart.stripeIntentId)
        : await this.setupIntentManager.retrieve(cart.stripeIntentId);

      if (intent.status === 'succeeded') {
        if (intent.payment_method) {
          await this.customerManager.update(cart.stripeCustomerId, {
            invoice_settings: {
              default_payment_method: intent.payment_method,
            },
          });
        } else {
          throw new SuccessfulIntentMissingPaymentMethodCartError(
            cartId,
            intent.id
          );
        }
        const subscription = await this.subscriptionManager.retrieve(
          cart.stripeSubscriptionId
        );

        const paymentMethod = await this.paymentMethodManager.retrieve(
          intent.payment_method
        );
        const paymentForm =
          convertStripePaymentMethodTypeToSubPlat(paymentMethod);

        await this.checkoutService.postPaySteps({
          cart,
          version: cart.version,
          subscription,
          uid: cart.uid,
          paymentProvider:
            this.subscriptionManager.getPaymentProvider(subscription),
          paymentForm,
          isCancelInterstitialOffer: false,
          requestArgs,
        });
      } else if (intent.status === 'requires_payment_method') {
        const errorCode = isPaymentIntent(intent)
          ? intent.last_payment_error?.code
          : intent.last_setup_error?.code;
        const declineCode = isPaymentIntent(intent)
          ? intent.last_payment_error?.decline_code
          : intent.last_setup_error?.decline_code;

        throwIntentFailedError(
          errorCode,
          declineCode,
          cart.id,
          intent.id,
          isPaymentIntentId(intent.id) ? 'PaymentIntent' : 'SetupIntent'
        );
      } else {
        throw new SubmitNeedsInputFailedError(cartId);
      }
    });
  }
}
