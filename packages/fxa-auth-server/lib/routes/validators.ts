/* eslint-disable no-useless-escape,no-control-regex */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { URL } from 'url';
import punycode = require('punycode.js');
import isA = require('joi');
import { isEmailStrict } from '@fxa/shared/email';
import { VALID_SCOPE_VALUE } from '@fxa/accounts/oauth';
import { email as dtoEmail } from '@fxa/accounts/dto';
import { MozillaSubscriptionTypes } from '@fxa/accounts/subscriptions-legacy/subscriptions/types';
import { minimalConfigSchema } from '@fxa/accounts/subscriptions-legacy/subscriptions/configuration/base';
import { productConfigJoiKeys } from '@fxa/accounts/subscriptions-legacy/subscriptions/configuration/product';
import { planConfigJoiKeys } from '@fxa/accounts/subscriptions-legacy/subscriptions/configuration/plan';
import {
  appStoreSubscriptionSchema,
  playStoreSubscriptionSchema,
} from '@fxa/accounts/subscriptions-legacy/dto/auth/payments/iap-subscription';
import { latestInvoiceItemsSchema } from '@fxa/accounts/subscriptions-legacy/dto/auth/payments/invoice';
import DESCRIPTIONS from '../../docs/swagger/shared/descriptions';
import { subscriptionProductMetadataBaseValidator } from '@fxa/accounts/subscriptions-legacy/subscriptions/validation';
import { VX_REGEX as CLIENT_SALT_STRING } from '../../lib/routes/utils/client-key-stretch';
// Import ReasonForDeletion from its source package rather than the local
// ./cloud-tasks route module, which re-exports it: ./cloud-tasks imports this
// validators module, so requiring it here created a circular dependency that
// left ReasonForDeletion undefined depending on module load order.
import { ReasonForDeletion } from '@fxa/shared/cloud-tasks';

// Match any non-empty hex-encoded string.
export const HEX_STRING = /^(?:[a-fA-F0-9]{2})+$/;

export const BASE_36 = /^[a-zA-Z0-9]*$/;
export const BASE_10 = /^[0-9]*$/;

// RFC 4648, section 5
export const URL_SAFE_BASE_64 = /^[A-Za-z0-9_-]+$/;

// RFC 7636, section 4.1
export const PKCE_CODE_VERIFIER = /^[A-Za-z0-9-\._~]{43,128}$/;

// Crude phone number validation. The handler code does it more thoroughly.
export const E164_NUMBER = /^\+[1-9]\d{1,14}$/;

export const DIGITS = /^[0-9]+$/;

export const IP_ADDRESS = isA.string().ip();

// Match display-safe unicode characters.
// We're pretty liberal with what's allowed in a unicode string,
// but we exclude the following classes of characters:
//
//   \u0000-\u001F  - C0 (ascii) control characters
//   \u007F         - ascii DEL character
//   \u0080-\u009F  - C1 (ansi escape) control characters
//   \u2028-\u2029  - unicode line/paragraph separator
//   \uD800-\uDFFF  - non-BMP surrogate pairs
//   \uE000-\uF8FF  - BMP private use area
//   \uFFF9-\uFFFC  - unicode specials prior to the replacement character
//   \uFFFE-\uFFFF  - unicode this-is-not-a-character specials
//
// Note that the unicode replacement character \uFFFD is explicitly allowed,
// and clients may use it to replace other disallowed characters.
//
// We might tweak this list in future.

export const DISPLAY_SAFE_UNICODE =
  /^(?:[^\u0000-\u001F\u007F\u0080-\u009F\u2028-\u2029\uD800-\uDFFF\uE000-\uF8FF\uFFF9-\uFFFC\uFFFE-\uFFFF])*$/;

// Bearer auth header regex
export const BEARER_AUTH_REGEX = /^Bearer\s+([a-z0-9+\/]+)$/i;

// Joi validator to match any valid email address.
// This is different to Joi's builtin email validator, and
// requires a custom validation function.

