/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createElement } from 'react';
import { act } from '@testing-library/react';
import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import {
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
  mockGetWebChannelServices,
} from '../mocks';
import { NavigationOptions, SigninIntegration } from './interfaces';
import {
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninOAuthNativeIntegration,
  createMockSigninOAuthIntegration,
  createMockSigninWebIntegration,
} from './mocks';
import { toSigninFacts } from './routeSignin';
import { handleNavigation } from './utils';
import * as ReactUtils from 'fxa-react/lib/utils';
import firefox from '../../lib/channels/firefox';
import GleanMetrics from '../../lib/glean';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import { AuthUiError, AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { IntegrationType } from '../../models';
import { SensitiveDataClient } from '../../lib/sensitive-data-client';
import { renderInSigninMachine } from '../../lib/auth-machine/mocks';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';

jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useConfig: () => ({
    featureFlags: {
      authStateMachineFlows: ['signin', 'signinSync', 'signinOAuth'],
    },
  }),
}));

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
}));

jest.mock('../../lib/channels/firefox', () => ({
  __esModule: true,
  default: {
    fxaLogin: jest.fn(),
    fxaOAuthLogin: jest.fn(),
    fxaCanLinkAccount: jest.fn(),
  },
}));

const mockNavigate = jest.fn();
const hardNavigateSpy = jest
  .spyOn(ReactUtils, 'hardNavigate')
  .mockImplementation(() => {});
const fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin');
const fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin');
const gleanLoginErrorSpy = jest
  .spyOn(GleanMetrics.login, 'error')
  .mockImplementation(() => {});

const createBaseNavigationOptions = (
  overrides: Partial<NavigationOptions> = {}
): NavigationOptions =>
  ({
    navigate: mockNavigate,
    email: MOCK_EMAIL,
    signinData: {
      uid: MOCK_UID,
      sessionToken: MOCK_SESSION_TOKEN,
      emailVerified: true,
      sessionVerified: true,
      verificationMethod: VerificationMethods.EMAIL,
      verificationReason: VerificationReasons.SIGN_IN,
      keyFetchToken: MOCK_KEY_FETCH_TOKEN,
    },
    redirectTo: '',
    finishOAuthFlowHandler: jest
      .fn()
      .mockReturnValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
    queryParams: '',
    ...overrides,
  }) as NavigationOptions;

const CMS_HIDE_PROMO = {
  shared: { featureFlags: { syncHidePromoAfterLogin: true } },
} as ReturnType<SigninIntegration['getCmsInfo']>;

// SyncDesktopV3 / SyncBasic: Sync over the web channel, not OAuth.
const createNonOAuthSyncIntegration = (
  cmsInfo?: ReturnType<SigninIntegration['getCmsInfo']>
): SigninIntegration => ({
  ...createMockSigninWebIntegration({ cmsInfo }),
  type: IntegrationType.SyncDesktopV3,
  isSync: () => true,
  requiresKeys: () => true,
  wantsKeys: () => true,
  getWebChannelServices: mockGetWebChannelServices({ isSync: true }),
});

const withCms = (integration: SigninIntegration): SigninIntegration => ({
  ...integration,
  getCmsInfo: () => CMS_HIDE_PROMO,
});

const UNVERIFIED_SESSION = {
  emailVerified: true,
  sessionVerified: false,
  verificationMethod: VerificationMethods.EMAIL_OTP,
  verificationReason: VerificationReasons.SIGN_IN,
};
const UNVERIFIED_EMAIL_SIGN_IN = {
  emailVerified: false,
  sessionVerified: false,
  verificationMethod: VerificationMethods.EMAIL_OTP,
  verificationReason: VerificationReasons.SIGN_IN,
};
const UNVERIFIED_SIGN_UP = {
  ...UNVERIFIED_EMAIL_SIGN_IN,
  verificationReason: VerificationReasons.SIGN_UP,
};
const UNVERIFIED_TOTP = {
  emailVerified: true,
  sessionVerified: false,
  verificationMethod: VerificationMethods.TOTP_2FA,
  verificationReason: VerificationReasons.SIGN_IN,
};

