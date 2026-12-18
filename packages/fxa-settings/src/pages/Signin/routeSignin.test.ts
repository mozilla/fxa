/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { IntegrationType } from '../../models';
import { MOCK_EMAIL, MOCK_SESSION_TOKEN, MOCK_UID } from '../mocks';
import { NavigationOptions } from './interfaces';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from './mocks';
import {
  getPromoOverrides,
  routeSignin,
  SigninDecision,
  SigninFacts,
  toSigninFacts,
} from './routeSignin';

const QP = '?client_id=abc';

const verified = (overrides: Partial<SigninFacts> = {}): SigninFacts => ({
  integrationKind: 'web',
  isSync: false,
  isFirefoxNonSync: false,
  wantsKeys: false,
  wantsTwoStepAuthentication: false,
  cmsHidePromoAfterLogin: false,
  isSendTabEntrypoint: false,
  offersPasswordlessSyncSetup: false,
  emailVerified: true,
  sessionVerified: true,
  verificationMethod: VerificationMethods.EMAIL,
  verificationReason: VerificationReasons.SIGN_IN,
  hasSessionToken: true,
  isSessionAALUpgrade: false,
  isServiceWithEmailVerification: false,
  queryParams: QP,
  isPromptNoneRequest: false,
  handleFxaLogin: false,
  performNavigation: true,
  ...overrides,
});

const unverified = (overrides: Partial<SigninFacts> = {}) =>
  verified({
    sessionVerified: false,
    verificationMethod: VerificationMethods.EMAIL_OTP,
    ...overrides,
  });

const toCodePage = (
  category: 'verify-totp' | 'verify-signup-code' | 'verify-token-code',
  to: string,
  {
    sendFxaLogin = false,
    resendVerifyCode = false,
    ignoresPerformNavigation = true,
  } = {}
): SigninDecision => ({
  kind: 'navigate',
  sendFxaLogin,
  resendVerifyCode,
  nav: {
    category,
    to: `${to}${QP}`,
    hard: false,
    replace: false,
    state: 'signin',
    ignoresPerformNavigation,
  },
});

