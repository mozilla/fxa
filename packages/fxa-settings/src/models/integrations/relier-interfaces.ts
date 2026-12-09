/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type {
  CmsConfigResponse,
  CmsDefaultResponse,
  CmsLegalTermsResponse,
} from '@fxa/accounts/dto';

export interface RelierClientInfo {
  clientId: string | undefined;
  imageUri: string | null | undefined;
  serviceName: string | null | undefined;
  redirectUri: string | null | undefined;
  trusted: boolean | undefined;
}

export interface RelierSubscriptionInfo {
  subscriptionProductId: string;
  subscriptionProductName: string;
}

export interface RelierAccount {
  uid: string;
  email: string;
  sessionToken: string;
  verifyIdToken(
    idTokenHint: string,
    clientId: string,
    gracePeriod: number
  ): Promise<{ sub?: string }>;
  isDefault(): boolean;
}

/**
 * Allowed font sizes for CMS-customizable headlines.
 * Maps to Tailwind CSS font size utilities and Strapi enum values.
 *
 * The values match the Strapi GraphQL enum Enum_Componentaccountsshared_Headlinefontsize.
 *
 * - `default`: text-xl (22px)
 * - `medium`: text-xxl (28px)
 * - `large`: text-xxxl (32px)
 */
export type HeadlineFontSize = 'default' | 'medium' | 'large';

export interface PageRelierCmsInfo {
  headline?: string | undefined;
  description: string | undefined;
  primaryButtonText?: string | undefined;
  pageTitle?: string | undefined;
  primaryImage?: {
    url: string;
    altText: string;
  } | null;
  splitLayout?: boolean | undefined;
}

export interface PageRelierCmsInfoWithLogo extends PageRelierCmsInfo {
  logoUrl: string | undefined;
  logoAltText: string | undefined;
}

export interface SharedBackgroundsRelierCmsInfo {
  defaultLayout?: string | undefined;
  header?: string | undefined;
  splitLayout?: string | undefined;
  splitLayoutAltText?: string | undefined;
}

export interface IllustrationsThemeRelierCmsInfo {
  primary?: string | undefined;
  primaryAlt?: string | undefined;
  secondary?: string | undefined;
  accentBg?: string | undefined;
  accentFg?: string | undefined;
  cloudPrimary?: string | undefined;
  cloudShadow?: string | undefined;
  hideClouds?: boolean | undefined;
}

export interface SharedRelierCmsInfo {
  buttonColor: string | undefined;
  illustrationsTheme?: IllustrationsThemeRelierCmsInfo | undefined;
  logoUrl: string | undefined;
  logoAltText: string | undefined;
  backgrounds?: SharedBackgroundsRelierCmsInfo;
  pageTitle?: string | undefined;
  headerLogoUrl?: string | undefined;
  headerLogoAltText?: string | undefined;
  featureFlags?: FeatureFlagsRelierCmsInfo | undefined;
  favicon?: string | undefined;
  headlineFontSize?: HeadlineFontSize | null;
  headlineTextColor?: string | null;
  additionalAccessibilityInfo?: string | undefined;
}

export interface FeatureFlagsRelierCmsInfo {
  syncConfirmedPageHideCTA?: boolean | undefined;
  syncHidePromoAfterLogin?: boolean | undefined;
}

export type RelierLegalTerms = NonNullable<CmsLegalTermsResponse>;

/**
 * CMS content for the catch-all "default" context — shown on pages without a
 * relying party clientId/entrypoint (e.g. the mobile QR promo on top-level
 * sign-in/sign-up going to Settings). Fetched from `/v1/cms/default`. Add
 * fields to the response DTO as more non-RP overrides are introduced.
 */
export type DefaultCmsContent = CmsDefaultResponse;

export interface RelierCmsInfo {
  name: string;
  clientId: string;
  entrypoint: string;
  shared: SharedRelierCmsInfo;

  EmailFirstPage: PageRelierCmsInfoWithLogo;

  SignupSetPasswordPage: PageRelierCmsInfoWithLogo;
  SignupConfirmCodePage: PageRelierCmsInfo;
  SignupPasswordlessCodePage?: PageRelierCmsInfo;
  SignupConfirmedSyncPage?: PageRelierCmsInfo;

  SigninPage?: PageRelierCmsInfo;
  SigninCachedPage?: PageRelierCmsInfo;
  SigninTotpCodePage?: PageRelierCmsInfo;
  SigninPasswordlessCodePage?: PageRelierCmsInfo;
  SigninTokenCodePage?: PageRelierCmsInfo;
  SigninUnblockCodePage?: PageRelierCmsInfo;
  SigninRecoveryChoicePage?: PageRelierCmsInfo;
  SigninRecoveryCodePage?: PageRelierCmsInfo;
  SigninRecoveryPhonePage?: PageRelierCmsInfo;

  PostVerifySetPasswordPage?: PageRelierCmsInfo;
}

type Missing<Local, Wire> = Exclude<keyof Local, keyof NonNullable<Wire>>;
type Assert<T extends never> = T;

// tsc fails here when the response DTO renames a field that settings reads.
export type CmsFieldsMissingFromDto = Assert<
  | Missing<RelierCmsInfo, CmsConfigResponse>
  | Missing<SharedRelierCmsInfo, CmsConfigResponse['shared']>
  | Missing<
      FeatureFlagsRelierCmsInfo,
      NonNullable<CmsConfigResponse['shared']>['featureFlags']
    >
  | Missing<
      SharedBackgroundsRelierCmsInfo,
      NonNullable<CmsConfigResponse['shared']>['backgrounds']
    >
  | Missing<
      IllustrationsThemeRelierCmsInfo,
      NonNullable<CmsConfigResponse['shared']>['illustrationsTheme']
    >
  | Missing<PageRelierCmsInfo, CmsConfigResponse['SigninRecoveryCodePage']>
  | Missing<
      Omit<PageRelierCmsInfo, 'primaryImage' | 'splitLayout'>,
      CmsConfigResponse['PostVerifySetPasswordPage']
    >
  | Missing<
      Omit<PageRelierCmsInfoWithLogo, 'primaryImage'>,
      CmsConfigResponse['EmailFirstPage']
    >
>;