// The 12 fields of createSigninLocationState, at the base option values.
const signinState = (overrides: Record<string, unknown> = {}) => ({
  email: MOCK_EMAIL,
  uid: MOCK_UID,
  sessionToken: MOCK_SESSION_TOKEN,
  emailVerified: true,
  sessionVerified: true,
  verificationMethod: VerificationMethods.EMAIL,
  verificationReason: VerificationReasons.SIGN_IN,
  showInlineRecoveryKeySetup: undefined,
  isSignInWithThirdPartyAuth: undefined,
  isPasswordlessOtpSignin: undefined,
  isPasskeySession: undefined,
  origin: undefined,
  ...overrides,
});

const PAIR_STATE = { origin: 'signin', pairReason: 'password_login' };

const fxaLoginPayload = (overrides: Record<string, unknown> = {}) => ({
  email: MOCK_EMAIL,
  sessionToken: MOCK_SESSION_TOKEN,
  uid: MOCK_UID,
  verified: true,
  services: { sync: {} },
  ...overrides,
});
const NON_OAUTH_KEYS = {
  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
  unwrapBKey: MOCK_UNWRAP_BKEY,
};

const FXA_OAUTH_LOGIN_SYNC = {
  action: 'signin',
  code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
  redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
  state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
  scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
  services: { sync: {} },
};

type Call =
  | 'fxaLogin'
  | 'finish'
  | 'resend'
  | 'fxaOAuthLogin'
  | 'navigate'
  | 'hardNavigate';

interface Row {
  name: string;
  integration: () => SigninIntegration;
  options?: Partial<NavigationOptions>;
  signinData?: Partial<NavigationOptions['signinData']>;
  finish?: { redirect?: string; error?: AuthUiError };
  resendRejects?: boolean;
  // An omitted call key means "not called"; null says the same, explicitly.
  expected: {
    error?: number;
    throws?: boolean;
    navigate?: unknown[] | null;
    hardNavigate?: [string, boolean] | null;
    fxaLogin?: object | null;
    fxaOAuthLogin?: object | null;
    resend?: boolean;
    finishCalled?: boolean;
    gleanLoginError?: boolean;
    order?: Call[];
  };
}

