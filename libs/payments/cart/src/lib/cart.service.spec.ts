/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { faker } from '@faker-js/faker';
import { Test } from '@nestjs/testing';
import Stripe from 'stripe';

import {
  EligibilityManager,
  EligibilityService,
  EligibilityStatus,
  SubscriptionEligibilityResultFactory,
  SubscriptionEligibilityUpgradeDowngradeResultFactory,
} from '@fxa/payments/eligibility';
import {
  MockPaypalClientConfigProvider,
  PaypalBillingAgreementManager,
  PayPalClient,
  PaypalCustomerManager,
} from '@fxa/payments/paypal';
import {
  CouponErrorCannotRedeem,
  CouponErrorInvalidCode,
  CustomerManager,
  CustomerSessionManager,
  InvoiceManager,
  InvoicePreviewFactory,
  PaymentIntentManager,
  ConfirmationTokenManager,
  PaymentMethodManager,
  PriceManager,
  PricingForCurrencyFactory,
  ProductManager,
  PromotionCodeManager,
  SetupIntentManager,
  SubplatInterval,
  SubscriptionManager,
  TaxAddressFactory,
  SubPlatPaymentMethodType,
} from '@fxa/payments/customer';
import {
  ResultAccountCustomerFactory,
  StripeClient,
  StripeCustomerFactory,
  StripePriceFactory,
  StripeResponseFactory,
  MockStripeConfigProvider,
  AccountCustomerManager,
  StripeSubscriptionFactory,
  StripePaymentMethodFactory,
  StripePaymentIntentFactory,
  StripeCustomerSessionFactory,
  StripeApiListFactory,
  StripeInvoiceFactory,
  StripePriceRecurringFactory,
  StripeSetupIntentFactory,
  StripeSubscriptionItemFactory,
} from '@fxa/payments/stripe';
import {
  MockProfileClientConfigProvider,
  ProfileClient,
} from '@fxa/profile/client';
import {
  FreeTrialFactory,
  MockStrapiClientConfigProvider,
  ProductConfigurationManager,
  StrapiClient,
} from '@fxa/shared/cms';
import { MockFirestoreProvider } from '@fxa/shared/db/firestore';
import {
  AccountFactory,
  CartEligibilityStatus,
  CartErrorReasonId,
  CartState,
  MockAccountDatabaseNestFactory,
} from '@fxa/shared/db/mysql/account';
import {
  GeoDBManager,
  GeoDBManagerConfig,
  MockGeoDBNestFactory,
} from '@fxa/shared/geodb';
import { LOGGER_PROVIDER } from '@fxa/shared/log';
import { MockStatsDProvider } from '@fxa/shared/metrics/statsd';
import { AccountManager } from '@fxa/shared/account/account';
import {
  MockNotifierSnsConfigProvider,
  NotifierService,
  NotifierSnsProvider,
} from '@fxa/shared/notifier';
import {
  FinishErrorCartFactory,
  ResultCartFactory,
  SubscriptionAttributionFactory,
  UpdateCartInputFactory,
} from './cart.factories';
import { CartManager } from './cart.manager';
import { CartService } from './cart.service';
import { CheckoutService } from './checkout.service';
import { CHECKOUT_EVENT_EMITTER_TOKEN } from '@fxa/payments/metrics';
import type { CheckoutEventEmitter } from '@fxa/payments/metrics';
import { FreeTrialManager } from './free-trial.manager';
import { MockFreeTrialConfigProvider } from './free-trial.config';
import {
  CartError,
  CartCouldNotRetrievePriceForCurrencyWhenAttemptingToGetCartCartError,
  CartCurrencyNotFoundError,
  CartStateProcessingError,
  CartSubscriptionNotFoundError,
  CartVersionMismatchError,
  CartSetupInvalidPromoCodeError,
  CartRestartInvalidPromoCodeError,
  SetupCartAccountNotFoundError,
} from './cart.error';
import {
  IntentGetInTouchError,
  IntentInsufficientFundsError,
  IntentCardExpiredError,
  SubmitNeedsInputFailedError,
} from './checkout.error';
import { CurrencyManager } from '@fxa/payments/currency';
import {
  LocationConfig,
  MockLocationConfigProvider,
} from '@fxa/payments/eligibility';
import { MockCurrencyConfigProvider } from 'libs/payments/currency/src/lib/currency.config';
import { NeedsInputType } from './cart.types';
import {
  AppleIapClient,
  AppleIapPurchaseManager,
  GoogleIapClient,
  GoogleIapPurchaseManager,
  MockAppleIapClientConfigProvider,
  MockGoogleIapClientConfigProvider,
} from '@fxa/payments/iap';
import { Logger } from '@nestjs/common';
import type { AsyncLocalStorage } from 'async_hooks';
import type { CartStore } from './cart-als.types';
import {
  AsyncLocalStorageCart,
  AsyncLocalStorageCartProvider,
} from './cart-als.provider';
import { CartStoreFactory } from './cart-als.factories';
import {
  CommonMetricsFactory,
  MockPaymentsGleanConfigProvider,
  MockPaymentsGleanFactory,
  PaymentsGleanManager,
} from '@fxa/payments/metrics';
import { PaymentsMetricsAggregatorService } from '@fxa/payments/metrics-aggregator';
import {
  MockNimbusManagerConfigProvider,
  NimbusManager,
} from '@fxa/payments/experiments';
import {
  MockNimbusClientConfigProvider,
  NimbusClient,
} from '@fxa/shared/experiments';

jest.mock('next/navigation');
jest.mock('@fxa/shared/error', () => ({
  ...jest.requireActual('@fxa/shared/error'),
  SanitizeExceptions: jest.fn(({ allowlist = [] } = {}) => {
    return function (
      target: any,
      propertyKey: string,
      descriptor: PropertyDescriptor
    ) {
      return descriptor;
    };
  }),
}));