describe('routeSignin', () => {
  it.each<[string, SigninFacts, SigninDecision]>([
    [
      'P1 AAL upgrade returns to /settings and ignores performNavigation',
      unverified({
        isSessionAALUpgrade: true,
        isSync: true,
        handleFxaLogin: true,
        performNavigation: false,
      }),
      {
        kind: 'navigate',
        sendFxaLogin: false,
        resendVerifyCode: false,
        nav: {
          category: 'settings-aal-return',
          to: '/settings',
          hard: false,
          replace: false,
          state: 'none',
          ignoresPerformNavigation: true,
        },
      },
    ],
    [
      'U-a, U6 TOTP goes to /signin_totp_code',
      unverified({ verificationMethod: VerificationMethods.TOTP_2FA }),
      toCodePage('verify-totp', '/signin_totp_code'),
    ],
    [
      'U-b, U6 sign-up goes to /confirm_signup_code and resends the code',
      unverified({
        emailVerified: false,
        verificationReason: VerificationReasons.SIGN_UP,
      }),
      toCodePage('verify-signup-code', '/confirm_signup_code', {
        resendVerifyCode: true,
      }),
    ],
    [
      'U-b, U8 an unverified email on a web integration goes to /confirm_signup_code',
      unverified({ emailVerified: false }),
      toCodePage('verify-signup-code', '/confirm_signup_code', {
        resendVerifyCode: true,
        ignoresPerformNavigation: false,
      }),
    ],
    [
      'U-c, U8 web integration goes to /signin_token_code and honours performNavigation',
      unverified(),
      toCodePage('verify-token-code', '/signin_token_code', {
        resendVerifyCode: true,
        ignoresPerformNavigation: false,
      }),
    ],
    [
      'U-c, U6 change password requires the code page',
      unverified({ verificationReason: VerificationReasons.CHANGE_PASSWORD }),
      toCodePage('verify-token-code', '/signin_token_code', {
        resendVerifyCode: true,
      }),
    ],
    [
      'U-c, U6 servicesWithEmailVerification requires the code page',
      unverified({
        integrationKind: 'oauthWeb',
        isServiceWithEmailVerification: true,
      }),
      toCodePage('verify-token-code', '/signin_token_code', {
        resendVerifyCode: true,
      }),
    ],
    [
      'U-c, U6 an RP that wants two-step authentication requires the code page',
      unverified({
        integrationKind: 'oauthWeb',
        wantsTwoStepAuthentication: true,
      }),
      toCodePage('verify-token-code', '/signin_token_code', {
        resendVerifyCode: true,
      }),
    ],
    [
      'U-c, U1, U6 Sync wants keys, sends fxaLogin and requires the code page',
      unverified({
        integrationKind: 'oauthNative',
        isSync: true,
        wantsKeys: true,
        handleFxaLogin: true,
      }),
      toCodePage('verify-token-code', '/signin_token_code', {
        sendFxaLogin: true,
        resendVerifyCode: true,
      }),
    ],
    [
      'U1 a Firefox non-Sync client sends fxaLogin',
      unverified({ isFirefoxNonSync: true, handleFxaLogin: true }),
      toCodePage('verify-token-code', '/signin_token_code', {
        sendFxaLogin: true,
        resendVerifyCode: true,
        ignoresPerformNavigation: false,
      }),
    ],
    [
      'U1 no fxaLogin before the TOTP page',
      unverified({
        isSync: true,
        handleFxaLogin: true,
        verificationMethod: VerificationMethods.TOTP_2FA,
      }),
      toCodePage('verify-totp', '/signin_totp_code'),
    ],
    [
      'U1 no fxaLogin when handleFxaLogin is false',
      unverified({ isSync: true, wantsKeys: true }),
      toCodePage('verify-token-code', '/signin_token_code', {
        resendVerifyCode: true,
      }),
    ],
    [
      'U3 prompt=none with a required code page is an error',
      unverified({
        integrationKind: 'oauthWeb',
        isServiceWithEmailVerification: true,
        isPromptNoneRequest: true,
      }),
      { kind: 'error', sendFxaLogin: false, error: 'PROMPT_NONE_UNVERIFIED' },
    ],
    [
      'U4 an RP with no required code page resolves OAuth first',
      unverified({ integrationKind: 'oauthWeb' }),
      {
        kind: 'oauth-resolve',
        sendFxaLogin: false,
        mode: 'unverified-passthrough',
      },
    ],
    [
      'U4 quirk: an unverified email outside servicesWithEmailVerification also resolves OAuth',
      unverified({ integrationKind: 'oauthWeb', emailVerified: false }),
      {
        kind: 'oauth-resolve',
        sendFxaLogin: false,
        mode: 'unverified-passthrough',
      },
    ],
    [
      'U5 no resend for a method other than EMAIL_OTP',
      unverified({ verificationMethod: VerificationMethods.EMAIL }),
      toCodePage('verify-token-code', '/signin_token_code', {
        ignoresPerformNavigation: false,
      }),
    ],
    [
      'U5 no resend with no session token',
      unverified({ hasSessionToken: false }),
      toCodePage('verify-token-code', '/signin_token_code', {
        ignoresPerformNavigation: false,
      }),
    ],
    [
      'U5 no resend for prompt=none',
      unverified({ isPromptNoneRequest: true }),
      toCodePage('verify-token-code', '/signin_token_code', {
        ignoresPerformNavigation: false,
      }),
    ],
    [
      'V1 change password goes to force_password_change with no fxaLogin',
      verified({
        verificationReason: VerificationReasons.CHANGE_PASSWORD,
        isSync: true,
        handleFxaLogin: true,
      }),
      {
        kind: 'navigate',
        sendFxaLogin: false,
        resendVerifyCode: false,
        nav: {
          category: 'force-password-change',
          to: `/post_verify/password/force_password_change${QP}`,
          hard: false,
          replace: false,
          state: 'none',
          ignoresPerformNavigation: true,
        },
      },
    ],
    [
      'V2 other verified rows stay on the legacy helpers, with fxaLogin',
      verified({ isSync: true, handleFxaLogin: true }),
      { kind: 'legacy', sendFxaLogin: true },
    ],
    [
      'V2 no fxaLogin outside the web channel',
      verified({ handleFxaLogin: true }),
      { kind: 'legacy', sendFxaLogin: false },
    ],
  ])('%s', (_name, facts, expected) => {
    expect(routeSignin(facts)).toEqual(expected);
  });
});