export const email = function () {
  const email = isA
    .string()
    .max(255)
    .regex(DISPLAY_SAFE_UNICODE)
    .custom((value) => {
      // Do custom validation
      const isValid = isValidEmailAddress(value);

      if (!isValid) {
        throw new Error('Not a valid email address');
      }
      return value;
    });

  return email;
};

// For a new account or address only: some existing accounts fail this check.
export const strictEmail = function () {
  return email().custom((value) => {
    if (!isEmailStrict(value)) {
      throw new Error('Not a valid email address');
    }
    return value;
  });
};

export const service = isA
  .string()
  .max(16)
  .regex(/^[a-zA-Z0-9\-]*$/);
export const hexString = isA.string().regex(HEX_STRING);
export const uid = hexString.length(32);
export const clientId = hexString.length(16);
export const clientSecret = hexString;
export const reasonForAccountDeletion = isA
  .string()
  .valid(...Object.values(ReasonForDeletion));
export const refreshToken = hexString.length(64);
export const sessionToken = hexString.length(64);
export const sessionTokenId = hexString.length(64);
export const authorizationCode = hexString.length(64);
// Note that the empty string is a valid scope value (meaning "no permissions").
export const scope = isA
  .string()
  .max(256)
  .regex(/^[a-zA-Z0-9 _\/.:-]*$/)
  .allow('');
// For responses only: stored scopes already passed ScopeSet when loaded, and
// this checks characters alone, so it must not validate request input.
export const storedScope = isA
  .string()
  .max(256)
  .regex(VALID_SCOPE_VALUE)
  .allow('');
export const assertion = isA
  .string()
  .min(50)
  .max(10240)
  .regex(/^[a-zA-Z0-9_\-\.~=]+$/);
export const pkceCodeChallengeMethod = isA.string().valid('S256');
export const pkceCodeChallenge = isA
  .string()
  .length(43)
  .regex(URL_SAFE_BASE_64);
export const pkceCodeVerifier = isA
  .string()
  .min(43)
  .max(128)
  .regex(PKCE_CODE_VERIFIER);
export const jwe = isA
  .string()
  .max(1024)
  // JWE token format: 'protectedheader.encryptedkey.iv.cyphertext.authenticationtag'
  .regex(
    /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/
  );

// lib/oauth/validators.ts has a separate jwt validator; keep the bounds in sync.
export const jwt = isA
  .string()
  .max(2048)
  // JWT format: 'header.payload.signature'
  .regex(/^([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)$/);

export const idToken = jwt;

export const accessToken = isA.alternatives().try(hexString.length(64), jwt);

// Function to validate an email address.
//
// Uses regexes based on the ones in fxa-email-service, tweaked slightly
// because Node's support for unicode regexes is hidden behind a harmony
// flag. As soon as we have default support for unicode regexes, we should
// be able to just use the regex from there directly (and ditch the punycode
// transformation).
//
// https://github.com/mozilla/fxa-email-service/blob/6fc6c31043598b246102cd1fdd27fc325f4514fb/src/validate/mod.rs#L28-L30

const EMAIL_USER = /^[A-Z0-9.!#$%&'*+\/=?^_`{|}~-]{1,64}$/i;
const EMAIL_DOMAIN =
  /^[A-Z0-9](?:[A-Z0-9-]{0,253}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,253}[A-Z0-9])?)+$/i;

export function isValidEmailAddress(value) {
  if (!value) {
    return false;
  }

  const parts = value.split('@');
  if (parts.length !== 2 || parts[1].length > 255) {
    return false;
  }

  // Reject non-ASCII characters in the local part.
  // AWS SES does not support SMTPUTF8 (RFC 6531), so we cannot
  // deliver email to addresses with non-ASCII local parts.
  // See: https://docs.aws.amazon.com/ses/latest/APIReference/API_Destination.html
  // Note: punycode.toASCII() is intentionally NOT used here because
  // it would encode non-ASCII chars (e.g. 'andrée' → 'xn--andre-9ua'),
  // masking the problem.
  if (!EMAIL_USER.test(parts[0])) {
    return false;
  }

  if (!EMAIL_DOMAIN.test(punycode.toASCII(parts[1]))) {
    return false;
  }

  return true;
}