describe('CartService', () => {
  let accountManager: AccountManager;
  let accountCustomerManager: AccountCustomerManager;
  let asyncLocalStorage: AsyncLocalStorage<CartStore>;
  let cartService: CartService;
  let cartManager: CartManager;
  let checkoutService: CheckoutService;
  let checkoutEmitter: CheckoutEventEmitter;
  let customerManager: CustomerManager;
  let customerSessionManager: CustomerSessionManager;
  let currencyManager: CurrencyManager;
  let paymentIntentManager: PaymentIntentManager;
  let setupIntentManager: SetupIntentManager;
  let promotionCodeManager: PromotionCodeManager;
  let eligibilityService: EligibilityService;
  let geodbManager: GeoDBManager;
  let invoiceManager: InvoiceManager;
  let productConfigurationManager: ProductConfigurationManager;
  let subscriptionManager: SubscriptionManager;
  let paymentMethodManager: PaymentMethodManager;
  let priceManager: PriceManager;

  const mockLogger = {
    error: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    setContext: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        AccountCustomerManager,
        AccountManager,
        AsyncLocalStorageCartProvider,
        CartManager,
        CartService,
        CheckoutService,
        {
          provide: CHECKOUT_EVENT_EMITTER_TOKEN,
          useValue: { emit: jest.fn().mockResolvedValue(undefined) },
        },
        ConfirmationTokenManager,
        CustomerManager,
        CustomerSessionManager,
        EligibilityManager,
        EligibilityService,
        FreeTrialManager,
        MockFreeTrialConfigProvider,
        AppleIapPurchaseManager,
        AppleIapClient,
        MockAppleIapClientConfigProvider,
        GoogleIapPurchaseManager,
        GoogleIapClient,
        MockGoogleIapClientConfigProvider,
        Logger,
        GeoDBManager,
        GeoDBManagerConfig,
        InvoiceManager,
        LocationConfig,
        MockAccountDatabaseNestFactory,
        MockFirestoreProvider,
        MockGeoDBNestFactory,
        MockLocationConfigProvider,
        MockNotifierSnsConfigProvider,
        MockPaymentsGleanFactory,
        MockPaymentsGleanConfigProvider,
        MockPaypalClientConfigProvider,
        MockProfileClientConfigProvider,
        MockNimbusManagerConfigProvider,
        MockNimbusClientConfigProvider,
        MockStatsDProvider,
        MockStrapiClientConfigProvider,
        MockStripeConfigProvider,
        NotifierService,
        NotifierSnsProvider,
        NimbusManager,
        NimbusClient,
        PaymentIntentManager,
        PaymentMethodManager,
        PaymentsGleanManager,
        PaymentsMetricsAggregatorService,
        PaypalBillingAgreementManager,
        PayPalClient,
        PaypalCustomerManager,
        PriceManager,
        ProductConfigurationManager,
        ProductManager,
        ProfileClient,
        PromotionCodeManager,
        SetupIntentManager,
        StrapiClient,
        StripeClient,
        SubscriptionManager,
        CurrencyManager,
        MockCurrencyConfigProvider,
        {
          provide: LOGGER_PROVIDER,
          useValue: mockLogger,
        },
      ],
    }).compile();

    accountManager = moduleRef.get(AccountManager);
    accountCustomerManager = moduleRef.get(AccountCustomerManager);
    asyncLocalStorage = moduleRef.get(AsyncLocalStorageCart);
    cartManager = moduleRef.get(CartManager);
    cartService = moduleRef.get(CartService);
    checkoutService = moduleRef.get(CheckoutService);
    checkoutEmitter = moduleRef.get(CHECKOUT_EVENT_EMITTER_TOKEN);
    customerManager = moduleRef.get(CustomerManager);
    customerSessionManager = moduleRef.get(CustomerSessionManager);
    currencyManager = moduleRef.get(CurrencyManager);
    paymentIntentManager = moduleRef.get(PaymentIntentManager);
    setupIntentManager = moduleRef.get(SetupIntentManager);
    promotionCodeManager = moduleRef.get(PromotionCodeManager);
    eligibilityService = moduleRef.get(EligibilityService);
    geodbManager = moduleRef.get(GeoDBManager);
    invoiceManager = moduleRef.get(InvoiceManager);
    productConfigurationManager = moduleRef.get(ProductConfigurationManager);
    subscriptionManager = moduleRef.get(SubscriptionManager);
    paymentMethodManager = moduleRef.get(PaymentMethodManager);
    priceManager = moduleRef.get(PriceManager);
  });

  describe('wrapCartWithCatch', () => {
    const mockPaymentIntent = StripeResponseFactory(
      StripePaymentIntentFactory()
    );

    beforeEach(() => {
      jest
        .spyOn(asyncLocalStorage, 'getStore')
        .mockReturnValue(CartStoreFactory());
    });

    const mockSetupIntent = StripeResponseFactory(StripeSetupIntentFactory());
    it('calls cartManager.finishErrorCart', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: null,
        stripeCustomerId: null,
      });
      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(cartManager.finishErrorCart).toHaveBeenCalled();
    });

    it('does not emit pay_setup.fail for non-submit failures', async () => {
      // finalizeProcessingCart wraps with wrapWithCartCatch but does NOT
      // pass onCheckoutFail, so a failure during its body must not be
      // counted as a checkout submit failure in Glean conversion numbers.
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: null,
        stripeCustomerId: null,
      });
      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      const emitSpy = jest.spyOn(checkoutEmitter, 'emit');

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(cartManager.finishErrorCart).toHaveBeenCalled();
      expect(emitSpy).not.toHaveBeenCalledWith(
        'checkoutFail',
        expect.anything()
      );
    });

    it('cancels and stamps suppression metadata for a created subscription with paid zero-cost invoice', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'paid', total: 0 })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest
        .spyOn(subscriptionManager, 'update')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(subscriptionManager.update).toHaveBeenCalledWith(
        mockSubscription.id,
        {
          metadata: {
            suppress_cancellation_email: 'true',
          },
        }
      );
      expect(subscriptionManager.cancel).toHaveBeenCalledWith(
        mockSubscription.id,
        {
          cancellation_details: {
            comment: 'Automatic Cancellation: Cart checkout failed.',
          },
        }
      );
    });

    it('gracefully handles subscription not found during cancel of paid zero-cost cart', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'paid', total: 0 })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });

      const stripeError = new Stripe.errors.StripeInvalidRequestError({
        type: 'invalid_request_error',
        message: `No such subscription: '${mockSubscription.id}'`,
        code: 'resource_missing',
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest
        .spyOn(subscriptionManager, 'update')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(subscriptionManager, 'cancel').mockRejectedValue(stripeError);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(subscriptionManager.cancel).toHaveBeenCalled();
    });

    it('cancels a created subscription with async local storage', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'paid', total: 0 })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: undefined,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(asyncLocalStorage, 'getStore').mockReturnValue(
        CartStoreFactory({
          checkout: {
            subscriptionId: mockSubscription.id,
          },
        })
      );

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest
        .spyOn(subscriptionManager, 'update')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(subscriptionManager.update).toHaveBeenCalledWith(
        mockSubscription.id,
        {
          metadata: {
            suppress_cancellation_email: 'true',
          },
        }
      );
      expect(subscriptionManager.cancel).toHaveBeenCalledWith(
        mockSubscription.id,
        {
          cancellation_details: {
            comment: 'Automatic Cancellation: Cart checkout failed.',
          },
        }
      );
    });

    it.each(['active', 'past_due', 'trialing'] as const)(
      'voids the invoice and cancels a %s send-invoice subscription with suppression metadata',
      async (status) => {
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const mockInvoice = StripeResponseFactory(
          StripeInvoiceFactory({ status: 'open' })
        );
        const mockSubscription = StripeResponseFactory(
          StripeSubscriptionFactory({
            customer: mockCustomer.id,
            latest_invoice: mockInvoice.id,
            collection_method: 'send_invoice',
            status,
          })
        );
        const mockCart = ResultCartFactory({
          state: CartState.PROCESSING,
          stripeSubscriptionId: mockSubscription.id,
          stripeCustomerId: mockCustomer.id,
          eligibilityStatus: CartEligibilityStatus.CREATE,
          stripeIntentId: null,
        });

        jest
          .spyOn(cartManager, 'fetchCartById')
          .mockRejectedValueOnce(new Error('test'))
          .mockResolvedValue(mockCart);
        jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
        jest.spyOn(asyncLocalStorage, 'getStore').mockReturnValue(
          CartStoreFactory({
            checkout: { subscriptionId: mockSubscription.id },
          })
        );
        jest
          .spyOn(subscriptionManager, 'retrieve')
          .mockResolvedValue(mockSubscription);
        jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
        jest.spyOn(invoiceManager, 'void').mockResolvedValue(mockInvoice);
        jest
          .spyOn(subscriptionManager, 'update')
          .mockResolvedValue(mockSubscription);
        jest
          .spyOn(subscriptionManager, 'cancel')
          .mockResolvedValue(mockSubscription);

        await expect(
          cartService.finalizeProcessingCart(mockCart.id)
        ).rejects.toThrow(Error);

        expect(invoiceManager.void).toHaveBeenCalledWith(mockInvoice.id);
        expect(subscriptionManager.update).toHaveBeenCalledWith(
          mockSubscription.id,
          {
            metadata: {
              suppress_cancellation_email: 'true',
            },
          }
        );
        expect(subscriptionManager.cancel).toHaveBeenCalledWith(
          mockSubscription.id,
          {
            cancellation_details: {
              comment: 'Automatic Cancellation: Cart checkout failed.',
            },
          }
        );
      }
    );

    it('finalizes a zero-total draft invoice and cancels the trialing subscription without voiding', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'draft', total: 0 })
      );
      const mockFinalizedInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          ...mockInvoice,
          status: 'paid',
          total: 0,
          auto_advance: false,
        })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
          collection_method: 'send_invoice',
          status: 'trialing',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        stripeIntentId: null,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest
        .spyOn(invoiceManager, 'safeFinalizeWithoutAutoAdvance')
        .mockResolvedValue(mockFinalizedInvoice);
      jest.spyOn(invoiceManager, 'void');
      jest
        .spyOn(subscriptionManager, 'update')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(
        invoiceManager.safeFinalizeWithoutAutoAdvance
      ).toHaveBeenCalledWith(mockInvoice.id);
      expect(invoiceManager.void).not.toHaveBeenCalled();
      expect(subscriptionManager.cancel).toHaveBeenCalledWith(
        mockSubscription.id,
        {
          cancellation_details: {
            comment: 'Automatic Cancellation: Cart checkout failed.',
          },
        }
      );
    });

    it('does not void or cancel when an open invoice has a recorded PayPal transaction', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          status: 'open',
          total: 1000,
          metadata: { paypalTransactionId: 'mock-paypal-transaction-id' },
        })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
          collection_method: 'send_invoice',
          status: 'active',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        stripeIntentId: null,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest.spyOn(invoiceManager, 'void');
      jest.spyOn(subscriptionManager, 'update');
      jest.spyOn(subscriptionManager, 'cancel');

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(invoiceManager.void).not.toHaveBeenCalled();
      expect(subscriptionManager.update).not.toHaveBeenCalled();
      expect(subscriptionManager.cancel).not.toHaveBeenCalled();
    });

    it('voids the invoice without cancelling an active subscription created by a different checkout attempt', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'open' })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
          collection_method: 'send_invoice',
          status: 'active',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        stripeIntentId: null,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest.spyOn(invoiceManager, 'void').mockResolvedValue(mockInvoice);
      jest.spyOn(subscriptionManager, 'update');
      jest.spyOn(subscriptionManager, 'cancel');

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(invoiceManager.void).toHaveBeenCalledWith(mockInvoice.id);
      expect(subscriptionManager.update).not.toHaveBeenCalled();
      expect(subscriptionManager.cancel).not.toHaveBeenCalled();
    });

    it('voids the invoice without cancelling an incomplete subscription', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'open' })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
          status: 'incomplete',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest.spyOn(invoiceManager, 'void').mockResolvedValue(mockInvoice);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);
      jest
        .spyOn(subscriptionManager, 'update')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(invoiceManager.void).toHaveBeenCalledWith(mockInvoice.id);
      expect(subscriptionManager.update).not.toHaveBeenCalled();
      expect(subscriptionManager.cancel).not.toHaveBeenCalled();
    });

    it('finalizes and voids a draft invoice', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'draft' })
      );
      const mockFinalizedInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          ...mockInvoice,
          status: 'open',
          auto_advance: false,
        })
      );
      const mockVoidedInvoice = StripeResponseFactory(
        StripeInvoiceFactory({
          ...mockFinalizedInvoice,
          status: 'void',
        })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
          status: 'incomplete',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest
        .spyOn(invoiceManager, 'safeFinalizeWithoutAutoAdvance')
        .mockResolvedValue(mockFinalizedInvoice);
      jest.spyOn(invoiceManager, 'void').mockResolvedValue(mockVoidedInvoice);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(
        invoiceManager.safeFinalizeWithoutAutoAdvance
      ).toHaveBeenCalledWith(mockInvoice.id);
      expect(invoiceManager.void).toHaveBeenCalledWith(mockInvoice.id);
    });

    it('voids a created finalized invoice', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockInvoice = StripeResponseFactory(
        StripeInvoiceFactory({ status: 'open' })
      );
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: mockInvoice.id,
          status: 'incomplete',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(invoiceManager, 'retrieve').mockResolvedValue(mockInvoice);
      jest.spyOn(invoiceManager, 'void').mockResolvedValue(mockInvoice);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(invoiceManager.void).toHaveBeenCalledWith(mockInvoice.id);
    });

    it('cancels a created setup intent', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: null,
          status: 'incomplete',
        })
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
        stripeIntentId: 'seti_setup_intent_id',
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(setupIntentManager, 'retrieve')
        .mockResolvedValue(mockSetupIntent);
      jest
        .spyOn(setupIntentManager, 'cancel')
        .mockResolvedValue(mockSetupIntent);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(setupIntentManager.cancel).toHaveBeenCalledWith(
        mockSetupIntent.id,
        mockSetupIntent.status
      );
    });

    it('does not delete a customer with preexisting subscriptions', async () => {
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory({
          customer: mockCustomer.id,
          latest_invoice: null,
          status: 'incomplete',
        })
      );
      const mockPreviousSubscription = StripeResponseFactory(
        StripeSubscriptionFactory()
      );
      const mockCart = ResultCartFactory({
        state: CartState.PROCESSING,
        stripeSubscriptionId: mockSubscription.id,
        stripeCustomerId: mockCustomer.id,
      });

      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockRejectedValueOnce(new Error('test'))
        .mockResolvedValue(mockCart);

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(subscriptionManager, 'cancel')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(subscriptionManager, 'listForCustomer')
        .mockResolvedValue([mockPreviousSubscription]);
      jest.spyOn(customerManager, 'delete');

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(Error);

      expect(customerManager.delete).not.toHaveBeenCalledWith(mockCustomer.id);
    });
  });

  describe('setupCart', () => {
    const taxAddress = TaxAddressFactory();
    const args = {
      interval: SubplatInterval.Monthly,
      offeringConfigId: faker.string.uuid(),
      experiment: faker.string.uuid(),
      promoCode: faker.word.noun(),
      uid: faker.string.hexadecimal({
        length: 32,
        prefix: '',
        casing: 'lower',
      }),
      taxAddress,
      currency: faker.finance.currencyCode().toLowerCase(),
      ip: faker.internet.ipv4(),
    };

    const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
    const mockAccount = AccountFactory();
    const mockAccountCustomer = ResultAccountCustomerFactory({
      stripeCustomerId: mockCustomer.id,
    });
    const mockInvoicePreview = InvoicePreviewFactory();
    const mockResultCart = ResultCartFactory();
    const mockPrice = StripePriceFactory();

    beforeEach(async () => {
      jest
        .spyOn(accountCustomerManager, 'getAccountCustomerByUid')
        .mockResolvedValue(mockAccountCustomer);
      jest
        .spyOn(accountManager, 'getAccounts')
        .mockResolvedValue([mockAccount]);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest.spyOn(geodbManager, 'getTaxAddress').mockReturnValue(taxAddress);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(checkoutService, 'getFreeTrialEligibility')
        .mockResolvedValue({ offer: null, userEligible: false });
      jest
        .spyOn(checkoutService, 'getProductFreeTrialOffer')
        .mockResolvedValue(null);
    });

    it('calls createCart with expected parameters', async () => {
      const mockResultCart = ResultCartFactory();
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);

      const result = await cartService.setupCart(args);

      expect(cartManager.createCart).toHaveBeenCalledWith({
        interval: args.interval,
        offeringConfigId: args.offeringConfigId,
        amount: mockInvoicePreview.subtotal,
        uid: args.uid,
        stripeCustomerId: mockAccountCustomer.stripeCustomerId,
        experiment: args.experiment,
        taxAddress,
        currency: mockResolvedCurrency,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        couponCode: args.promoCode,
        isFreeTrial: false,
      });
      expect(result).toEqual(mockResultCart);
    });

    it('throws an error when couponCode is invalid', async () => {
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockRejectedValue(undefined);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);

      await expect(cartService.setupCart(args)).rejects.toThrow(
        CartSetupInvalidPromoCodeError
      );

      expect(
        promotionCodeManager.assertValidForPriceAndCustomer
      ).toHaveBeenCalledWith(
        args.promoCode,
        mockPrice,
        mockResolvedCurrency,
        mockCustomer,
        args.taxAddress
      );
      expect(cartManager.createCart).not.toHaveBeenCalled();
    });

    it('removes couponCode if cart eligibility status is upgrade', async () => {
      const mockResultCart = ResultCartFactory();
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();
      const mockFromOfferingId = faker.string.uuid();
      const mockFromPrice = StripePriceFactory({
        recurring: StripePriceRecurringFactory({ interval: 'month' }),
      });
      const mockSubscription = StripeSubscriptionFactory();
      const mockInvoicePreviewForUpgrade = InvoicePreviewFactory();

      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.UPGRADE,
        fromOfferingConfigId: mockFromOfferingId,
        fromPrice: mockFromPrice,
      });
      jest
        .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(invoiceManager, 'previewUpcomingForUpgrade')
        .mockResolvedValue(mockInvoicePreviewForUpgrade);

      const result = await cartService.setupCart(args);

      expect(cartManager.createCart).toHaveBeenCalledWith({
        interval: args.interval,
        offeringConfigId: args.offeringConfigId,
        amount: mockInvoicePreviewForUpgrade.subtotal,
        uid: args.uid,
        stripeCustomerId: mockAccountCustomer.stripeCustomerId,
        experiment: args.experiment,
        taxAddress,
        currency: mockResolvedCurrency,
        eligibilityStatus: CartEligibilityStatus.UPGRADE,
        isFreeTrial: false,
      });
      expect(result).toEqual(mockResultCart);
      expect(result.couponCode).toBeNull();
    });

    it('throws an error when country to currency result is invalid', async () => {
      const mockAccount = AccountFactory();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(undefined);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);
      jest
        .spyOn(accountManager, 'getAccounts')
        .mockResolvedValue([mockAccount]);

      await expect(() => cartService.setupCart(args)).rejects.toThrow(
        CartCurrencyNotFoundError
      );

      expect(cartManager.createCart).not.toHaveBeenCalled();
    });

    it('returns cart eligibility status blocked_iap', async () => {
      const mockErrorCart = ResultCartFactory({
        state: CartState.FAIL,
      });
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest
        .spyOn(cartManager, 'createErrorCart')
        .mockResolvedValue(mockErrorCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue(
        SubscriptionEligibilityResultFactory({
          subscriptionEligibilityResult: EligibilityStatus.BLOCKED_IAP,
        })
      );

      const result = await cartService.setupCart(args);

      expect(cartManager.createErrorCart).toHaveBeenCalledWith(
        {
          interval: args.interval,
          offeringConfigId: args.offeringConfigId,
          amount: mockInvoicePreview.subtotal,
          uid: args.uid,
          stripeCustomerId: mockAccountCustomer.stripeCustomerId,
          experiment: args.experiment,
          taxAddress,
          currency: mockResolvedCurrency,
          eligibilityStatus: CartEligibilityStatus.BLOCKED_IAP,
          couponCode: args.promoCode,
          isFreeTrial: false,
        },
        CartErrorReasonId.IAP_BLOCKED_CONTACT_SUPPORT
      );
      expect(result).toEqual(mockErrorCart);
    });

    it('returns cart eligibility status downgrade', async () => {
      const mockErrorCart = ResultCartFactory({
        state: CartState.FAIL,
      });
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest
        .spyOn(cartManager, 'createErrorCart')
        .mockResolvedValue(mockErrorCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue(
        SubscriptionEligibilityUpgradeDowngradeResultFactory({
          subscriptionEligibilityResult: EligibilityStatus.DOWNGRADE,
        })
      );

      const result = await cartService.setupCart(args);

      expect(cartManager.createErrorCart).toHaveBeenCalledWith(
        {
          interval: args.interval,
          offeringConfigId: args.offeringConfigId,
          amount: mockInvoicePreview.subtotal,
          uid: args.uid,
          stripeCustomerId: mockAccountCustomer.stripeCustomerId,
          experiment: args.experiment,
          taxAddress,
          currency: mockResolvedCurrency,
          eligibilityStatus: CartEligibilityStatus.DOWNGRADE,
          couponCode: args.promoCode,
          isFreeTrial: false,
        },
        CartErrorReasonId.CART_ELIGIBILITY_STATUS_DOWNGRADE
      );
      expect(result).toEqual(mockErrorCart);
    });

    it('returns cart eligibility status invalid', async () => {
      const mockErrorCart = ResultCartFactory({
        state: CartState.FAIL,
      });
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest
        .spyOn(cartManager, 'createErrorCart')
        .mockResolvedValue(mockErrorCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.INVALID,
      });

      const result = await cartService.setupCart(args);

      expect(cartManager.createErrorCart).toHaveBeenCalledWith(
        {
          interval: args.interval,
          offeringConfigId: args.offeringConfigId,
          amount: mockInvoicePreview.subtotal,
          uid: args.uid,
          stripeCustomerId: mockAccountCustomer.stripeCustomerId,
          experiment: args.experiment,
          taxAddress,
          currency: mockResolvedCurrency,
          eligibilityStatus: CartEligibilityStatus.INVALID,
          couponCode: args.promoCode,
          isFreeTrial: false,
        },
        CartErrorReasonId.CART_ELIGIBILITY_STATUS_INVALID
      );
      expect(result).toEqual(mockErrorCart);
    });

    it('returns cart eligibility status same', async () => {
      const mockErrorCart = ResultCartFactory({
        state: CartState.FAIL,
      });
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest
        .spyOn(cartManager, 'createErrorCart')
        .mockResolvedValue(mockErrorCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.SAME,
      });

      const result = await cartService.setupCart(args);

      expect(cartManager.createErrorCart).toHaveBeenCalledWith(
        {
          interval: args.interval,
          offeringConfigId: args.offeringConfigId,
          amount: mockInvoicePreview.subtotal,
          uid: args.uid,
          stripeCustomerId: mockAccountCustomer.stripeCustomerId,
          experiment: args.experiment,
          taxAddress,
          currency: mockResolvedCurrency,
          eligibilityStatus: CartEligibilityStatus.INVALID,
          couponCode: args.promoCode,
          isFreeTrial: false,
        },
        CartErrorReasonId.CART_ELIGIBILITY_STATUS_SAME
      );
      expect(result).toEqual(mockErrorCart);
    });

    it('throws SetupCartAccountNotFoundError when account does not exist for uid', async () => {
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);
      jest.spyOn(accountManager, 'getAccounts').mockResolvedValue([]);

      await expect(cartService.setupCart(args)).rejects.toThrow(
        SetupCartAccountNotFoundError
      );

      expect(accountManager.getAccounts).toHaveBeenCalledWith([args.uid]);
      expect(cartManager.createCart).not.toHaveBeenCalled();
    });

    it('skips account validation when uid is not provided', async () => {
      const anonArgs = { ...args, uid: undefined };
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);

      const result = await cartService.setupCart(anonArgs);

      expect(accountManager.getAccounts).not.toHaveBeenCalled();
      expect(cartManager.createCart).toHaveBeenCalledWith({
        interval: anonArgs.interval,
        offeringConfigId: anonArgs.offeringConfigId,
        amount: mockInvoicePreview.subtotal,
        uid: undefined,
        stripeCustomerId: undefined,
        experiment: anonArgs.experiment,
        taxAddress,
        currency: mockResolvedCurrency,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        couponCode: anonArgs.promoCode,
        isFreeTrial: false,
      });
      expect(result).toEqual(mockResultCart);
    });

    it('persists isFreeTrial=true for anonymous cart when product has a free-trial offer', async () => {
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();
      const mockOffer = FreeTrialFactory();
      const anonymousArgs = { ...args, uid: undefined };

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);
      jest
        .spyOn(checkoutService, 'getProductFreeTrialOffer')
        .mockResolvedValue(mockOffer);

      await cartService.setupCart(anonymousArgs);

      expect(checkoutService.getProductFreeTrialOffer).toHaveBeenCalledWith({
        offeringConfigId: anonymousArgs.offeringConfigId,
        countryCode: taxAddress.countryCode,
        interval: anonymousArgs.interval,
      });
      expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
      expect(cartManager.createCart).toHaveBeenCalledWith(
        expect.objectContaining({ uid: undefined, isFreeTrial: true })
      );
    });

    it('persists isFreeTrial=false for anonymous cart when product has no free-trial offer', async () => {
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();
      const anonymousArgs = { ...args, uid: undefined };

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);

      await cartService.setupCart(anonymousArgs);

      expect(checkoutService.getProductFreeTrialOffer).toHaveBeenCalled();
      expect(cartManager.createCart).toHaveBeenCalledWith(
        expect.objectContaining({ uid: undefined, isFreeTrial: false })
      );
    });

    it('creates cart with CREATE eligibility when user has active subscription for unrelated product', async () => {
      const mockResolvedCurrency = faker.finance.currencyCode().toLowerCase();

      jest
        .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
        .mockResolvedValue(undefined);
      jest
        .spyOn(currencyManager, 'getCurrencyForCountry')
        .mockReturnValue(mockResolvedCurrency);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockResultCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      const result = await cartService.setupCart(args);

      expect(cartManager.createCart).toHaveBeenCalledWith(
        expect.objectContaining({
          eligibilityStatus: CartEligibilityStatus.CREATE,
          uid: args.uid,
          stripeCustomerId: mockAccountCustomer.stripeCustomerId,
        })
      );
      expect(cartManager.createCart).toHaveBeenCalledWith(
        expect.not.objectContaining({
          fromOfferingConfigId: expect.anything(),
        })
      );
      expect(result).toEqual(mockResultCart);
    });
  });

  describe('getCoupon', () => {
    const mockCartId = faker.string.uuid();
    const mockVersion = faker.number.int();

    it('returns { couponCode } when versions match', async () => {
      const mockCart = ResultCartFactory({
        id: mockCartId,
        version: mockVersion,
        couponCode: 'COUPON',
      });

      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockResolvedValue(mockCart);

      const result = await cartService.getCoupon({
        cartId: mockCartId,
        version: mockVersion,
      });
      expect(result).toEqual({
        couponCode: 'COUPON',
      });

      expect(cartManager.fetchAndValidateCartVersion).toHaveBeenCalledWith(
        mockCartId,
        mockVersion
      );
    });

    it('throws an error when version does not match', async () => {
      const mismatchError = new CartVersionMismatchError(mockCartId);
      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockRejectedValue(mismatchError);

      await expect(
        cartService.getCoupon({ cartId: mockCartId, version: mockVersion })
      ).rejects.toBeInstanceOf(CartVersionMismatchError);

      expect(cartManager.fetchAndValidateCartVersion).toHaveBeenCalledWith(
        mockCartId,
        mockVersion
      );
    });
  });

  describe('restartCart', () => {
    const mockStripeCustomerId = faker.string.uuid();
    const mockAccountCustomer = ResultAccountCustomerFactory({
      stripeCustomerId: mockStripeCustomerId,
    });
    const mockOldCart = ResultCartFactory({
      uid: mockAccountCustomer.uid,
      couponCode: faker.word.noun(),
      stripeSubscriptionId: undefined,
    });
    const mockNewCart = ResultCartFactory();
    const mockPrice = StripePriceFactory();

    beforeEach(async () => {
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockOldCart);
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
    });

    it('fetches old cart and creates new cart with same details and re-validated eligibility', async () => {
      jest
        .spyOn(promotionCodeManager, 'assertValidPromotionCodeNameForPrice')
        .mockResolvedValue(undefined);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockNewCart);
      jest
        .spyOn(accountCustomerManager, 'getAccountCustomerByUid')
        .mockResolvedValue(mockAccountCustomer);

      const result = await cartService.restartCart(mockOldCart.id);

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockOldCart.id);
      expect(eligibilityService.checkEligibility).toHaveBeenCalledWith(
        mockOldCart.interval,
        mockOldCart.offeringConfigId,
        mockOldCart.uid,
        mockAccountCustomer.stripeCustomerId
      );
      expect(cartManager.createCart).toHaveBeenCalledWith({
        uid: mockOldCart.uid,
        interval: mockOldCart.interval,
        offeringConfigId: mockOldCart.offeringConfigId,
        couponCode: mockOldCart.couponCode,
        taxAddress: mockOldCart.taxAddress,
        currency: mockOldCart.currency,
        stripeCustomerId: mockAccountCustomer.stripeCustomerId,
        amount: mockOldCart.amount,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        isFreeTrial: mockOldCart.isFreeTrial,
      });
      expect(result).toEqual(mockNewCart);
    });

    it('creates a FAIL error cart when the user is no longer eligible', async () => {
      jest
        .spyOn(promotionCodeManager, 'assertValidPromotionCodeNameForPrice')
        .mockResolvedValue(undefined);
      jest.spyOn(cartManager, 'createErrorCart').mockResolvedValue(mockNewCart);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockNewCart);
      jest
        .spyOn(accountCustomerManager, 'getAccountCustomerByUid')
        .mockResolvedValue(mockAccountCustomer);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.BLOCKED_IAP,
      });

      const result = await cartService.restartCart(mockOldCart.id);

      expect(cartManager.createErrorCart).toHaveBeenCalledWith(
        expect.objectContaining({
          eligibilityStatus: CartEligibilityStatus.BLOCKED_IAP,
        }),
        CartErrorReasonId.IAP_BLOCKED_CONTACT_SUPPORT
      );
      expect(cartManager.createCart).not.toHaveBeenCalled();
      expect(result).toEqual(mockNewCart);
    });

    it('throws an error when couponCode is invalid', async () => {
      jest
        .spyOn(promotionCodeManager, 'assertValidPromotionCodeNameForPrice')
        .mockRejectedValue(undefined);
      jest.spyOn(cartManager, 'createCart').mockResolvedValue(mockNewCart);

      await expect(() =>
        cartService.restartCart(mockOldCart.id)
      ).rejects.toThrow(CartRestartInvalidPromoCodeError);

      expect(
        promotionCodeManager.assertValidPromotionCodeNameForPrice
      ).toHaveBeenCalledWith(
        mockOldCart.couponCode,
        mockPrice,
        mockOldCart.currency
      );
      expect(cartManager.createCart).not.toHaveBeenCalled();
      expect(cartManager.finishErrorCart).toHaveBeenCalled();
    });
  });

  describe('checkoutCartWithStripe', () => {
    const mockAttributionData = SubscriptionAttributionFactory();
    const mockRequestArgs = CommonMetricsFactory();

    it('accepts payment with stripe', async () => {
      const mockCart = ResultCartFactory();
      const mockPaymentMethodId = faker.string.uuid();

      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'setProcessingCart').mockResolvedValue();
      jest.spyOn(checkoutService, 'payWithStripe').mockResolvedValue();
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await cartService.checkoutCartWithStripe(
        mockCart.id,
        mockCart.version,
        mockPaymentMethodId,
        mockAttributionData,
        mockRequestArgs,
        mockCart.uid
      );

      expect(checkoutService.payWithStripe).toHaveBeenCalledWith(
        mockCart,
        mockPaymentMethodId,
        mockAttributionData,
        mockRequestArgs,
        mockCart.uid
      );
      expect(cartManager.finishErrorCart).not.toHaveBeenCalled();
    });

    it('throws an error when cart version does not match', async () => {
      const mockCart = ResultCartFactory();
      const mockPaymentMethodId = faker.string.uuid();

      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockRejectedValue(new Error());
      jest.spyOn(checkoutService, 'payWithStripe').mockResolvedValue();
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await expect(
        cartService.checkoutCartWithStripe(
          mockCart.id,
          mockCart.version,
          mockPaymentMethodId,
          mockAttributionData,
          mockRequestArgs,
          mockCart.uid
        )
      ).rejects.toBeInstanceOf(CartStateProcessingError);

      expect(checkoutService.payWithStripe).not.toHaveBeenCalled();
      expect(cartManager.finishErrorCart).toHaveBeenCalled();
    });

    it('emits pay_setup.fail when checkout fails', async () => {
      const mockCart = ResultCartFactory();
      const mockPaymentMethodId = faker.string.uuid();

      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockRejectedValue(new Error('boom'));
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      const emitSpy = jest.spyOn(checkoutEmitter, 'emit');

      await expect(
        cartService.checkoutCartWithStripe(
          mockCart.id,
          mockCart.version,
          mockPaymentMethodId,
          mockAttributionData,
          mockRequestArgs,
          mockCart.uid
        )
      ).rejects.toBeInstanceOf(CartStateProcessingError);

      expect(emitSpy).toHaveBeenCalledWith(
        'checkoutFail',
        expect.objectContaining({
          ipAddress: mockRequestArgs.ipAddress,
          userAgent: mockRequestArgs.userAgent,
          params: expect.objectContaining({
            cartId: mockCart.id,
            offeringId: mockCart.offeringConfigId,
            interval: mockCart.interval,
          }),
        })
      );
    });
  });

  describe('checkoutCartWithPaypal', () => {
    const mockAttributionData = SubscriptionAttributionFactory();
    const mockRequestArgs = CommonMetricsFactory();

    it('accepts payment with Paypal', async () => {
      const mockCart = ResultCartFactory();
      const mockToken = faker.string.uuid();

      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockResolvedValue(mockCart);
      jest.spyOn(cartManager, 'setProcessingCart').mockResolvedValue();
      jest.spyOn(checkoutService, 'payWithPaypal').mockResolvedValue();
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await cartService.checkoutCartWithPaypal(
        mockCart.id,
        mockCart.version,
        mockAttributionData,
        mockRequestArgs,
        mockCart.uid,
        mockToken
      );

      expect(checkoutService.payWithPaypal).toHaveBeenCalledWith(
        mockCart,
        mockAttributionData,
        mockRequestArgs,
        mockCart.uid,
        mockToken
      );
      expect(cartManager.finishErrorCart).not.toHaveBeenCalled();
    });

    it('reject with CartStateProcessingError if cart could not be set to processing', async () => {
      const mockCart = ResultCartFactory();
      const mockToken = faker.string.uuid();

      jest
        .spyOn(cartManager, 'fetchAndValidateCartVersion')
        .mockRejectedValue(new Error('test'));
      jest.spyOn(checkoutService, 'payWithPaypal').mockResolvedValue();
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await expect(
        cartService.checkoutCartWithPaypal(
          mockCart.id,
          mockCart.version,
          mockAttributionData,
          mockRequestArgs,
          mockCart.uid,
          mockToken
        )
      ).rejects.toBeInstanceOf(CartStateProcessingError);

      expect(checkoutService.payWithPaypal).not.toHaveBeenCalled();
      expect(cartManager.finishErrorCart).toHaveBeenCalled();
    });
  });

  describe('finalizeProcessingCart', () => {
    const mockPaymentMethod = StripeResponseFactory(
      StripePaymentMethodFactory({})
    );

    beforeEach(() => {
      jest
        .spyOn(paymentMethodManager, 'retrieve')
        .mockResolvedValue(mockPaymentMethod);
    });

    it('throws an error for a cart that has no uid', async () => {
      const mockCart = ResultCartFactory();

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(CartError);
      expect(cartManager.finishErrorCart).toHaveBeenCalled();
    });
    it('throws a CartSubscriptionNotFoundError', async () => {
      const mockCart = ResultCartFactory({
        uid: faker.string.hexadecimal({
          length: 32,
          prefix: '',
          casing: 'lower',
        }),
        stripeSubscriptionId: null,
      });

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

      await expect(
        cartService.finalizeProcessingCart(mockCart.id)
      ).rejects.toThrow(CartSubscriptionNotFoundError);
      expect(cartManager.finishErrorCart).toHaveBeenCalled();
    });
    it('calls checkoutService.postPaySteps', async () => {
      const mockCart = ResultCartFactory({
        uid: faker.string.hexadecimal({
          length: 32,
          prefix: '',
          casing: 'lower',
        }),
      });
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory()
      );

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(checkoutService, 'postPaySteps').mockResolvedValue();

      await cartService.finalizeProcessingCart(mockCart.id);

      expect(checkoutService.postPaySteps).toHaveBeenCalledWith({
        cart: mockCart,
        version: mockCart.version,
        subscription: mockSubscription,
        uid: mockCart.uid,
        paymentProvider: 'stripe',
        paymentForm: SubPlatPaymentMethodType.Card,
        isCancelInterstitialOffer: false,
      });
    });
  });

  describe('finalizeCartWithError', () => {
    it('calls cartManager.finishErrorCart', async () => {
      const mockCart = ResultCartFactory();
      const mockErrorCart = FinishErrorCartFactory();

      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

      await cartService.finalizeCartWithError(
        mockCart.id,
        mockErrorCart.errorReasonId
      );

      expect(cartManager.finishErrorCart).toHaveBeenCalledWith(mockCart.id, {
        errorReasonId: mockErrorCart.errorReasonId,
      });
    });

    it('should swallow error if cart already in fail state', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.FAIL,
      });
      const mockErrorCart = FinishErrorCartFactory();

      jest.spyOn(cartManager, 'finishErrorCart').mockRejectedValue(undefined);
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

      await cartService.finalizeCartWithError(
        mockCart.id,
        mockErrorCart.errorReasonId
      );

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
    });

    it('should throw error if cart is not in fail state and finishErrorCart failed', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.SUCCESS,
      });
      const mockErrorCart = FinishErrorCartFactory();

      jest.spyOn(cartManager, 'finishErrorCart').mockRejectedValue(new Error());
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

      await expect(
        cartService.finalizeCartWithError(
          mockCart.id,
          mockErrorCart.errorReasonId
        )
      ).rejects.toThrow(Error);

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
    });

    it('should throw error if fetchCart fails and finishErrorCart failed', async () => {
      const mockCart = ResultCartFactory();
      const mockErrorCart = FinishErrorCartFactory();

      jest.spyOn(cartManager, 'finishErrorCart').mockRejectedValue(undefined);
      jest.spyOn(cartManager, 'fetchCartById').mockRejectedValue(new Error());

      await expect(
        cartService.finalizeCartWithError(
          mockCart.id,
          mockErrorCart.errorReasonId
        )
      ).rejects.toThrow(Error);

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
    });
  });

  describe('updateCart', () => {
    describe('updates cart with tax address and currency', () => {
      const mockCurrency = faker.finance.currencyCode().toLowerCase();
      const mockCart = ResultCartFactory({
        stripeSubscriptionId: undefined,
        currency: mockCurrency,
        eligibilityStatus: CartEligibilityStatus.INVALID,
      });
      const mockUpdateCartInput = UpdateCartInputFactory({
        taxAddress: {
          postalCode: faker.location.zipCode(),
          countryCode: faker.location.countryCode(),
        },
      });
      const mockPrice = StripePriceFactory();
      const mockPreviewInvoice = InvoicePreviewFactory();
      const expectedUpdateCart = {
        ...mockUpdateCartInput,
        currency: mockCurrency,
        isFreeTrial: false,
      };
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());

      beforeEach(() => {
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest.spyOn(cartManager, 'updateFreshCart').mockResolvedValue();
        jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
        jest
          .spyOn(currencyManager, 'getCurrencyForCountry')
          .mockReturnValue(mockCurrency);
        jest
          .spyOn(productConfigurationManager, 'retrieveStripePrice')
          .mockResolvedValue(mockPrice);
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockResolvedValue(undefined);
        jest
          .spyOn(invoiceManager, 'previewUpcoming')
          .mockResolvedValue(mockPreviewInvoice);
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: null, userEligible: false });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(null);
      });

      it('calls cartManager.updateFreshCart with no currency change', async () => {
        await cartService.updateCart(
          mockCart.id,
          mockCart.version,
          mockUpdateCartInput
        );

        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expectedUpdateCart
        );
        expect(cartManager.finishErrorCart).not.toHaveBeenCalled();
      });

      it('currency changes and existing coupon validates successfully', async () => {
        const mockCart = ResultCartFactory({
          stripeSubscriptionId: undefined,
          couponCode: 'PERCENTAGE_COUPON',
          currency: 'RANDOM_CURRENCY', // purposfully invalid so that in doesn't conflict
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

        await cartService.updateCart(
          mockCart.id,
          mockCart.version,
          mockUpdateCartInput
        );

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith(
          mockCart.couponCode,
          mockPrice,
          mockCurrency,
          mockCustomer
        );
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          {
            ...expectedUpdateCart,
            amount: mockPreviewInvoice.subtotal,
          }
        );
      });

      it('currency changes and existing coupon validation fails', async () => {
        const mockCart = ResultCartFactory({
          stripeSubscriptionId: undefined,
          couponCode: 'PERCENTAGE_COUPON',
          currency: 'RANDOM_CURRENCY', // purposfully invalid so that in doesn't conflict
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockRejectedValue(new Error('any error'));
        await cartService.updateCart(
          mockCart.id,
          mockCart.version,
          mockUpdateCartInput
        );

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith(
          mockCart.couponCode,
          mockPrice,
          mockCurrency,
          mockCustomer
        );
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          {
            ...expectedUpdateCart,
            couponCode: null,
            amount: mockPreviewInvoice.subtotal,
          }
        );
      });

      it('throws if country to currency result is not valid', async () => {
        jest
          .spyOn(currencyManager, 'getCurrencyForCountry')
          .mockReturnValue(undefined);
        jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();

        await expect(
          cartService.updateCart(
            mockCart.id,
            mockCart.version,
            mockUpdateCartInput
          )
        ).rejects.toBeInstanceOf(CartCurrencyNotFoundError);
      });
    });

    describe('updates cart with coupon code', () => {
      const mockPrice = StripePriceFactory();
      const mockUpdateCartInput = UpdateCartInputFactory({
        couponCode: faker.word.noun(),
      });
      const expectedUpdateCart = {
        ...mockUpdateCartInput,
        isFreeTrial: false,
      };

      beforeEach(async () => {
        jest
          .spyOn(productConfigurationManager, 'retrieveStripePrice')
          .mockResolvedValue(mockPrice);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockResolvedValue(undefined);
        jest.spyOn(cartManager, 'updateFreshCart').mockResolvedValue();
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: null, userEligible: false });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(null);
      });

      it('success if coupon is valid for new customer', async () => {
        const mockCart = ResultCartFactory({
          stripeCustomerId: undefined,
          stripeSubscriptionId: undefined,
          eligibilityStatus: CartEligibilityStatus.INVALID,
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        await cartService.updateCart(
          mockCart.id,
          mockCart.version,
          mockUpdateCartInput
        );

        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expectedUpdateCart
        );
      });

      it('success if coupon is valid for existing customer', async () => {
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const mockCart = ResultCartFactory({
          stripeCustomerId: mockCustomer.id,
          stripeSubscriptionId: undefined,
          taxAddress: TaxAddressFactory(),
          eligibilityStatus: CartEligibilityStatus.INVALID,
        });
        const mockPreviewInvoice = InvoicePreviewFactory();

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
        jest
          .spyOn(invoiceManager, 'previewUpcoming')
          .mockResolvedValue(mockPreviewInvoice);

        await cartService.updateCart(
          mockCart.id,
          mockCart.version,
          mockUpdateCartInput
        );

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith(
          mockUpdateCartInput.couponCode,
          mockPrice,
          mockCart.currency,
          mockCustomer
        );
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expectedUpdateCart
        );
      });

      it('throws if coupon is not valid', async () => {
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const mockCart = ResultCartFactory({
          stripeSubscriptionId: undefined,
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockRejectedValue(new CouponErrorInvalidCode());
        jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);

        await expect(
          cartService.updateCart(
            mockCart.id,
            mockCart.version,
            mockUpdateCartInput
          )
        ).rejects.toBeInstanceOf(CouponErrorInvalidCode);

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith(
          mockUpdateCartInput.couponCode,
          mockPrice,
          mockCart.currency,
          mockCustomer
        );
        expect(cartManager.updateFreshCart).not.toHaveBeenCalled();
        expect(cartManager.finishErrorCart).not.toHaveBeenCalled();
      });

      it('throws CouponErrorCannotRedeem if coupon cannot be redeemed because of prior transactions', async () => {
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const mockCart = ResultCartFactory({
          stripeCustomerId: mockCustomer.id,
          stripeSubscriptionId: undefined,
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockRejectedValue(new CouponErrorCannotRedeem());

        await expect(
          cartService.updateCart(
            mockCart.id,
            mockCart.version,
            mockUpdateCartInput
          )
        ).rejects.toBeInstanceOf(CouponErrorCannotRedeem);

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith(
          mockUpdateCartInput.couponCode,
          mockPrice,
          mockCart.currency,
          mockCustomer
        );
      });

      it('throws error if previewUpcoming returns error', async () => {
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const mockCart = ResultCartFactory({
          stripeCustomerId: mockCustomer.id,
          stripeSubscriptionId: undefined,
        });
        const stripeError = new Stripe.errors.StripeInvalidRequestError({
          type: 'invalid_request_error',
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockRejectedValue(stripeError);

        await expect(
          cartService.updateCart(
            mockCart.id,
            mockCart.version,
            mockUpdateCartInput
          )
        ).rejects.toThrow();

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith(
          mockUpdateCartInput.couponCode,
          mockPrice,
          mockCart.currency,
          mockCustomer
        );
      });
    });

    describe('isFreeTrial recomputation', () => {
      const mockUid = faker.string.hexadecimal({
        length: 32,
        prefix: '',
        casing: 'lower',
      });
      const mockTaxAddress = TaxAddressFactory();
      const mockOffer = FreeTrialFactory();

      beforeEach(() => {
        jest.spyOn(cartManager, 'updateFreshCart').mockResolvedValue();
        jest
          .spyOn(productConfigurationManager, 'retrieveStripePrice')
          .mockResolvedValue(StripePriceFactory());
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockResolvedValue(undefined);
      });

      it('preserves isFreeTrial=true on coupon apply for signed-in CREATE cart with an offer', async () => {
        const mockCart = ResultCartFactory({
          uid: mockUid,
          taxAddress: mockTaxAddress,
          eligibilityStatus: CartEligibilityStatus.CREATE,
          isFreeTrial: true,
          stripeCustomerId: undefined,
          stripeSubscriptionId: undefined,
        });
        const mockInput = UpdateCartInputFactory({
          couponCode: faker.word.noun(),
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: mockOffer, userEligible: true });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(null);

        await cartService.updateCart(mockCart.id, mockCart.version, mockInput);

        expect(checkoutService.getFreeTrialEligibility).toHaveBeenCalledWith({
          uid: mockUid,
          offeringConfigId: mockCart.offeringConfigId,
          countryCode: mockTaxAddress.countryCode,
          interval: mockCart.interval,
          eligibilityStatus: EligibilityStatus.CREATE,
        });
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expect.objectContaining({ isFreeTrial: true })
        );
      });

      it('flips isFreeTrial to false when new country has no free-trial offer', async () => {
        const newTaxAddress = TaxAddressFactory();
        const mockCart = ResultCartFactory({
          uid: mockUid,
          taxAddress: mockTaxAddress,
          eligibilityStatus: CartEligibilityStatus.CREATE,
          isFreeTrial: true,
          stripeCustomerId: undefined,
          stripeSubscriptionId: undefined,
        });
        const mockInput = UpdateCartInputFactory({
          taxAddress: newTaxAddress,
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(currencyManager, 'getCurrencyForCountry')
          .mockReturnValue(mockCart.currency);
        jest
          .spyOn(invoiceManager, 'previewUpcoming')
          .mockResolvedValue(InvoicePreviewFactory());
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: null, userEligible: false });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(null);

        await cartService.updateCart(mockCart.id, mockCart.version, mockInput);

        expect(checkoutService.getFreeTrialEligibility).toHaveBeenCalledWith(
          expect.objectContaining({ countryCode: newTaxAddress.countryCode })
        );
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expect.objectContaining({ isFreeTrial: false })
        );
      });

      it('preserves isFreeTrial=true for anonymous cart when product still has an offer', async () => {
        const mockCart = ResultCartFactory({
          uid: undefined,
          taxAddress: mockTaxAddress,
          eligibilityStatus: CartEligibilityStatus.CREATE,
          isFreeTrial: true,
          stripeCustomerId: undefined,
          stripeSubscriptionId: undefined,
        });
        const mockInput = UpdateCartInputFactory({
          couponCode: faker.word.noun(),
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: null, userEligible: false });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(mockOffer);

        await cartService.updateCart(mockCart.id, mockCart.version, mockInput);

        expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
        expect(checkoutService.getProductFreeTrialOffer).toHaveBeenCalledWith({
          offeringConfigId: mockCart.offeringConfigId,
          countryCode: mockTaxAddress.countryCode,
          interval: mockCart.interval,
        });
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expect.objectContaining({ isFreeTrial: true })
        );
      });

      it('returns isFreeTrial=false when signed-in cart eligibility is not CREATE', async () => {
        const mockCart = ResultCartFactory({
          uid: mockUid,
          taxAddress: mockTaxAddress,
          eligibilityStatus: CartEligibilityStatus.UPGRADE,
          isFreeTrial: false,
          stripeCustomerId: undefined,
          stripeSubscriptionId: undefined,
        });
        const mockInput = UpdateCartInputFactory({
          couponCode: faker.word.noun(),
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: mockOffer, userEligible: true });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(mockOffer);

        await cartService.updateCart(mockCart.id, mockCart.version, mockInput);

        expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
        expect(checkoutService.getProductFreeTrialOffer).not.toHaveBeenCalled();
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expect.objectContaining({ isFreeTrial: false })
        );
      });
    });

    describe('re-previews invoice when tax address country changes currency', () => {
      it('updates cart amount to new invoice subtotal when currency changes', async () => {
        const oldCurrency = 'usd';
        const newCurrency = 'eur';
        const mockPrice = StripePriceFactory();
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const newSubtotal = 1299;
        const mockPreviewInvoice = InvoicePreviewFactory({
          subtotal: newSubtotal,
        });
        const mockCart = ResultCartFactory({
          currency: oldCurrency,
          stripeCustomerId: mockCustomer.id,
          stripeSubscriptionId: undefined,
          eligibilityStatus: CartEligibilityStatus.CREATE,
        });
        const newTaxAddress = TaxAddressFactory({
          countryCode: 'DE',
        });
        const mockInput = UpdateCartInputFactory({
          taxAddress: newTaxAddress,
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest.spyOn(cartManager, 'updateFreshCart').mockResolvedValue();
        jest
          .spyOn(currencyManager, 'getCurrencyForCountry')
          .mockReturnValue(newCurrency);
        jest
          .spyOn(productConfigurationManager, 'retrieveStripePrice')
          .mockResolvedValue(mockPrice);
        jest
          .spyOn(invoiceManager, 'previewUpcoming')
          .mockResolvedValue(mockPreviewInvoice);
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: null, userEligible: false });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(null);

        await cartService.updateCart(mockCart.id, mockCart.version, mockInput);

        expect(invoiceManager.previewUpcoming).toHaveBeenCalledWith({
          priceId: mockPrice.id,
          currency: newCurrency,
          taxAddress: newTaxAddress,
          couponCode: undefined,
        });
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expect.objectContaining({
            currency: newCurrency,
            amount: newSubtotal,
          })
        );
      });

      it('clears coupon when currency changes and coupon is invalid for new currency', async () => {
        const oldCurrency = 'usd';
        const newCurrency = 'eur';
        const mockPrice = StripePriceFactory();
        const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
        const mockPreviewInvoice = InvoicePreviewFactory();
        const mockCart = ResultCartFactory({
          currency: oldCurrency,
          couponCode: 'SAVE10',
          stripeCustomerId: mockCustomer.id,
          stripeSubscriptionId: undefined,
          eligibilityStatus: CartEligibilityStatus.CREATE,
        });
        const newTaxAddress = TaxAddressFactory({
          countryCode: 'DE',
        });
        const mockInput = UpdateCartInputFactory({
          taxAddress: newTaxAddress,
        });

        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest.spyOn(cartManager, 'updateFreshCart').mockResolvedValue();
        jest
          .spyOn(currencyManager, 'getCurrencyForCountry')
          .mockReturnValue(newCurrency);
        jest
          .spyOn(productConfigurationManager, 'retrieveStripePrice')
          .mockResolvedValue(mockPrice);
        jest
          .spyOn(invoiceManager, 'previewUpcoming')
          .mockResolvedValue(mockPreviewInvoice);
        jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
        jest
          .spyOn(promotionCodeManager, 'assertValidForPriceAndCustomer')
          .mockRejectedValue(new Error('coupon not valid for currency'));
        jest
          .spyOn(checkoutService, 'getFreeTrialEligibility')
          .mockResolvedValue({ offer: null, userEligible: false });
        jest
          .spyOn(checkoutService, 'getProductFreeTrialOffer')
          .mockResolvedValue(null);

        await cartService.updateCart(mockCart.id, mockCart.version, mockInput);

        expect(
          promotionCodeManager.assertValidForPriceAndCustomer
        ).toHaveBeenCalledWith('SAVE10', mockPrice, newCurrency, mockCustomer);
        expect(cartManager.updateFreshCart).toHaveBeenCalledWith(
          mockCart.id,
          mockCart.version,
          expect.objectContaining({
            couponCode: null,
            currency: newCurrency,
            amount: mockPreviewInvoice.subtotal,
          })
        );
      });
    });
  });

  describe('getDbCart', () => {
    it('returns cart state and isFreeTrial', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

      const result = await cartService.getDbCart(mockCart.id);
      expect(result).toEqual({
        state: mockCart.state,
        isFreeTrial: mockCart.isFreeTrial,
      });

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
    });
  });

  describe('getCart', () => {
    const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
    const mockCustomerSession = StripeResponseFactory(
      StripeCustomerSessionFactory()
    );
    const mockSubscription = StripeSubscriptionFactory();
    const mockListSubscriptions = StripeApiListFactory([mockSubscription]);
    const mockSubscriptionRetrieve = StripeResponseFactory(mockSubscription);
    const mockPaymentMethod = StripeResponseFactory(
      StripePaymentMethodFactory({})
    );
    const mockPricingForCurrency = PricingForCurrencyFactory();
    const mockCheckEligibility = SubscriptionEligibilityResultFactory();
    const mockPrice = StripePriceFactory();
    const mockUpcomingInvoicePreview = InvoicePreviewFactory();
    const mockLatestInvoicePreview = InvoicePreviewFactory();

    beforeEach(() => {
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(cartService, 'metricsOptedOut').mockResolvedValue(false);
      jest
        .spyOn(eligibilityService, 'checkEligibility')
        .mockResolvedValue(mockCheckEligibility);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(subscriptionManager, 'listForCustomer')
        .mockResolvedValue(mockListSubscriptions.data);
      jest
        .spyOn(customerSessionManager, 'createCheckoutSession')
        .mockResolvedValue(mockCustomerSession);
      jest
        .spyOn(priceManager, 'retrievePricingForCurrency')
        .mockResolvedValue(mockPricingForCurrency);
      jest
        .spyOn(paymentMethodManager, 'retrieve')
        .mockResolvedValue(mockPaymentMethod);
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscriptionRetrieve);
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockUpcomingInvoicePreview);
      jest
        .spyOn(invoiceManager, 'previewUpcomingSubscription')
        .mockResolvedValue(mockUpcomingInvoicePreview);
      jest
        .spyOn(invoiceManager, 'preview')
        .mockResolvedValue(mockLatestInvoicePreview);
      jest
        .spyOn(checkoutService, 'getFreeTrialEligibility')
        .mockResolvedValue({ offer: null, userEligible: false });
      jest
        .spyOn(checkoutService, 'getProductFreeTrialOffer')
        .mockResolvedValue(null);
    });

    it('returns cart and upcomingInvoicePreview', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      const result = await cartService.getCart(mockCart.id);
      expect(result).toEqual({
        ...mockCart,
        offeringPrice: mockPricingForCurrency.unitAmountForCurrency,
        upcomingInvoicePreview: mockInvoicePreview,
        paymentInfo: {
          type: mockPaymentMethod.type,
          last4: mockPaymentMethod.card?.last4,
          brand: mockPaymentMethod.card?.brand,
          customerSessionClientSecret: mockCustomerSession.client_secret,
        },
        metricsOptedOut: false,
        hasActiveSubscriptions: true,
        freeTrialOffer: null,
        freeTrialUserEligible: false,
      });

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
      expect(
        productConfigurationManager.retrieveStripePrice
      ).toHaveBeenCalledWith(mockCart.offeringConfigId, mockCart.interval);
      expect(customerManager.retrieve).toHaveBeenCalledWith(
        mockCart.stripeCustomerId
      );
      expect(invoiceManager.previewUpcoming).toHaveBeenCalledWith({
        priceId: mockPrice.id,
        currency: mockCart.currency,
        customer: mockCustomer,
        taxAddress: mockCart.taxAddress,
      });
    });

    it('returns cart and upcomingInvoicePreview and latestInvoicePreview', async () => {
      const mockCart = ResultCartFactory({
        stripeSubscriptionId: mockSubscription.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory();
      const mockLatestInvoicePreview = InvoicePreviewFactory();
      const mockPaymentMethod = StripeResponseFactory(
        StripePaymentMethodFactory({})
      );
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'preview')
        .mockResolvedValue(mockLatestInvoicePreview);
      jest
        .spyOn(paymentMethodManager, 'retrieve')
        .mockResolvedValue(mockPaymentMethod);

      const result = await cartService.getCart(mockCart.id);
      expect(result).toEqual({
        ...mockCart,
        offeringPrice: mockPricingForCurrency.unitAmountForCurrency,
        upcomingInvoicePreview: mockLatestInvoicePreview,
        latestInvoicePreview: mockLatestInvoicePreview,
        metricsOptedOut: false,
        paymentInfo: {
          type: mockPaymentMethod.type,
          last4: mockPaymentMethod.card?.last4,
          brand: mockPaymentMethod.card?.brand,
          customerSessionClientSecret: mockCustomerSession.client_secret,
        },
        hasActiveSubscriptions: true,
        freeTrialOffer: null,
        freeTrialUserEligible: false,
      });

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
      expect(
        productConfigurationManager.retrieveStripePrice
      ).toHaveBeenCalledWith(mockCart.offeringConfigId, mockCart.interval);
      expect(customerManager.retrieve).toHaveBeenCalledWith(
        mockCart.stripeCustomerId
      );
      expect(invoiceManager.preview).toHaveBeenCalledWith(
        mockSubscription.latest_invoice
      );
    });

    it('returns cart with success state', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.SUCCESS,
        stripeSubscriptionId: mockSubscription.id,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory();
      const mockLatestInvoicePreview = InvoicePreviewFactory();
      const mockPaymentMethod = StripeResponseFactory(
        StripePaymentMethodFactory({})
      );
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'preview')
        .mockResolvedValue(mockLatestInvoicePreview);
      jest
        .spyOn(paymentMethodManager, 'retrieve')
        .mockResolvedValue(mockPaymentMethod);

      const result = await cartService.getCart(mockCart.id);
      expect(result).toEqual({
        ...mockCart,
        offeringPrice: mockPricingForCurrency.unitAmountForCurrency,
        upcomingInvoicePreview: mockLatestInvoicePreview,
        latestInvoicePreview: mockLatestInvoicePreview,
        metricsOptedOut: false,
        paymentInfo: {
          type: mockPaymentMethod.type,
          last4: mockPaymentMethod.card?.last4,
          brand: mockPaymentMethod.card?.brand,
          customerSessionClientSecret: mockCustomerSession.client_secret,
        },
        hasActiveSubscriptions: true,
        freeTrialOffer: null,
        freeTrialUserEligible: false,
      });

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
      expect(
        productConfigurationManager.retrieveStripePrice
      ).toHaveBeenCalledWith(mockCart.offeringConfigId, mockCart.interval);
      expect(customerManager.retrieve).toHaveBeenCalledWith(
        mockCart.stripeCustomerId
      );
      expect(invoiceManager.preview).toHaveBeenCalledWith(
        mockSubscription.latest_invoice
      );
    });

    describe('when the cart has a promotion code', () => {
      it('previews with the promotion code before checkout creates a subscription', async () => {
        const mockCart = ResultCartFactory({
          state: CartState.START,
          stripeSubscriptionId: null,
          couponCode: 'SINGLEUSE',
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

        await cartService.getCart(mockCart.id);

        expect(invoiceManager.previewUpcoming).toHaveBeenCalledWith({
          priceId: mockPrice.id,
          currency: mockCart.currency,
          customer: mockCustomer,
          taxAddress: mockCart.taxAddress,
          couponCode: 'SINGLEUSE',
        });
      });

      describe('when the cart subscription is trialing', () => {
        const mockTrialingSubscription = StripeSubscriptionFactory({
          id: mockSubscription.id,
          status: 'trialing',
        });
        const mockTrialCart = () =>
          ResultCartFactory({
            state: CartState.SUCCESS,
            stripeSubscriptionId: mockSubscription.id,
            couponCode: 'SINGLEUSE',
          });

        beforeEach(() => {
          jest
            .spyOn(subscriptionManager, 'listForCustomer')
            .mockResolvedValue([mockTrialingSubscription]);
        });

        it('returns the preview of the first charge after the trial', async () => {
          const cart = mockTrialCart();
          const mockSubscriptionPreview = InvoicePreviewFactory();
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);
          jest
            .spyOn(invoiceManager, 'previewUpcomingSubscription')
            .mockResolvedValue(mockSubscriptionPreview);

          const result = await cartService.getCart(cart.id);

          expect(result.upcomingInvoicePreview).toBe(mockSubscriptionPreview);
          expect(
            invoiceManager.previewUpcomingSubscription
          ).toHaveBeenCalledWith({
            customer: mockCustomer,
            subscription: mockTrialingSubscription,
          });
        });

        it('does not send the promotion code to Stripe', async () => {
          const cart = mockTrialCart();
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);

          await cartService.getCart(cart.id);

          expect(invoiceManager.previewUpcoming).not.toHaveBeenCalled();
        });
      });

      describe('when the cart subscription is not trialing', () => {
        const mockFailedCart = () =>
          ResultCartFactory({
            state: CartState.FAIL,
            stripeSubscriptionId: mockSubscription.id,
            couponCode: 'SINGLEUSE',
          });

        describe('when the cart subscription is active', () => {
          const mockActiveSubscription = StripeSubscriptionFactory({
            id: mockSubscription.id,
            status: 'active',
          });
          const mockSucceededCart = () =>
            ResultCartFactory({
              state: CartState.SUCCESS,
              stripeSubscriptionId: mockSubscription.id,
              couponCode: 'SINGLEUSE',
            });

          beforeEach(() => {
            jest
              .spyOn(subscriptionManager, 'listForCustomer')
              .mockResolvedValue([mockActiveSubscription]);
          });

          it('returns the latest invoice preview', async () => {
            const cart = mockSucceededCart();
            const mockCheckoutInvoicePreview = InvoicePreviewFactory();
            jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);
            jest
              .spyOn(invoiceManager, 'preview')
              .mockResolvedValue(mockCheckoutInvoicePreview);

            const result = await cartService.getCart(cart.id);

            expect(result.upcomingInvoicePreview).toBe(
              mockCheckoutInvoicePreview
            );
            expect(invoiceManager.preview).toHaveBeenCalledWith(
              mockActiveSubscription.latest_invoice
            );
          });

          it('fetches the latest invoice once for both previews', async () => {
            const cart = mockSucceededCart();
            jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);

            await cartService.getCart(cart.id);

            expect(invoiceManager.preview).toHaveBeenCalledTimes(1);
          });

          it('does not send the promotion code to Stripe', async () => {
            const cart = mockSucceededCart();
            jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);

            await cartService.getCart(cart.id);

            expect(invoiceManager.previewUpcoming).not.toHaveBeenCalled();
          });
        });

        it('returns the preview of the incomplete subscription latest invoice', async () => {
          const cart = mockFailedCart();
          const mockIncompleteSubscription = StripeSubscriptionFactory({
            id: mockSubscription.id,
            status: 'incomplete',
          });
          const mockCheckoutInvoicePreview = InvoicePreviewFactory();
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);
          jest
            .spyOn(subscriptionManager, 'listForCustomer')
            .mockResolvedValue([mockIncompleteSubscription]);
          jest
            .spyOn(invoiceManager, 'preview')
            .mockResolvedValue(mockCheckoutInvoicePreview);

          const result = await cartService.getCart(cart.id);

          expect(result.upcomingInvoicePreview).toBe(
            mockCheckoutInvoicePreview
          );
          expect(invoiceManager.preview).toHaveBeenCalledWith(
            mockIncompleteSubscription.latest_invoice
          );
          expect(invoiceManager.previewUpcoming).not.toHaveBeenCalled();
        });

        it('returns the incomplete subscription latest invoice preview while the cart is processing', async () => {
          const cart = ResultCartFactory({
            state: CartState.PROCESSING,
            stripeSubscriptionId: mockSubscription.id,
            couponCode: 'SINGLEUSE',
          });
          const mockIncompleteSubscription = StripeSubscriptionFactory({
            id: mockSubscription.id,
            status: 'incomplete',
          });
          const mockCheckoutInvoicePreview = InvoicePreviewFactory();
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);
          jest
            .spyOn(subscriptionManager, 'listForCustomer')
            .mockResolvedValue([mockIncompleteSubscription]);
          jest
            .spyOn(invoiceManager, 'preview')
            .mockResolvedValue(mockCheckoutInvoicePreview);

          const result = await cartService.getCart(cart.id);

          expect(result.upcomingInvoicePreview).toBe(
            mockCheckoutInvoicePreview
          );
          expect(invoiceManager.preview).toHaveBeenCalledWith(
            mockIncompleteSubscription.latest_invoice
          );
        });

        it('retrieves a canceled subscription missing from the customer list', async () => {
          const cart = mockFailedCart();
          const mockCanceledSubscription = StripeResponseFactory(
            StripeSubscriptionFactory({
              id: mockSubscription.id,
              status: 'canceled',
            })
          );
          const mockCheckoutInvoicePreview = InvoicePreviewFactory();
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);
          jest
            .spyOn(subscriptionManager, 'listForCustomer')
            .mockResolvedValue([]);
          jest
            .spyOn(subscriptionManager, 'retrieve')
            .mockResolvedValue(mockCanceledSubscription);
          jest
            .spyOn(invoiceManager, 'preview')
            .mockResolvedValue(mockCheckoutInvoicePreview);

          const result = await cartService.getCart(cart.id);

          expect(subscriptionManager.retrieve).toHaveBeenCalledWith(
            mockSubscription.id
          );
          expect(result.upcomingInvoicePreview).toBe(
            mockCheckoutInvoicePreview
          );
          expect(invoiceManager.previewUpcoming).not.toHaveBeenCalled();
        });

        it('throws when the subscription has no latest invoice', async () => {
          const cart = mockFailedCart();
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(cart);
          jest.spyOn(subscriptionManager, 'listForCustomer').mockResolvedValue([
            StripeSubscriptionFactory({
              id: mockSubscription.id,
              status: 'incomplete',
              latest_invoice: null,
            }),
          ]);

          await expect(cartService.getCart(cart.id)).rejects.toThrow(
            /GetCartSubscriptionIdCartError/
          );
        });
      });
    });

    it('returns cart and upcomingInvoicePreview if customer is undefined', async () => {
      const mockCart = ResultCartFactory({
        stripeCustomerId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockPrice = StripePriceFactory();
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve');
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      const result = await cartService.getCart(mockCart.id);
      expect(result).toEqual({
        ...mockCart,
        offeringPrice: mockPricingForCurrency.unitAmountForCurrency,
        upcomingInvoicePreview: mockInvoicePreview,
        metricsOptedOut: false,
        hasActiveSubscriptions: false,
        freeTrialOffer: null,
        freeTrialUserEligible: false,
      });

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
      expect(
        productConfigurationManager.retrieveStripePrice
      ).toHaveBeenCalledWith(mockCart.offeringConfigId, mockCart.interval);
      expect(customerManager.retrieve).not.toHaveBeenCalled();
      expect(invoiceManager.previewUpcoming).toHaveBeenCalledWith({
        priceId: mockPrice.id,
        currency: mockCart.currency,
        customer: undefined,
        taxAddress: mockCart.taxAddress,
      });
    });

    it('returns cart with upgrade eligibility status', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.UPGRADE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory({ currency: mockCart.currency });
      const mockInvoicePreviewForUpgrade = InvoicePreviewFactory();
      const mockFromOfferingId = faker.string.uuid();
      const mockFromPrice = StripePriceFactory({
        recurring: StripePriceRecurringFactory({ interval: 'month' }),
      });
      const mockPricingForCurrency = PricingForCurrencyFactory({
        price: mockFromPrice,
      });
      const mockSubscription = StripeSubscriptionFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcomingForUpgrade')
        .mockResolvedValue(mockInvoicePreviewForUpgrade);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.UPGRADE,
        fromOfferingConfigId: mockFromOfferingId,
        fromPrice: mockFromPrice,
      });
      jest
        .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(priceManager, 'retrievePricingForCurrency')
        .mockResolvedValue(mockPricingForCurrency);

      const result = await cartService.getCart(mockCart.id);
      expect(result).toEqual({
        ...mockCart,
        upcomingInvoicePreview: mockInvoicePreviewForUpgrade,
        offeringPrice: mockPricingForCurrency.unitAmountForCurrency,
        paymentInfo: {
          type: mockPaymentMethod.type,
          last4: mockPaymentMethod.card?.last4,
          brand: mockPaymentMethod.card?.brand,
          customerSessionClientSecret: mockCustomerSession.client_secret,
        },
        metricsOptedOut: false,
        fromOfferingConfigId: mockFromOfferingId,
        fromPrice: {
          currency: mockCart.currency,
          interval: 'monthly',
          unitAmount: mockFromPrice.unit_amount,
        },
        hasActiveSubscriptions: true,
        freeTrialOffer: null,
        freeTrialUserEligible: false,
        isUpgradeFromTrial: false,
      });

      expect(cartManager.fetchCartById).toHaveBeenCalledWith(mockCart.id);
      expect(
        productConfigurationManager.retrieveStripePrice
      ).toHaveBeenCalledWith(mockCart.offeringConfigId, mockCart.interval);
      expect(customerManager.retrieve).toHaveBeenCalledWith(
        mockCart.stripeCustomerId
      );
      expect(invoiceManager.previewUpcomingForUpgrade).toHaveBeenCalledWith({
        priceId: mockPrice.id,
        customer: mockCustomer,
        fromSubscriptionItem: mockSubscription.items.data[0],
      });
    });

    describe('processing cart without a saved subscription id', () => {
      const mockOtherSubscription = StripeSubscriptionFactory();
      const mockUpgradedSubscription = StripeSubscriptionFactory({
        items: StripeApiListFactory([
          StripeSubscriptionItemFactory({ price: mockPrice }),
        ]),
      });

      beforeEach(() => {
        jest
          .spyOn(subscriptionManager, 'listForCustomer')
          .mockResolvedValue([mockOtherSubscription, mockUpgradedSubscription]);
        jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
          subscriptionEligibilityResult: EligibilityStatus.SAME,
        });
      });

      it('previews the latest invoice of the subscription with the new price', async () => {
        const mockCart = ResultCartFactory({
          state: CartState.PROCESSING,
          stripeSubscriptionId: null,
          eligibilityStatus: CartEligibilityStatus.UPGRADE,
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

        const result = await cartService.getCart(mockCart.id);

        expect(invoiceManager.preview).toHaveBeenCalledWith(
          mockUpgradedSubscription.latest_invoice
        );
        expect(invoiceManager.previewUpcoming).not.toHaveBeenCalled();
        expect(result.latestInvoicePreview).toEqual(mockLatestInvoicePreview);
        expect(result.upcomingInvoicePreview).toEqual(mockLatestInvoicePreview);
      });

      it('previews the upgrade when no subscription has the new price yet', async () => {
        const mockCart = ResultCartFactory({
          state: CartState.PROCESSING,
          stripeSubscriptionId: null,
          eligibilityStatus: CartEligibilityStatus.UPGRADE,
        });
        const mockFromPrice = StripePriceFactory();
        const mockFromSubscription = StripeSubscriptionFactory({
          items: StripeApiListFactory([
            StripeSubscriptionItemFactory({ price: mockFromPrice }),
          ]),
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(subscriptionManager, 'listForCustomer')
          .mockResolvedValue([mockFromSubscription]);
        jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
          subscriptionEligibilityResult: EligibilityStatus.UPGRADE,
          fromOfferingConfigId: faker.string.uuid(),
          fromPrice: mockFromPrice,
        });
        jest
          .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
          .mockResolvedValue(mockFromSubscription);
        const mockInvoicePreviewForUpgrade = InvoicePreviewFactory();
        jest
          .spyOn(invoiceManager, 'previewUpcomingForUpgrade')
          .mockResolvedValue(mockInvoicePreviewForUpgrade);

        const result = await cartService.getCart(mockCart.id);

        expect(invoiceManager.preview).not.toHaveBeenCalled();
        expect(invoiceManager.previewUpcomingForUpgrade).toHaveBeenCalledWith({
          priceId: mockPrice.id,
          customer: mockCustomer,
          fromSubscriptionItem: mockFromSubscription.items.data[0],
        });
        expect(result.latestInvoicePreview).toBeUndefined();
        expect(result.upcomingInvoicePreview).toEqual(
          mockInvoicePreviewForUpgrade
        );
      });

      it('does not preview a latest invoice for a non-upgrade cart', async () => {
        const mockCart = ResultCartFactory({
          state: CartState.PROCESSING,
          stripeSubscriptionId: null,
          eligibilityStatus: CartEligibilityStatus.CREATE,
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

        const result = await cartService.getCart(mockCart.id);

        expect(invoiceManager.preview).not.toHaveBeenCalled();
        expect(result.latestInvoicePreview).toBeUndefined();
      });
    });

    it('returns cart with isUpgradeFromTrial true and uses previewUpcomingForUpgrade with trialEnd when subscription is trialing with payment method', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.UPGRADE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory({ currency: mockCart.currency });
      const mockInvoicePreviewForUpgrade = InvoicePreviewFactory();
      const mockFromOfferingId = faker.string.uuid();
      const mockFromPrice = StripePriceFactory({
        recurring: StripePriceRecurringFactory({ interval: 'month' }),
      });
      const mockPricingForCurrency = PricingForCurrencyFactory({
        price: mockFromPrice,
      });
      const mockTrialingSubscription = StripeSubscriptionFactory({
        status: 'trialing',
      });

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcomingForUpgrade')
        .mockResolvedValue(mockInvoicePreviewForUpgrade);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.UPGRADE,
        fromOfferingConfigId: mockFromOfferingId,
        fromPrice: mockFromPrice,
      });
      jest
        .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
        .mockResolvedValue(mockTrialingSubscription);
      jest
        .spyOn(priceManager, 'retrievePricingForCurrency')
        .mockResolvedValue(mockPricingForCurrency);

      const result = await cartService.getCart(mockCart.id);
      expect(invoiceManager.previewUpcomingForUpgrade).toHaveBeenCalledWith(
        expect.objectContaining({
          trialEnd: expect.any(Number),
        })
      );
      expect(result).toEqual(
        expect.objectContaining({
          isUpgradeFromTrial: true,
        })
      );
    });

    it('uses previewUpcoming for trialing upgrade with no payment method', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.UPGRADE,
      });
      const mockCustomerNoPaymentMethod = StripeResponseFactory(
        StripeCustomerFactory({
          invoice_settings: {
            custom_fields: null,
            default_payment_method: null,
            footer: null,
            rendering_options: null,
          },
        })
      );
      const mockPrice = StripePriceFactory({ currency: mockCart.currency });
      const mockInvoicePreview = InvoicePreviewFactory();
      const mockFromOfferingId = faker.string.uuid();
      const mockFromPrice = StripePriceFactory({
        recurring: StripePriceRecurringFactory({ interval: 'month' }),
      });
      const mockPricingForCurrency = PricingForCurrencyFactory({
        price: mockFromPrice,
      });
      const mockTrialingSubscription = StripeSubscriptionFactory({
        status: 'trialing',
      });

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest
        .spyOn(customerManager, 'retrieve')
        .mockResolvedValue(mockCustomerNoPaymentMethod);
      const previewUpcomingSpy = jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      const previewUpgradespy = jest
        .spyOn(invoiceManager, 'previewUpcomingForUpgrade')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.UPGRADE,
        fromOfferingConfigId: mockFromOfferingId,
        fromPrice: mockFromPrice,
      });
      jest
        .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
        .mockResolvedValue(mockTrialingSubscription);
      jest
        .spyOn(priceManager, 'retrievePricingForCurrency')
        .mockResolvedValue(mockPricingForCurrency);

      const result = await cartService.getCart(mockCart.id);
      expect(previewUpcomingSpy).toHaveBeenCalled();
      expect(previewUpgradespy).not.toHaveBeenCalled();
      expect(result).toEqual(
        expect.objectContaining({
          isUpgradeFromTrial: true,
        })
      );
    });

    it('throws error if offeringPrice could not be retrieved', async () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.UPGRADE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory({ currency: mockCart.currency });
      const mockInvoicePreviewForUpgrade = InvoicePreviewFactory();
      const mockFromOfferingId = faker.string.uuid();
      const mockFromPrice = StripePriceFactory({
        recurring: StripePriceRecurringFactory({ interval: 'month' }),
      });
      const mockSubscription = StripeSubscriptionFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcomingForUpgrade')
        .mockResolvedValue(mockInvoicePreviewForUpgrade);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.UPGRADE,
        fromOfferingConfigId: mockFromOfferingId,
        fromPrice: mockFromPrice,
      });
      jest
        .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
        .mockResolvedValue(mockSubscription);
      jest.spyOn(priceManager, 'retrievePricingForCurrency').mockResolvedValue({
        price: mockPrice,
        unitAmountForCurrency: null,
        currencyOptionForCurrency:
          mockPrice.currency_options[mockPrice.currency],
      });

      await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
        CartCouldNotRetrievePriceForCurrencyWhenAttemptingToGetCartCartError
      );
    });

    it("has metricsOptedOut set to true if the cart's account has opted out of metrics", async () => {
      const mockCart = ResultCartFactory({
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory();
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartService, 'metricsOptedOut').mockResolvedValue(true);
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      const result = await cartService.getCart(mockCart.id);
      expect(result.metricsOptedOut).toBeTruthy();
    });

    it("has metricsOptedOut set to false if the cart's account has not opted out of metrics", async () => {
      const mockCart = ResultCartFactory({
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory();
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartService, 'metricsOptedOut').mockResolvedValue(false);
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      const result = await cartService.getCart(mockCart.id);
      expect(result.metricsOptedOut).toBeFalsy();
    });

    it('has metricsOptedOut set to false if the cart has no associated account', async () => {
      const mockCart = ResultCartFactory({
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
      const mockPrice = StripePriceFactory();
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(productConfigurationManager, 'retrieveStripePrice')
        .mockResolvedValue(mockPrice);
      jest.spyOn(customerManager, 'retrieve').mockResolvedValue(mockCustomer);
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest.spyOn(accountManager, 'getAccounts').mockResolvedValue([]);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });

      const result = await cartService.getCart(mockCart.id);
      expect(accountManager.getAccounts).not.toHaveBeenCalled();
      expect(result.metricsOptedOut).toBeFalsy();
    });

    it('throws assertion error on missing taxAddress', async () => {
      const mockCart = ResultCartFactory({
        taxAddress: null,
      });
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
        /GetCartMissingTaxAddressError/
      );
    });

    describe('CartEligibilityStatus.UPGRADE', () => {
      const mockCart = ResultCartFactory({
        state: CartState.START,
        eligibilityStatus: CartEligibilityStatus.UPGRADE,
      });
      const mockEligibility =
        SubscriptionEligibilityUpgradeDowngradeResultFactory();
      beforeEach(() => {
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        jest
          .spyOn(eligibilityService, 'checkEligibility')
          .mockResolvedValue(mockEligibility);
      });

      it('throws assertion error on missing fromPrice in eligibility', async () => {
        const mockEligibility = SubscriptionEligibilityResultFactory();
        mockEligibility.subscriptionEligibilityResult =
          EligibilityStatus.UPGRADE;
        jest
          .spyOn(eligibilityService, 'checkEligibility')
          .mockResolvedValue(mockEligibility);
        await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
          /GetCartFromPriceMissingError/
        );
      });

      it('throws assertion error on missing customer', async () => {
        const mockCart = ResultCartFactory({
          state: CartState.START,
          eligibilityStatus: CartEligibilityStatus.UPGRADE,
          stripeCustomerId: undefined,
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
        await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
          /GetCartCustomerMissingError/
        );
      });

      it('throws assertion error on missing subscription', async () => {
        jest
          .spyOn(subscriptionManager, 'retrieveForCustomerAndPrice')
          .mockResolvedValue(undefined);
        await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
          /GetCartSubscriptionMissingError/
        );
      });

      describe('CartState.FAIL', () => {
        const mockCart = ResultCartFactory({
          state: CartState.FAIL,
          eligibilityStatus: CartEligibilityStatus.UPGRADE,
        });
        const mockEligibility =
          SubscriptionEligibilityUpgradeDowngradeResultFactory();

        beforeEach(() => {
          jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
          jest
            .spyOn(eligibilityService, 'checkEligibility')
            .mockResolvedValue(mockEligibility);
        });

        it('throws assertion error on missing fromPrice', async () => {
          const mockEligibility = SubscriptionEligibilityResultFactory();
          mockEligibility.subscriptionEligibilityResult =
            EligibilityStatus.UPGRADE;
          jest
            .spyOn(eligibilityService, 'checkEligibility')
            .mockResolvedValue(mockEligibility);
          await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
            /GetCartFailureFromPriceMissingError/
          );
        });

        it('throws assertion error on missing unitAmountForCurrency', async () => {
          const mockFromPrice = StripePriceFactory({
            recurring: StripePriceRecurringFactory({ interval: 'month' }),
          });
          const mockPricingForCurrency = PricingForCurrencyFactory({
            price: mockFromPrice,
            unitAmountForCurrency: null,
          });
          jest
            .spyOn(priceManager, 'retrievePricingForCurrency')
            .mockResolvedValueOnce(PricingForCurrencyFactory())
            .mockResolvedValue(mockPricingForCurrency);
          await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
            /GetCartUnitAmountForCurrencyMissingError/
          );
        });

        it('throws assertion error on missing recurring price', async () => {
          const mockFromPrice = StripePriceFactory({
            recurring: null,
          });
          const mockPricingForCurrency = PricingForCurrencyFactory({
            price: mockFromPrice,
          });
          jest
            .spyOn(priceManager, 'retrievePricingForCurrency')
            .mockResolvedValueOnce(PricingForCurrencyFactory())
            .mockResolvedValue(mockPricingForCurrency);
          await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
            /GetCartPriceForCurrencyRecurringMissingError/
          );
        });

        it('throws assertion error on missing unitAmountForCurrency', async () => {
          const mockFromPrice = StripePriceFactory({
            recurring: StripePriceRecurringFactory({
              interval: 'month',
              interval_count: 5,
            }),
          });
          const mockPricingForCurrency = PricingForCurrencyFactory({
            price: mockFromPrice,
          });
          jest
            .spyOn(priceManager, 'retrievePricingForCurrency')
            .mockResolvedValue(mockPricingForCurrency);
          await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
            /GetCartIntervalMissingError/
          );
        });
      });
    });

    describe('CartState.SUCCESS', () => {
      const mockCart = ResultCartFactory({
        state: CartState.SUCCESS,
      });

      beforeEach(() => {
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      });

      it('throws assertion error on missing latestInvoicePreview', async () => {
        const mockCart = ResultCartFactory({
          state: CartState.SUCCESS,
          stripeSubscriptionId: undefined,
        });
        jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);

        await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
          /GetCartLatestInvoicePreviewMissingError/
        );
      });

      it('throws assertion error on missing paymentInfo', async () => {
        jest
          .spyOn(paymentMethodManager, 'determineType')
          .mockResolvedValue(null);

        await expect(cartService.getCart(mockCart.id)).rejects.toThrow(
          /GetCartPaymentInfoMissingError/
        );
      });
    });

    it('includes freeTrialEligibility when cart has uid and eligibility is CREATE', async () => {
      const mockFreeTrial = FreeTrialFactory({ trialLengthDays: 7 });
      const mockCart = ResultCartFactory({
        uid: faker.string.uuid(),
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        isFreeTrial: true,
      });
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest
        .spyOn(checkoutService, 'getFreeTrialEligibility')
        .mockResolvedValue({ offer: mockFreeTrial, userEligible: true });

      const result = await cartService.getCart(mockCart.id);
      expect(result.freeTrialOffer).toEqual(mockFreeTrial);
      expect(result.freeTrialUserEligible).toBe(true);
      expect(checkoutService.getFreeTrialEligibility).toHaveBeenCalledWith({
        uid: mockCart.uid,
        offeringConfigId: mockCart.offeringConfigId,
        countryCode: mockCart.taxAddress?.countryCode,
        interval: mockCart.interval,
        eligibilityStatus: EligibilityStatus.CREATE,
      });
    });

    it('returns offer with userEligible false for signed-in cart when user is not eligible', async () => {
      const mockFreeTrial = FreeTrialFactory({ trialLengthDays: 7 });
      const mockCart = ResultCartFactory({
        uid: faker.string.uuid(),
        state: CartState.START,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
        isFreeTrial: false,
      });
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest
        .spyOn(checkoutService, 'getFreeTrialEligibility')
        .mockResolvedValue({ offer: mockFreeTrial, userEligible: false });

      const result = await cartService.getCart(mockCart.id);
      expect(result.freeTrialOffer).toEqual(mockFreeTrial);
      expect(result.freeTrialUserEligible).toBe(false);
    });

    it('uses getProductFreeTrialOffer for anonymous cart in START state', async () => {
      const mockFreeTrial = FreeTrialFactory({ trialLengthDays: 7 });
      const mockCart = ResultCartFactory({
        uid: undefined,
        state: CartState.START,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest
        .spyOn(checkoutService, 'getProductFreeTrialOffer')
        .mockResolvedValue(mockFreeTrial);

      const result = await cartService.getCart(mockCart.id);
      expect(result.freeTrialOffer).toEqual(mockFreeTrial);
      expect(result.freeTrialUserEligible).toBe(false);
      expect(checkoutService.getProductFreeTrialOffer).toHaveBeenCalledWith({
        offeringConfigId: mockCart.offeringConfigId,
        countryCode: mockCart.taxAddress?.countryCode,
        interval: mockCart.interval,
      });
      expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
    });

    it('returns null offer for anonymous cart when product has no trial', async () => {
      const mockCart = ResultCartFactory({
        uid: undefined,
        state: CartState.START,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);
      jest
        .spyOn(checkoutService, 'getProductFreeTrialOffer')
        .mockResolvedValue(null);

      const result = await cartService.getCart(mockCart.id);
      expect(result.freeTrialOffer).toBeNull();
      expect(result.freeTrialUserEligible).toBe(false);
      expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
    });

    it('does not call getFreeTrialEligibility when cart is not START', async () => {
      const mockCart = ResultCartFactory({
        uid: faker.string.uuid(),
        state: CartState.SUCCESS,
        stripeSubscriptionId: mockSubscription.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockUpcoming = InvoicePreviewFactory();
      const mockLatest = InvoicePreviewFactory();
      const mockPM = StripeResponseFactory(StripePaymentMethodFactory({}));

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockUpcoming);
      jest.spyOn(invoiceManager, 'preview').mockResolvedValue(mockLatest);
      jest.spyOn(paymentMethodManager, 'retrieve').mockResolvedValue(mockPM);

      const result = await cartService.getCart(mockCart.id);
      expect(result.freeTrialOffer).toBeNull();
      expect(result.freeTrialUserEligible).toBe(false);
      expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
      expect(checkoutService.getProductFreeTrialOffer).not.toHaveBeenCalled();
    });

    it('does not fetch trial config when cart is PROCESSING', async () => {
      const mockCart = ResultCartFactory({
        uid: faker.string.uuid(),
        state: CartState.PROCESSING,
        stripeSubscriptionId: null,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      const mockInvoicePreview = InvoicePreviewFactory();

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(invoiceManager, 'previewUpcoming')
        .mockResolvedValue(mockInvoicePreview);

      const result = await cartService.getCart(mockCart.id);
      expect(result.freeTrialOffer).toBeNull();
      expect(result.freeTrialUserEligible).toBe(false);
      expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
      expect(checkoutService.getProductFreeTrialOffer).not.toHaveBeenCalled();
    });

    it('populates trialStartDate and trialEndDate from subscription when trial_end exists', async () => {
      const mockTrialSubscription = StripeSubscriptionFactory({
        id: mockSubscription.id,
        trial_start: 1000000,
        trial_end: 1000000 + 86400 * 7,
      });
      const mockCart = ResultCartFactory({
        uid: faker.string.uuid(),
        state: CartState.SUCCESS,
        stripeSubscriptionId: mockTrialSubscription.id,
        eligibilityStatus: CartEligibilityStatus.CREATE,
      });
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest.spyOn(eligibilityService, 'checkEligibility').mockResolvedValue({
        subscriptionEligibilityResult: EligibilityStatus.CREATE,
      });
      jest
        .spyOn(subscriptionManager, 'listForCustomer')
        .mockResolvedValue([mockTrialSubscription]);

      const result = await cartService.getCart(mockCart.id);
      expect(result.trialStartDate).toBe(mockTrialSubscription.trial_start);
      expect(result.trialEndDate).toBe(mockTrialSubscription.trial_end);
      expect(result.freeTrialOffer).toBeNull();
      expect(result.freeTrialUserEligible).toBe(false);
      expect(checkoutService.getFreeTrialEligibility).not.toHaveBeenCalled();
    });
  });

  describe('metricsOptedOut', () => {
    it('returns true if account has opted out of metrics', async () => {
      const mockUid = faker.string.hexadecimal({
        length: 32,
        prefix: '',
        casing: 'lower',
      });
      const mockAccount = AccountFactory({
        uid: Buffer.from(mockUid, 'hex'),
        metricsOptOutAt: faker.date.recent().valueOf(),
      });

      jest
        .spyOn(accountManager, 'getAccounts')
        .mockResolvedValue([mockAccount]);

      const result = await cartService.metricsOptedOut(mockUid);
      expect(accountManager.getAccounts).toHaveBeenCalledWith([mockUid]);
      expect(result).toBeTruthy();
    });
    it('returns false if account has not opted out of metrics', async () => {
      const mockUid = faker.string.hexadecimal({
        length: 32,
        prefix: '',
        casing: 'lower',
      });
      const mockAccount = AccountFactory({
        uid: Buffer.from(mockUid, 'hex'),
      });

      jest
        .spyOn(accountManager, 'getAccounts')
        .mockResolvedValue([mockAccount]);

      const result = await cartService.metricsOptedOut(mockUid);
      expect(accountManager.getAccounts).toHaveBeenCalledWith([mockUid]);
      expect(result).toBeFalsy();
    });
  });

  describe('getNeedsInput', () => {
    it('returns StripeHandleNextActionResponse for requires_action payment intents', async () => {
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory()
      );
      const mockCart = ResultCartFactory({
        state: CartState.NEEDS_INPUT,
        stripeSubscriptionId: mockSubscription.id,
      });
      const mockPaymentIntent = StripeResponseFactory(
        StripePaymentIntentFactory({ status: 'requires_action' })
      );

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);

      const result = await cartService.getNeedsInput(mockCart.id);
      expect(result).toEqual({
        inputType: NeedsInputType.StripeHandleNextAction,
        data: { clientSecret: mockPaymentIntent.client_secret },
      });
    });
    it('returns StripeHandleNextActionResponse for requires_action setup intents', async () => {
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory()
      );
      const mockSetupIntent = StripeResponseFactory(
        StripeSetupIntentFactory({ status: 'requires_action' })
      );
      const mockCart = ResultCartFactory({
        state: CartState.NEEDS_INPUT,
        stripeSubscriptionId: mockSubscription.id,
        stripeIntentId: mockSetupIntent.id,
      });

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(setupIntentManager, 'retrieve')
        .mockResolvedValue(mockSetupIntent);

      const result = await cartService.getNeedsInput(mockCart.id);
      expect(result).toEqual({
        inputType: NeedsInputType.StripeHandleNextAction,
        data: { clientSecret: mockSetupIntent.client_secret },
      });
    });
    it('returns NoInputNeededResponse for non requires_action payment intents', async () => {
      const mockSubscription = StripeResponseFactory(
        StripeSubscriptionFactory()
      );
      const mockCart = ResultCartFactory({
        state: CartState.NEEDS_INPUT,
        stripeSubscriptionId: mockSubscription.id,
      });
      const mockPaymentIntent = StripeResponseFactory(
        StripePaymentIntentFactory({ status: 'processing' })
      );

      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);
      jest.spyOn(cartManager, 'setProcessingCart').mockResolvedValue();

      const result = await cartService.getNeedsInput(mockCart.id);
      expect(result).toEqual({
        inputType: NeedsInputType.NotRequired,
      });
    });
  });

  describe('submitNeedsInput', () => {
    const mockCart = ResultCartFactory({
      state: CartState.NEEDS_INPUT,
      uid: faker.string.hexadecimal({
        length: 32,
        prefix: '',
        casing: 'lower',
      }),
    });
    const mockRequestArgs = CommonMetricsFactory();
    const mockPaymentMethod = StripeResponseFactory(
      StripePaymentMethodFactory()
    );
    const mockPaymentIntent = StripeResponseFactory(
      StripePaymentIntentFactory({
        status: 'succeeded',
        payment_method: mockPaymentMethod.id,
      })
    );
    const mockSetupIntent = StripeResponseFactory(
      StripeSetupIntentFactory({
        status: 'succeeded',
        payment_method: mockPaymentMethod.id,
      })
    );
    const mockCustomer = StripeResponseFactory(StripeCustomerFactory());
    const mockSubscription = StripeResponseFactory(StripeSubscriptionFactory());

    beforeEach(() => {
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(mockCart);
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(mockPaymentIntent);
      jest
        .spyOn(setupIntentManager, 'retrieve')
        .mockResolvedValue(mockSetupIntent);
      jest.spyOn(customerManager, 'update').mockResolvedValue(mockCustomer);
      jest
        .spyOn(subscriptionManager, 'retrieve')
        .mockResolvedValue(mockSubscription);
      jest
        .spyOn(paymentMethodManager, 'retrieve')
        .mockResolvedValue(mockPaymentMethod);
      jest.spyOn(checkoutService, 'postPaySteps').mockResolvedValue();
      jest.spyOn(cartService, 'finalizeCartWithError').mockResolvedValue();
      jest.spyOn(cartManager, 'finishErrorCart').mockResolvedValue();
    });

    it('changes the cart state and calls postPaySteps', async () => {
      await cartService.submitNeedsInput(mockCart.id, mockRequestArgs);

      expect(paymentIntentManager.retrieve).toHaveBeenCalledWith(
        mockCart.stripeIntentId
      );
      expect(customerManager.update).toHaveBeenCalledWith(
        mockCart.stripeCustomerId,
        {
          invoice_settings: {
            default_payment_method: mockPaymentMethod.id,
          },
        }
      );
      expect(checkoutService.postPaySteps).toHaveBeenCalledWith({
        cart: mockCart,
        version: mockCart.version,
        subscription: mockSubscription,
        uid: mockCart.uid,
        paymentProvider: 'stripe',
        paymentForm: SubPlatPaymentMethodType.Card,
        isCancelInterstitialOffer: false,
        requestArgs: mockRequestArgs,
      });
      expect(cartManager.finishErrorCart).not.toHaveBeenCalled();
    });

    it('changes the cart state and calls postPaySteps with setup intent', async () => {
      const mockCartWithSetupIntent = {
        ...mockCart,
        stripeIntentId: mockSetupIntent.id,
      };
      jest
        .spyOn(cartManager, 'fetchCartById')
        .mockResolvedValue(mockCartWithSetupIntent);

      await cartService.submitNeedsInput(mockCart.id, mockRequestArgs);

      expect(setupIntentManager.retrieve).toHaveBeenCalledWith(
        mockCartWithSetupIntent.stripeIntentId
      );
      expect(customerManager.update).toHaveBeenCalledWith(
        mockCartWithSetupIntent.stripeCustomerId,
        {
          invoice_settings: {
            default_payment_method: mockPaymentMethod.id,
          },
        }
      );
      expect(checkoutService.postPaySteps).toHaveBeenCalledWith({
        cart: mockCartWithSetupIntent,
        version: mockCartWithSetupIntent.version,
        subscription: mockSubscription,
        uid: mockCartWithSetupIntent.uid,
        paymentProvider: 'stripe',
        paymentForm: SubPlatPaymentMethodType.Card,
        isCancelInterstitialOffer: false,
        requestArgs: mockRequestArgs,
      });
      expect(cartManager.finishErrorCart).not.toHaveBeenCalled();
    });

    it('throws assertion error for missing stripeCustomerId', async () => {
      const localMockCart = {
        ...mockCart,
        stripeCustomerId: null,
      };
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(localMockCart);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(/SubmitNeedsInputCustomerIdMissingError/);
    });
    it('throws assertion error for missing stripeSubscriptionId', async () => {
      const localMockCart = {
        ...mockCart,
        stripeSubscriptionId: null,
      };
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(localMockCart);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(/SubmitNeedsInputSubscriptionIdMissingError/);
    });
    it('throws assertion error for missing uid', async () => {
      const localMockCart = {
        ...mockCart,
        uid: undefined,
      };
      jest.spyOn(cartManager, 'fetchCartById').mockResolvedValue(localMockCart);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(/SubmitNeedsInputUidMissingError/);
    });

    it('throws IntentGetInTouchError when payment intent status is requires_payment_method with card_declined', async () => {
      const declinedIntent = StripeResponseFactory(
        StripePaymentIntentFactory({
          status: 'requires_payment_method',
          payment_method: mockPaymentMethod.id,
          last_payment_error: {
            type: 'card_error',
            code: 'card_declined',
            decline_code: 'generic_decline',
          } as Stripe.PaymentIntent.LastPaymentError,
        })
      );
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(declinedIntent);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(IntentGetInTouchError);

      expect(checkoutService.postPaySteps).not.toHaveBeenCalled();
    });

    it('throws IntentInsufficientFundsError when payment intent has insufficient_funds decline code', async () => {
      const insufficientFundsIntent = StripeResponseFactory(
        StripePaymentIntentFactory({
          status: 'requires_payment_method',
          payment_method: mockPaymentMethod.id,
          last_payment_error: {
            type: 'card_error',
            code: 'card_declined',
            decline_code: 'insufficient_funds',
          } as Stripe.PaymentIntent.LastPaymentError,
        })
      );
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(insufficientFundsIntent);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(IntentInsufficientFundsError);
    });

    it('throws IntentCardExpiredError when payment intent has expired_card error code', async () => {
      const expiredCardIntent = StripeResponseFactory(
        StripePaymentIntentFactory({
          status: 'requires_payment_method',
          payment_method: mockPaymentMethod.id,
          last_payment_error: {
            type: 'card_error',
            code: 'expired_card',
          } as Stripe.PaymentIntent.LastPaymentError,
        })
      );
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(expiredCardIntent);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(IntentCardExpiredError);
    });

    it('throws SubmitNeedsInputFailedError for unexpected intent status', async () => {
      const processingIntent = StripeResponseFactory(
        StripePaymentIntentFactory({
          status: 'processing',
          payment_method: mockPaymentMethod.id,
        })
      );
      jest
        .spyOn(paymentIntentManager, 'retrieve')
        .mockResolvedValue(processingIntent);

      await expect(
        cartService.submitNeedsInput(mockCart.id, mockRequestArgs)
      ).rejects.toThrow(SubmitNeedsInputFailedError);
    });
  });
});
