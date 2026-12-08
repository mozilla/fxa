/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { clientIdHex } from './primitives';

// Each shape matches the fields that the @fxa/shared/cms query selects.
// Strapi sends null for a field that is not set.
const text = z.string().nullish();
const flag = z.boolean().nullish();
const fontSize = z.enum(['default', 'medium', 'large']);

const image = z.strictObject({ url: z.string(), altText: z.string() });

const page = {
  headline: text,
  description: text,
  primaryButtonText: text,
  pageTitle: text,
  splitLayout: flag,
};
const logo = { logoUrl: text, logoAltText: text };
const pageSchema = z.strictObject(page).nullish();
const pageWithLogoSchema = z.strictObject({ ...page, ...logo }).nullish();
const pageWithImageSchema = z
  .strictObject({ ...page, primaryImage: image.nullish() })
  .nullish();
const emailSchema = z
  .strictObject({ subject: text, headline: text, description: text })
  .nullish();

const sharedSchema = z.strictObject({
  buttonColor: text,
  ...logo,
  emailFromName: text,
  emailLogoUrl: text,
  emailLogoAltText: text,
  emailLogoWidth: text,
  pageTitle: text,
  headerLogoUrl: text,
  headerLogoAltText: text,
  featureFlags: z
    .strictObject({
      syncConfirmedPageHideCTA: flag,
      syncHidePromoAfterLogin: flag,
    })
    .nullish(),
  backgrounds: z
    .strictObject({
      defaultLayout: text,
      header: text,
      splitLayout: text,
      splitLayoutAltText: text,
    })
    .nullish(),
  illustrationsTheme: z
    .strictObject({
      primary: text,
      primaryAlt: text,
      secondary: text,
      accentBg: text,
      accentFg: text,
      cloudPrimary: text,
      cloudShadow: text,
      hideClouds: flag,
    })
    .nullish(),
  favicon: text,
  headlineFontSize: fontSize.nullish(),
  headlineTextColor: text,
  additionalAccessibilityInfo: text,
});

/** GET /cms/config. An empty object when no relying party matches. */
export const cmsConfigResponseSchema = z.strictObject({
  clientId: text,
  entrypoint: text,
  name: text,
  l10nId: text,
  shared: sharedSchema.nullish(),
  EmailFirstPage: pageWithLogoSchema,
  SignupSetPasswordPage: pageWithLogoSchema,
  SignupConfirmCodePage: pageSchema,
  SignupConfirmedSyncPage: pageWithImageSchema,
  SignupPasswordlessCodePage: pageWithImageSchema,
  SigninPage: pageSchema,
  SigninCachedPage: pageWithLogoSchema,
  SigninPasswordlessCodePage: pageWithImageSchema,
  SigninTokenCodePage: pageSchema,
  SigninUnblockCodePage: pageSchema,
  SigninTotpCodePage: pageSchema,
  SigninRecoveryChoicePage: pageSchema,
  SigninRecoveryCodePage: pageWithImageSchema,
  SigninRecoveryPhonePage: pageWithImageSchema,
  PostVerifySetPasswordPage: z
    .strictObject({
      headline: text,
      description: text,
      primaryButtonText: text,
      pageTitle: text,
    })
    .nullish(),
  NewDeviceLoginEmail: emailSchema,
  PasswordlessSigninOtpEmail: emailSchema,
  PasswordlessSignupOtpEmail: emailSchema,
  VerifyLoginCodeEmail: emailSchema,
  VerifyShortCodeEmail: emailSchema,
});
export type CmsConfigResponse = z.infer<typeof cmsConfigResponseSchema>;

/** GET /cms/config */
export const cmsConfigQuerySchema = z.object({
  clientId: clientIdHex,
  entrypoint: z
    .string()
    .regex(/^[a-zA-Z0-9_.-]+$/)
    .max(256),
});
export type CmsConfigQuery = z.infer<typeof cmsConfigQuerySchema>;

/** GET /cms/default. An empty object when Strapi has no entry. */
export const cmsDefaultResponseSchema = z.strictObject({
  promoQrImageUrl: text,
});
export type CmsDefaultResponse = z.infer<typeof cmsDefaultResponseSchema>;

/** GET /cms/legal-terms. Null when no legal terms match. */
export const cmsLegalTermsResponseSchema = z
  .strictObject({
    label: z.string(),
    termsOfServiceLink: z.string(),
    privacyNoticeLink: z.string(),
    fontSize,
  })
  .nullable();
export type CmsLegalTermsResponse = z.infer<typeof cmsLegalTermsResponseSchema>;

/** GET /cms/legal-terms. The handler requires exactly one of the two. */
export const cmsLegalTermsQuerySchema = z.object({
  clientId: clientIdHex.optional(),
  service: z
    .string()
    .min(1)
    .max(16)
    .regex(/^[a-zA-Z0-9-]*$/)
    .optional(),
});
export type CmsLegalTermsQuery = z.infer<typeof cmsLegalTermsQuerySchema>;