// Same as email(); the DTO lib cannot punycode the domain.
export const zodEmail = dtoEmail.refine(isValidEmailAddress);

export const redirectTo = function redirectTo(base?) {
  const validator = isA
    .string()
    .max(2048)
    .custom((value) => {
      if (!isValidRedirectTo(value, base)) {
        throw new Error('Not a valid URL');
      }
      return value;
    });
  return validator;
};

export function isValidRedirectTo(value, base?) {
  const hostnameRegex = base
    ? new RegExp(`(?:\\.|^)${base.replaceAll('.', '\\.')}$`)
    : '';
  return !!isValidUrl(value, hostnameRegex);
}

export const url = function url(options?) {
  const validator = isA
    .string()
    .uri(options)
    .custom((value) => {
      const isValid = isValidUrl(value);
      if (!isValid) {
        throw new Error('Not a valid URL');
      }
      return value;
    });
  return validator;
};

// resourceUrls must *not* contain a hash fragment.
// See https://tools.ietf.org/html/draft-ietf-oauth-resource-indicators-02#section-2
export const resourceUrl = url().regex(/#/, { invert: true });

function isValidUrl(url, hostnameRegex?) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch (err) {
    return false;
  }
  if (hostnameRegex && !hostnameRegex.test(parsed.hostname)) {
    return false;
  }
  if (!/^https?:$/.test(parsed.protocol)) {
    return false;
  }
  // Reject anything that won't round-trip unambiguously
  // through a parse.  This puts the onus on the requestor
  // to e.g. escape special characters, normalize ports, etc.
  // The only trick here is that `new URL()` will add a trailing
  // slash if there's no path component, which is why we also
  // compare to `origin` below.
  if (parsed.href !== url && parsed.origin !== url) {
    return false;
  }
  return parsed.href;
}

export const verificationMethod = isA.string().valid(
  'email', // Verification by email link
  'email-otp', // Verification by email otp code using account long code (`emailCode`) as secret
  'email-2fa', // Verification by email code using randomly generated code (used in login flow)
  'email-captcha', // Verification by email code using randomly generated code (used in unblock flow)
  'totp-2fa' // Verification by TOTP authenticator device code, secret is randomly generated
);

export const authPW = isA.string().length(64).regex(HEX_STRING).required();
export const wrapKb = isA.string().length(64).regex(HEX_STRING);
export const authPWVersion2 = isA.string().length(64).regex(HEX_STRING);
export const clientSalt = isA.string().regex(CLIENT_SALT_STRING);

export const recoveryKeyId = isA.string().regex(HEX_STRING).max(32);

export const recoveryCode = function (len, base) {
  const regex = base || BASE_36;
  return isA.string().regex(regex).min(8).max(len);
};

export const subscriptionsSubscriptionId = isA.string().max(255);
export const subscriptionsPlanId = isA.string().max(255);
export const subscriptionsProductId = isA.string().max(255);
export const subscriptionsProductName = isA.string().max(255);