describe('getPromoOverrides', () => {
  const cleared = {
    showInlinePasswordlessSyncSetup: false,
    showInlineRecoveryKeySetup: false,
    showSignupConfirmedSync: false,
  };

  it.each<[string, Partial<SigninFacts>, ReturnType<typeof getPromoOverrides>]>(
    [
      [
        'P2 keeps the passwordless offer and leaves the other flags alone',
        { isSync: true, offersPasswordlessSyncSetup: true },
        { showInlinePasswordlessSyncSetup: true },
      ],
      [
        'P3 the CMS flag clears the promos and hides the promo for Sync',
        {
          isSync: true,
          offersPasswordlessSyncSetup: true,
          cmsHidePromoAfterLogin: true,
        },
        { ...cleared, syncHidePromoAfterLogin: true },
      ],
      [
        'P3 the CMS flag does nothing outside Sync',
        { cmsHidePromoAfterLogin: true },
        { showInlinePasswordlessSyncSetup: false },
      ],
      [
        'P4 a Send Tab entrypoint clears the promos for Sync',
        { isSync: true, isSendTabEntrypoint: true },
        cleared,
      ],
      [
        'P4 a Send Tab entrypoint does nothing outside Sync',
        { isSendTabEntrypoint: true },
        { showInlinePasswordlessSyncSetup: false },
      ],
    ]
  )('%s', (_name, overrides, expected) => {
    expect(getPromoOverrides(verified(overrides))).toEqual(expected);
  });
});

describe('toSigninFacts', () => {
  const baseOptions = (
    overrides: Partial<NavigationOptions> = {}
  ): NavigationOptions =>
    ({
      email: MOCK_EMAIL,
      signinData: {
        uid: MOCK_UID,
        sessionToken: MOCK_SESSION_TOKEN,
        emailVerified: true,
        sessionVerified: false,
        verificationMethod: VerificationMethods.EMAIL_OTP,
        verificationReason: VerificationReasons.SIGN_IN,
      },
      integration: createMockSigninWebIntegration(),
      queryParams: QP,
      ...overrides,
    }) as NavigationOptions;

  it('flattens the options into facts with no token', () => {
    const facts = toSigninFacts(baseOptions());
    expect(facts).toEqual(
      unverified({ integrationKind: 'web', queryParams: QP })
    );
    expect(JSON.stringify(facts)).not.toContain(MOCK_SESSION_TOKEN);
  });

  it('reads the caller flags as strict booleans', () => {
    expect(
      toSigninFacts(
        baseOptions({
          handleFxaLogin: true,
          performNavigation: false,
          isPromptNoneRequest: true,
          queryParams: '',
        })
      )
    ).toMatchObject({
      handleFxaLogin: true,
      performNavigation: false,
      isPromptNoneRequest: true,
      queryParams: '',
    });
  });

  it.each([
    ['oauthWeb', createMockSigninOAuthIntegration()],
    ['oauthNative', createMockSigninOAuthNativeSyncIntegration()],
    [
      'pairing',
      createMockSigninOAuthNativeSyncIntegration({
        type: IntegrationType.PairingSupplicant,
      }),
    ],
  ])('sets integrationKind %s', (kind, integration) => {
    expect(toSigninFacts(baseOptions({ integration })).integrationKind).toEqual(
      kind
    );
  });

  it('sets cmsHidePromoAfterLogin from the CMS feature flag', () => {
    const integration = createMockSigninWebIntegration({
      cmsInfo: {
        shared: { featureFlags: { syncHidePromoAfterLogin: true } },
      } as ReturnType<NavigationOptions['integration']['getCmsInfo']>,
    });
    expect(
      toSigninFacts(baseOptions({ integration })).cmsHidePromoAfterLogin
    ).toBe(true);
  });

  it.each([
    [false, 'an unverified session'],
    [true, 'a verified session'],
  ])(
    'sets offersPasswordlessSyncSetup to %s for a matching wrap on OAuth Sync with %s',
    (sessionVerified) => {
      const options = baseOptions({
        integration: createMockSigninOAuthNativeSyncIntegration(),
        sensitiveDataClient: {
          PasskeyWrapData: { uid: MOCK_UID },
        } as NavigationOptions['sensitiveDataClient'],
      });
      options.signinData.sessionVerified = sessionVerified;
      expect(toSigninFacts(options).offersPasswordlessSyncSetup).toBe(
        sessionVerified
      );
    }
  );
});