const rows: Row[] = [
  // Verified, non-OAuth (Stage V3)
  {
    name: 'G1 verified Web: soft /settings, no state',
    integration: () => createMockSigninWebIntegration(),
    expected: { navigate: ['/settings', { replace: false }] },
  },
  {
    name: 'G2 verified Web with redirectTo: hard navigate, replace false',
    integration: () => createMockSigninWebIntegration(),
    options: { redirectTo: 'https://example.com/next' },
    expected: { hardNavigate: ['https://example.com/next', false] },
  },
  {
    name: 'G3 verified Web with redirectTo /settings: soft /settings',
    integration: () => createMockSigninWebIntegration(),
    options: { redirectTo: '/settings' },
    expected: { navigate: ['/settings', { replace: false }] },
  },
  {
    name: 'G4 verified Web with performNavigation false: nothing',
    integration: () => createMockSigninWebIntegration(),
    options: { performNavigation: false },
    expected: {},
  },
  {
    name: 'G5a verified non-OAuth Sync: fxaLogin with keys, then /pair with merged state',
    integration: () => createNonOAuthSyncIntegration(),
    options: { handleFxaLogin: true, unwrapBKey: MOCK_UNWRAP_BKEY },
    expected: {
      fxaLogin: fxaLoginPayload(NON_OAUTH_KEYS),
      navigate: [
        '/pair',
        { state: { ...signinState(), ...PAIR_STATE }, replace: false },
      ],
      order: ['fxaLogin', 'navigate'],
    },
  },
  {
    name: 'G5b verified non-OAuth Sync with showInlineRecoveryKeySetup: recovery key page',
    integration: () => createNonOAuthSyncIntegration(),
    options: { showInlineRecoveryKeySetup: true },
    expected: {
      navigate: [
        '/inline_recovery_key_setup?pairReason=password_login',
        {
          state: signinState({ showInlineRecoveryKeySetup: true }),
          replace: false,
        },
      ],
    },
  },
  {
    name: 'G5c verified non-OAuth Sync third-party auth: set_password',
    integration: () => createNonOAuthSyncIntegration(),
    options: { isSignInWithThirdPartyAuth: true },
    expected: {
      navigate: [
        '/post_verify/set_password?',
        {
          state: {
            ...signinState({ isSignInWithThirdPartyAuth: true }),
            passwordCreationReason: 'third_party_auth',
          },
          replace: false,
        },
      ],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G6 quirk 1: non-OAuth Sync ignores CMS syncHidePromoAfterLogin and lands on /pair',
    integration: () => createNonOAuthSyncIntegration(CMS_HIDE_PROMO),
    options: { showInlineRecoveryKeySetup: true },
    expected: {
      navigate: [
        '/pair',
        {
          state: {
            ...signinState({ showInlineRecoveryKeySetup: false }),
            ...PAIR_STATE,
          },
          replace: false,
        },
      ],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G7a quirk 2: OAuth Sync with CMS hide promo goes to /settings?<qp>',
    integration: () => withCms(createMockSigninOAuthNativeSyncIntegration()),
    options: { queryParams: '?service=sync' },
    expected: {
      finishCalled: true,
      navigate: [
        '/settings?service=sync',
        {
          state: signinState({ showInlineRecoveryKeySetup: false }),
          replace: true,
        },
      ],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G7b quirk 2: OAuth Sync with CMS hide promo and no query goes to /settings?',
    integration: () => withCms(createMockSigninOAuthNativeSyncIntegration()),
    expected: {
      finishCalled: true,
      navigate: [
        '/settings?',
        {
          state: signinState({ showInlineRecoveryKeySetup: false }),
          replace: true,
        },
      ],
    },
  },

  // Unverified (Stage U)
  {
    name: 'G8a unverified session on Web: resend, then /signin_token_code via U8',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_SESSION,
    expected: {
      resend: true,
      navigate: [
        '/signin_token_code',
        { state: signinState(UNVERIFIED_SESSION), replace: false },
      ],
    },
  },
  {
    name: 'G8b unverified email (SIGN_IN reason) on Web: resend, then /confirm_signup_code via U8',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_EMAIL_SIGN_IN,
    expected: {
      resend: true,
      navigate: [
        '/confirm_signup_code',
        { state: signinState(UNVERIFIED_EMAIL_SIGN_IN), replace: false },
      ],
    },
  },
  {
    name: 'G8c TOTP on Web: /signin_totp_code via U6, no resend',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_TOTP,
    expected: {
      navigate: [
        '/signin_totp_code',
        { state: signinState(UNVERIFIED_TOTP), replace: false },
      ],
    },
  },
  {
    name: 'G9 unverified Web with performNavigation false: resend, no navigation',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_SESSION,
    options: { performNavigation: false },
    expected: { resend: true },
  },
  {
    name: 'G10a unverified OAuth native Sync: fxaLogin verified false before /signin_token_code',
    integration: () => createMockSigninOAuthNativeSyncIntegration(),
    signinData: UNVERIFIED_SESSION,
    options: { handleFxaLogin: true },
    expected: {
      fxaLogin: fxaLoginPayload({ verified: false }),
      resend: true,
      navigate: [
        '/signin_token_code',
        { state: signinState(UNVERIFIED_SESSION), replace: false },
      ],
      order: ['fxaLogin', 'resend', 'navigate'],
    },
  },
  {
    name: 'G10b unverified non-OAuth Sync sign-up: fxaLogin verified false with keys before /confirm_signup_code',
    integration: () => createNonOAuthSyncIntegration(),
    signinData: UNVERIFIED_SIGN_UP,
    options: { handleFxaLogin: true, unwrapBKey: MOCK_UNWRAP_BKEY },
    expected: {
      fxaLogin: fxaLoginPayload({ verified: false, ...NON_OAUTH_KEYS }),
      resend: true,
      navigate: [
        '/confirm_signup_code',
        { state: signinState(UNVERIFIED_SIGN_UP), replace: false },
      ],
      order: ['fxaLogin', 'resend', 'navigate'],
    },
  },
  {
    name: 'G11 unverified CHANGE_PASSWORD: /signin_token_code',
    integration: () => createMockSigninWebIntegration(),
    signinData: {
      ...UNVERIFIED_SESSION,
      verificationReason: VerificationReasons.CHANGE_PASSWORD,
    },
    expected: {
      resend: true,
      navigate: [
        '/signin_token_code',
        {
          state: signinState({
            ...UNVERIFIED_SESSION,
            verificationReason: VerificationReasons.CHANGE_PASSWORD,
          }),
          replace: false,
        },
      ],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G12 quirk 6: verification page (U6) navigates even with performNavigation false',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_TOTP,
    options: { performNavigation: false },
    expected: {
      navigate: [
        '/signin_totp_code',
        { state: signinState(UNVERIFIED_TOTP), replace: false },
      ],
    },
  },
  {
    name: 'G13 unverified navigation carries the exact 12-field SigninLocationState',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_TOTP,
    options: {
      showInlineRecoveryKeySetup: true,
      isSignInWithThirdPartyAuth: false,
      isPasswordlessOtpSignin: true,
      isPasskeySession: false,
      origin: 'signin',
    },
    expected: {
      navigate: [
        '/signin_totp_code',
        {
          state: {
            email: MOCK_EMAIL,
            uid: MOCK_UID,
            sessionToken: MOCK_SESSION_TOKEN,
            emailVerified: true,
            sessionVerified: false,
            verificationMethod: VerificationMethods.TOTP_2FA,
            verificationReason: VerificationReasons.SIGN_IN,
            showInlineRecoveryKeySetup: true,
            isSignInWithThirdPartyAuth: false,
            isPasswordlessOtpSignin: true,
            isPasskeySession: false,
            origin: 'signin',
          },
          replace: false,
        },
      ],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G14a quirk 7: sessionResendVerifyCode rejection throws out, no navigation',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_SESSION,
    resendRejects: true,
    expected: { throws: true, resend: true },
  },
  {
    name: 'G14b resend runs before navigate',
    integration: () => createMockSigninWebIntegration(),
    signinData: UNVERIFIED_SESSION,
    expected: {
      resend: true,
      navigate: [
        '/signin_token_code',
        { state: signinState(UNVERIFIED_SESSION), replace: false },
      ],
      order: ['resend', 'navigate'],
    },
  },
  {
    name: 'G15a U4 passthrough: generic finish error is returned, no navigation',
    integration: () => createMockSigninOAuthIntegration(),
    signinData: UNVERIFIED_SESSION,
    finish: { error: AuthUiErrors.UNEXPECTED_ERROR },
    expected: {
      error: AuthUiErrors.UNEXPECTED_ERROR.errno,
      finishCalled: true,
    },
  },
  {
    name: 'G15b U4 passthrough: TOTP_REQUIRED goes to /inline_totp_setup, replace true',
    integration: () => createMockSigninOAuthIntegration(),
    signinData: UNVERIFIED_SESSION,
    finish: { error: AuthUiErrors.TOTP_REQUIRED },
    expected: {
      finishCalled: true,
      gleanLoginError: true,
      navigate: [
        '/inline_totp_setup',
        { state: signinState(UNVERIFIED_SESSION), replace: true },
      ],
      order: ['finish', 'navigate'],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G15c quirk 5: U4 INSUFFICIENT_ACR_VALUES with accountHasTotp goes to /inline_totp_setup',
    integration: () => createMockSigninOAuthIntegration(),
    signinData: UNVERIFIED_SESSION,
    options: { accountHasTotp: true },
    finish: { error: AuthUiErrors.INSUFFICIENT_ACR_VALUES },
    expected: {
      finishCalled: true,
      gleanLoginError: true,
      navigate: [
        '/inline_totp_setup',
        { state: signinState(UNVERIFIED_SESSION), replace: true },
      ],
    },
  },
  {
    name: 'G16 unverified OAuth native without keys: fxaLogin, resend, then U8',
    integration: () => ({
      ...createMockSigninOAuthNativeIntegration({
        isSync: false,
        service: OAuthNativeServices.Relay,
      }),
      wantsKeys: () => false,
    }),
    signinData: UNVERIFIED_SESSION,
    options: { handleFxaLogin: true },
    expected: {
      fxaLogin: fxaLoginPayload({ verified: false, services: { relay: {} } }),
      resend: true,
      navigate: [
        '/signin_token_code',
        { state: signinState(UNVERIFIED_SESSION), replace: false },
      ],
      order: ['fxaLogin', 'resend', 'navigate'],
    },
  },
  {
    name: 'G16b unverified OAuth native without keys, performNavigation false: no navigation',
    integration: () => ({
      ...createMockSigninOAuthNativeIntegration({
        isSync: false,
        service: OAuthNativeServices.Relay,
      }),
      wantsKeys: () => false,
    }),
    signinData: UNVERIFIED_SESSION,
    options: { performNavigation: false },
    expected: { resend: true },
  },
  {
    // Quirk 3 is also pinned in utils.test.ts; kept here so the matrix lists all seven.
    // characterization: current behavior, not necessarily intended
    name: 'Q3 quirk 3: unverified email with SIGN_IN reason on OAuth web goes straight to the grant',
    integration: () => createMockSigninOAuthIntegration(),
    signinData: UNVERIFIED_EMAIL_SIGN_IN,
    expected: {
      finishCalled: true,
      hardNavigate: [MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
    },
  },

  // Verified, OAuth (Stage V1, V4-V6)
  {
    name: 'G17a V1 on Sync: force password change, no fxaLogin',
    integration: () => createMockSigninOAuthNativeSyncIntegration(),
    signinData: { verificationReason: VerificationReasons.CHANGE_PASSWORD },
    options: { handleFxaLogin: true, queryParams: '?service=sync' },
    expected: {
      navigate: ['/post_verify/password/force_password_change?service=sync'],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G17b quirk 6: V1 navigates even with performNavigation false',
    integration: () => createMockSigninWebIntegration(),
    signinData: { verificationReason: VerificationReasons.CHANGE_PASSWORD },
    options: { performNavigation: false },
    expected: { navigate: ['/post_verify/password/force_password_change'] },
  },
  {
    name: 'G18 verified OAuth native Sync: fxaLogin before fxaOAuthLogin, then /pair',
    integration: () => createMockSigninOAuthNativeSyncIntegration(),
    options: {
      handleFxaLogin: true,
      handleFxaOAuthLogin: true,
      queryParams: '?service=sync',
    },
    expected: {
      fxaLogin: fxaLoginPayload(),
      finishCalled: true,
      fxaOAuthLogin: FXA_OAUTH_LOGIN_SYNC,
      navigate: [
        '/pair?service=sync',
        { state: { ...signinState(), ...PAIR_STATE }, replace: true },
      ],
      order: ['fxaLogin', 'finish', 'fxaOAuthLogin', 'navigate'],
    },
  },
  {
    name: 'G19 verified OAuth native with handleFxaOAuthLogin false: no fxaOAuthLogin, still navigates',
    integration: () => createMockSigninOAuthNativeSyncIntegration(),
    options: { handleFxaOAuthLogin: false, queryParams: '?service=sync' },
    expected: {
      finishCalled: true,
      navigate: [
        '/pair?service=sync',
        { state: { ...signinState(), ...PAIR_STATE }, replace: true },
      ],
    },
  },
  {
    name: 'G20 verified OAuth native Sync with performNavigation false: both web channel messages, no navigation',
    integration: () =>
      createMockSigninOAuthNativeSyncIntegration({ isMobile: true }),
    options: {
      handleFxaLogin: true,
      handleFxaOAuthLogin: true,
      performNavigation: false,
    },
    expected: {
      fxaLogin: fxaLoginPayload(),
      finishCalled: true,
      fxaOAuthLogin: FXA_OAUTH_LOGIN_SYNC,
      order: ['fxaLogin', 'finish', 'fxaOAuthLogin'],
    },
  },
  {
    // characterization: current behavior, not necessarily intended
    name: 'G21 quirk 4: verified UNVERIFIED_SESSION refusal goes to /signin_token_code without a resend',
    integration: () => createMockSigninOAuthIntegration(),
    finish: { error: AuthUiErrors.UNVERIFIED_SESSION },
    expected: {
      finishCalled: true,
      gleanLoginError: true,
      navigate: ['/signin_token_code', { state: signinState(), replace: true }],
    },
  },
  {
    name: 'G22 verified TOTP_REQUIRED with method TOTP_2FA: /signin_totp_code',
    integration: () => createMockSigninOAuthIntegration(),
    signinData: { verificationMethod: VerificationMethods.TOTP_2FA },
    finish: { error: AuthUiErrors.TOTP_REQUIRED },
    expected: {
      finishCalled: true,
      gleanLoginError: true,
      navigate: [
        '/signin_totp_code',
        {
          state: signinState({
            verificationMethod: VerificationMethods.TOTP_2FA,
          }),
          replace: true,
        },
      ],
    },
  },
  {
    name: 'G23 verified generic finish error: returned, no navigation, no Glean error',
    integration: () => createMockSigninOAuthIntegration(),
    finish: { error: AuthUiErrors.UNEXPECTED_ERROR },
    expected: {
      error: AuthUiErrors.UNEXPECTED_ERROR.errno,
      finishCalled: true,
    },
  },
  {
    name: 'G24 verified INSUFFICIENT_ACR_VALUES fires the Glean login error',
    integration: () => createMockSigninOAuthIntegration(),
    finish: { error: AuthUiErrors.INSUFFICIENT_ACR_VALUES },
    expected: {
      finishCalled: true,
      gleanLoginError: true,
      navigate: ['/inline_totp_setup', { state: signinState(), replace: true }],
    },
  },
  {
    name: 'G25 verified OAuth web with /signin_permissions pseudo-redirect: hard navigate, replace true',
    integration: () => createMockSigninOAuthIntegration(),
    finish: { redirect: '/signin_permissions?client_id=123' },
    expected: {
      finishCalled: true,
      hardNavigate: ['/signin_permissions?client_id=123', true],
    },
  },
  {
    name: 'G26a third-party auth on OAuth native Sync: set_password, no finish, no fxaOAuthLogin',
    integration: () => createMockSigninOAuthNativeSyncIntegration(),
    options: {
      isSignInWithThirdPartyAuth: true,
      handleFxaOAuthLogin: true,
      queryParams: '?service=sync',
    },
    expected: {
      navigate: [
        '/post_verify/set_password?service=sync',
        {
          state: {
            ...signinState({ isSignInWithThirdPartyAuth: true }),
            passwordCreationReason: 'third_party_auth',
          },
          replace: true,
        },
      ],
    },
  },
  {
    name: 'G26b third-party auth on Sync with supportsKeysOptionalLogin: still set_password',
    integration: () => createMockSigninOAuthNativeSyncIntegration(),
    options: {
      isSignInWithThirdPartyAuth: true,
      supportsKeysOptionalLogin: true,
      handleFxaOAuthLogin: true,
      queryParams: '?service=sync',
    },
    expected: {
      navigate: [
        '/post_verify/set_password?service=sync',
        {
          state: {
            ...signinState({ isSignInWithThirdPartyAuth: true }),
            passwordCreationReason: 'third_party_auth',
          },
          replace: true,
        },
      ],
    },
  },
  {
    name: 'G27 OAuth web with matching wrap data: no passwordless opt-in, RP redirect',
    integration: () => createMockSigninOAuthIntegration(),
    options: {
      sensitiveDataClient: (() => {
        const client = new SensitiveDataClient();
        client.PasskeyWrapData = {
          uid: MOCK_UID,
          credentialId: 'cred',
          mfaToken: 'mfa-token',
          prfOut: new Uint8Array(32).fill(3),
          surface: 'signin' as const,
        };
        return client;
      })(),
    },
    expected: {
      finishCalled: true,
      hardNavigate: [MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, true],
    },
  },
];

// Sends SIGNIN_OK through the real provider and slice, in place of handleNavigation.
async function sendSigninOk(
  options: NavigationOptions
): Promise<{ error?: { errno?: number } }> {
  let machine: ReturnType<typeof useAuthMachine> = null;
  const Probe = () => {
    machine = useAuthMachine();
    return null;
  };
  renderInSigninMachine(createElement(Probe), {
    navigate: mockNavigate,
    entry: { pathname: '/signin', state: null },
  });
  return act(() =>
    machine!.send(
      { type: 'SIGNIN_OK', facts: toSigninFacts(options) },
      { ...options }
    )
  );
}

describe.each([
  { name: 'handleNavigation', signIn: handleNavigation },
  { name: 'SIGNIN_OK', signIn: sendSigninOk },
])('$name parity matrix', ({ signIn }) => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it.each(rows)('$name', async (row) => {
    const { expected } = row;
    const finishOAuthFlowHandler = jest.fn().mockResolvedValue(
      row.finish?.error
        ? {
            redirect: undefined,
            code: undefined,
            state: undefined,
            scope: undefined,
            error: row.finish.error,
          }
        : { ...MOCK_OAUTH_FLOW_HANDLER_RESPONSE, ...row.finish }
    );
    const resendError = new Error('resend failed');
    const sessionResendVerifyCode = row.resendRejects
      ? jest.fn().mockRejectedValue(resendError)
      : jest.fn().mockResolvedValue({});
    const base = createBaseNavigationOptions();
    const navigationOptions = createBaseNavigationOptions({
      integration: row.integration(),
      finishOAuthFlowHandler,
      authClient: { sessionResendVerifyCode },
      ...row.options,
      signinData: { ...base.signinData, ...row.signinData },
    } as Partial<NavigationOptions>);

    const outcome = await signIn(navigationOptions).then(
      (result) => ({ rejection: undefined, errno: result.error?.errno }),
      (rejection) => ({ rejection, errno: undefined })
    );
    expect(outcome.rejection).toBe(expected.throws ? resendError : undefined);
    expect(outcome.errno).toBe(expected.error);

    expect(mockNavigate.mock.calls).toStrictEqual(
      expected.navigate ? [expected.navigate] : []
    );
    expect(hardNavigateSpy.mock.calls).toStrictEqual(
      expected.hardNavigate
        ? [
            [
              expected.hardNavigate[0],
              undefined,
              undefined,
              expected.hardNavigate[1],
            ],
          ]
        : []
    );
    expect(fxaLoginSpy.mock.calls).toStrictEqual(
      expected.fxaLogin ? [[expected.fxaLogin]] : []
    );
    expect(fxaOAuthLoginSpy.mock.calls).toStrictEqual(
      expected.fxaOAuthLogin ? [[expected.fxaOAuthLogin]] : []
    );
    expect(sessionResendVerifyCode.mock.calls).toStrictEqual(
      expected.resend ? [[MOCK_SESSION_TOKEN]] : []
    );
    const { signinData, unwrapBKey, kB } = navigationOptions;
    expect(finishOAuthFlowHandler.mock.calls).toStrictEqual(
      expected.finishCalled
        ? [
            [
              signinData.uid,
              signinData.sessionToken,
              signinData.keyFetchToken,
              unwrapBKey,
              kB,
            ],
          ]
        : []
    );
    expect(gleanLoginErrorSpy.mock.calls).toStrictEqual(
      expected.gleanLoginError
        ? [[{ event: { reason: row.finish?.error?.message } }]]
        : []
    );

    const mocks: Record<Call, jest.Mock | jest.SpyInstance> = {
      fxaLogin: fxaLoginSpy,
      finish: finishOAuthFlowHandler,
      resend: sessionResendVerifyCode,
      fxaOAuthLogin: fxaOAuthLoginSpy,
      navigate: mockNavigate,
      hardNavigate: hardNavigateSpy,
    };
    const callOrder = (expected.order ?? []).map(
      (call) => mocks[call].mock.invocationCallOrder[0]
    );
    expect(callOrder).not.toContain(undefined);
    expect(callOrder).toStrictEqual([...callOrder].sort((a, b) => a - b));
  });
});