export const subscriptionsSubscriptionValidator = isA.object({
  _subscription_type: MozillaSubscriptionTypes.WEB,
  created: isA.number().required().description(DESCRIPTIONS.createdAt),
  current_period_end: isA
    .number()
    .required()
    .description(DESCRIPTIONS.currentPeriodEnd),
  current_period_start: isA
    .number()
    .required()
    .description(DESCRIPTIONS.currentPeriodStart),
  cancel_at_period_end: isA
    .boolean()
    .required()
    .description(DESCRIPTIONS.cancelAtPeriodEnd),
  end_at: isA.alternatives(isA.number(), isA.any().allow(null)),
  failure_code: isA.string().optional().description(DESCRIPTIONS.failureCode),
  failure_message: isA
    .string()
    .optional()
    .description(DESCRIPTIONS.failureMessage),
  latest_invoice: isA
    .string()
    .required()
    .description(DESCRIPTIONS.latestInvoice),
  latest_invoice_items: latestInvoiceItemsSchema.required(),
  plan_id: subscriptionsPlanId.required().description(DESCRIPTIONS.planId),
  product_id: subscriptionsProductId
    .required()
    .description(DESCRIPTIONS.productId),
  product_name: isA.string().required().description(DESCRIPTIONS.productName),
  priceInfo: isA.object({
    amount: isA.number().required().allow(null),
    currency: isA.string().required().allow(null),
    interval: isA.string().required(),
    interval_count: isA.number().required(),
  }),
  status: isA.string().required().description(DESCRIPTIONS.status),
  subscription_id: subscriptionsSubscriptionId
    .required()
    .description(DESCRIPTIONS.subscriptionId),
  promotion_amount_off: isA
    .number()
    .integer()
    .min(0)
    .optional()
    .allow(null)
    .description(DESCRIPTIONS.promotionAmountOff),
  promotion_code: isA
    .string()
    .optional()
    .allow(null)
    .description(DESCRIPTIONS.promotionCode),
  promotion_duration: isA
    .string()
    .optional()
    .allow(null)
    .description(DESCRIPTIONS.promotionDuration),
  promotion_end: isA
    .number()
    .optional()
    .allow(null)
    .description(DESCRIPTIONS.promotionEnd),
  promotion_name: isA
    .string()
    .optional()
    .allow(null)
    .description(DESCRIPTIONS.promotionName),
  promotion_percent_off: isA
    .number()
    .min(0)
    .max(100)
    .optional()
    .allow(null)
    .description(DESCRIPTIONS.promotionPercentOff),
});

// This is support-panel's perspective on a subscription
export const subscriptionsWebSubscriptionSupportValidator = isA
  .object({
    created: isA.number().required().description(DESCRIPTIONS.createdAt),
    current_period_end: isA
      .number()
      .required()
      .description(DESCRIPTIONS.currentPeriodEnd),
    current_period_start: isA
      .number()
      .required()
      .description(DESCRIPTIONS.currentPeriodStart),
    plan_changed: isA.alternatives(isA.number(), isA.any().allow(null)),
    previous_product: isA
      .alternatives(isA.string(), isA.any().allow(null))
      .description(DESCRIPTIONS.previousProduct),
    product_name: isA.string().required().description(DESCRIPTIONS.productName),
    status: isA.string().required().description(DESCRIPTIONS.status),
    subscription_id: subscriptionsSubscriptionId
      .required()
      .description(DESCRIPTIONS.subscriptionId),
  })
  .unknown(true);

export const subscriptionsPlaySubscriptionSupportValidator = isA
  .object({
    _subscription_type: MozillaSubscriptionTypes.IAP_GOOGLE,
    auto_renewing: isA.bool().required(),
    cancel_reason: isA.number().optional(),
    expiry_time_millis: isA.number().required(),
    package_name: isA.string().optional(),
    price_id: isA.string().optional(),
    product_id: isA.string().optional(),
    product_name: isA.string().required(),
    sku: isA.string().optional(),
  })
  .unknown(true);

export const subscriptionsAppStoreSubscriptionSupportValidator = isA
  .object({
    _subscription_type: MozillaSubscriptionTypes.IAP_APPLE,
    app_store_product_id: isA.string().required(),
    auto_renewing: isA.bool().required(),
    bundle_id: isA.string().required(),
    expiry_time_millis: isA.number().optional(),
    is_in_billing_retry_period: isA.boolean().optional(),
    price_id: isA.string().optional(),
    product_id: isA.string().optional(),
    product_name: isA.string().required(),
  })
  .unknown(true);

export const subscriptionsSubscriptionSupportValidator = isA.object({
  [MozillaSubscriptionTypes.WEB]: isA
    .array()
    .items(subscriptionsWebSubscriptionSupportValidator),
  [MozillaSubscriptionTypes.IAP_GOOGLE]: isA
    .array()
    .items(subscriptionsPlaySubscriptionSupportValidator),
  [MozillaSubscriptionTypes.IAP_APPLE]: isA
    .array()
    .items(subscriptionsAppStoreSubscriptionSupportValidator),
});

// https://mana.mozilla.org/wiki/pages/viewpage.action?spaceKey=COPS&title=SP+Tiered+Product+Support#SPTieredProductSupport-MetadataAgreements
// Trying to be a bit flexible in validation here:
// - subhub may not yet be including product / plan metadata in responses
// - metadata can contain arbitrary keys that we don't expect (e.g. used by other systems)
// - but we can make a good effort at validating what we expect to see when we see it
export const subscriptionPlanMetadataValidator = isA.object().unknown(true);

export const subscriptionsPlanWithMetaDataValidator = isA.object({
  plan_id: subscriptionsPlanId.required().description(DESCRIPTIONS.planId),
  plan_metadata: subscriptionPlanMetadataValidator
    .optional()
    .description(DESCRIPTIONS.planMetadata),
  product_id: subscriptionsProductId
    .required()
    .description(DESCRIPTIONS.productId),
  product_name: isA.string().required().description(DESCRIPTIONS.productName),
  plan_name: isA
    .string()
    .allow('')
    .optional()
    .description(DESCRIPTIONS.planName),
  product_metadata: subscriptionProductMetadataBaseValidator
    .optional()
    .description(DESCRIPTIONS.productMetadata),
  interval: isA.string().required().description(DESCRIPTIONS.interval),
  interval_count: isA
    .number()
    .required()
    .description(DESCRIPTIONS.intervalCount),
  amount: isA.number().required().description(DESCRIPTIONS.amount),
  currency: isA.string().required().description(DESCRIPTIONS.currency),
  active: isA.boolean().required().description(DESCRIPTIONS.activePrice),
  configuration: minimalConfigSchema
    .keys(productConfigJoiKeys)
    .keys(planConfigJoiKeys)
    .optional()
    .allow(null),
});

export const subscriptionsPlanWithProductConfigValidator = isA.object({
  plan_id: subscriptionsPlanId.required().description(DESCRIPTIONS.planId),
  plan_metadata: isA.object().optional().description(DESCRIPTIONS.planMetadata),
  product_id: subscriptionsProductId
    .required()
    .description(DESCRIPTIONS.productId),
  product_name: isA.string().required().description(DESCRIPTIONS.productName),
  plan_name: isA
    .string()
    .allow('')
    .optional()
    .description(DESCRIPTIONS.planName),
  product_metadata: isA
    .object()
    .optional()
    .description(DESCRIPTIONS.productMetadata),
  interval: isA.string().required().description(DESCRIPTIONS.interval),
  interval_count: isA
    .number()
    .required()
    .description(DESCRIPTIONS.intervalCount),
  amount: isA.number().required().description(DESCRIPTIONS.amount),
  currency: isA.string().required().description(DESCRIPTIONS.currency),
  active: isA.boolean().required().description(DESCRIPTIONS.activePrice),
  configuration: minimalConfigSchema
    .keys(productConfigJoiKeys)
    .keys(planConfigJoiKeys)
    .required(),
});

export const subscriptionsGooglePlaySubscriptionValidator =
  playStoreSubscriptionSchema;

export const subscriptionsAppStoreSubscriptionValidator =
  appStoreSubscriptionSchema;

export const ppidSeed = isA.number().integer().min(0).max(1024);

export const scopes = isA.array().items(scope).default([]).optional();

export const newsletters = isA
  .array()
  .items(
    isA
      .string()
      .valid(
        'firefox-accounts-journey',
        'knowledge-is-power',
        'mozilla-foundation',
        'take-action-for-the-internet',
        'test-pilot',
        'mozilla-and-you',
        'security-privacy-news',
        'mozilla-accounts',
        'hubs',
        'mdnplus'
      )
  )
  .default([])
  .optional();

export const thirdPartyProvider = isA
  .string()
  .max(256)
  .allow('google', 'apple')
  .required();

export const thirdPartyIdToken = jwt.optional();
export const thirdPartyOAuthCode = isA.string().optional();

export const entrypoint = isA
  .string()
  .regex(/^[a-zA-Z0-9_.-]+$/) // Only allow letters, digits, underscores, dots, and dashes
  .max(256)
  .required();

export const locale = isA
  .string()
  .regex(/^[a-z]{2}(-[A-Z]{2})?$/) // ISO 639-1 language codes (e.g., 'en', 'es', 'en-US', 'es-MX')
  .max(10)
  .optional();
