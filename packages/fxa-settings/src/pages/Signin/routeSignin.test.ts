/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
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
  NavPlan,
  OAuthDecision,
  OAuthFinishResult,
  OAuthMode,
  routeOAuthResult,
  routeSignin,
  SigninCategory,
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
  showInlineRecoveryKeySetup: false,
  showSignupConfirmedSync: false,
  isSignInWithThirdPartyAuth: false,
  isPasswordlessOtpSignin: false,
  isPasskeySession: false,
  syncHidePromoAfterLogin: false,
  handleFxaOAuthLogin: false,
  thirdPartyAuthNeedsPassword: false,
  canRelayPromptNoneError: false,
  promptNoneNeedsConsent: false,
  isVpnService: false,
  ...overrides,
});

const unverified = (overrides: Partial<SigninFacts> = {}) =>
  verified({
    sessionVerified: false,
    verificationMethod: VerificationMethods.EMAIL_OTP,
    ...overrides,
  });

const toNonOAuth = (
  nav: Pick<NavPlan, 'category' | 'to'> & Partial<NavPlan>,
  sendFxaLogin = false
): SigninDecision => ({
  kind: 'navigate',
  sendFxaLogin,
  resendVerifyCode: false,
  nav: {
    hard: false,
    replace: false,
    state: 'no-state',
    ignoresPerformNavigation: false,
    ...nav,
  },
});

const toSync = (
  category: SigninCategory,
  to: string,
  syncState?: NavPlan['syncState'],
  replace = false
) =>
  toNonOAuth({ category, to, state: 'signin+sync', syncState, replace }, true);

const syncFacts = (overrides: Partial<SigninFacts> = {}) =>
  verified({ isSync: true, handleFxaLogin: true, ...overrides });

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

const toOAuthPage = (
  category: SigninCategory,
  to: string,
  {
    sendFxaLogin = false,
    state = 'signin',
    syncState,
    ignoresPerformNavigation = false,
  }: Partial<
    Pick<NavPlan, 'state' | 'syncState' | 'ignoresPerformNavigation'>
  > & {
    sendFxaLogin?: boolean;
  } = {}
): SigninDecision => ({
  kind: 'navigate',
  sendFxaLogin,
  resendVerifyCode: false,
  nav: {
    category,
    to,
    hard: false,
    replace: true,
    state,
    ...(syncState && { syncState }),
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
      'V4 verified OAuth native Sync resolves OAuth, with fxaLogin',
      verified({
        integrationKind: 'oauthNative',
        isSync: true,
        handleFxaLogin: true,
      }),
      { kind: 'oauth-resolve', sendFxaLogin: true, mode: 'verified' },
    ],
    [
      'V4 verified OAuth web resolves OAuth, with no fxaLogin',
      verified({ integrationKind: 'oauthWeb', handleFxaLogin: true }),
      { kind: 'oauth-resolve', sendFxaLogin: false, mode: 'verified' },
    ],
    [
      'V4 verified pairing resolves OAuth',
      verified({ integrationKind: 'pairing' }),
      { kind: 'oauth-resolve', sendFxaLogin: false, mode: 'verified' },
    ],
    [
      'O1 third-party auth that needs a password goes to set_password first',
      verified({
        integrationKind: 'oauthNative',
        isSync: true,
        handleFxaLogin: true,
        isSignInWithThirdPartyAuth: true,
        thirdPartyAuthNeedsPassword: true,
      }),
      toOAuthPage('set-password', `/post_verify/set_password?${QP.slice(1)}`, {
        sendFxaLogin: true,
        state: 'signin+sync',
        syncState: { passwordCreationReason: 'third_party_auth' },
      }),
    ],
    [
      'O1 in the U4 passthrough ignores performNavigation',
      unverified({
        integrationKind: 'oauthWeb',
        isSignInWithThirdPartyAuth: true,
        thirdPartyAuthNeedsPassword: true,
      }),
      toOAuthPage('set-password', `/post_verify/set_password?${QP.slice(1)}`, {
        state: 'signin+sync',
        syncState: { passwordCreationReason: 'third_party_auth' },
        ignoresPerformNavigation: true,
      }),
    ],
    [
      'O1 needs thirdPartyAuthNeedsPassword, not only third-party auth',
      verified({
        integrationKind: 'oauthWeb',
        isSignInWithThirdPartyAuth: true,
      }),
      { kind: 'oauth-resolve', sendFxaLogin: false, mode: 'verified' },
    ],
    [
      'O2 an AAL2 RP with no account TOTP goes to inline_totp_setup',
      verified({
        integrationKind: 'oauthWeb',
        wantsTwoStepAuthentication: true,
        accountHasTotp: false,
      }),
      toOAuthPage('inline-totp-setup', `/inline_totp_setup${QP}`),
    ],
    [
      'O2 needs accountHasTotp false, not unknown',
      verified({
        integrationKind: 'oauthWeb',
        wantsTwoStepAuthentication: true,
      }),
      { kind: 'oauth-resolve', sendFxaLogin: false, mode: 'verified' },
    ],
    [
      'O3 prompt=none that needs consent is an error',
      verified({
        integrationKind: 'oauthWeb',
        canRelayPromptNoneError: true,
        promptNoneNeedsConsent: true,
      }),
      {
        kind: 'error',
        sendFxaLogin: false,
        error: 'PROMPT_NONE_CONSENT_REQUIRED',
      },
    ],
    [
      'O3 also applies in the U4 passthrough',
      unverified({ integrationKind: 'oauthWeb', promptNoneNeedsConsent: true }),
      {
        kind: 'error',
        sendFxaLogin: false,
        error: 'PROMPT_NONE_CONSENT_REQUIRED',
      },
    ],
    [
      'V2, N3 no fxaLogin outside the web channel, soft /settings',
      verified({ handleFxaLogin: true }),
      toNonOAuth({ category: 'settings', to: '/settings' }),
    ],
    [
      'V2, N3 a Firefox non-Sync client sends fxaLogin and goes to /settings',
      verified({ isFirefoxNonSync: true, handleFxaLogin: true }),
      toNonOAuth({ category: 'settings', to: '/settings' }, true),
    ],
    [
      'V2 no fxaLogin when handleFxaLogin is false',
      syncFacts({ handleFxaLogin: false }),
      {
        ...toSync('pair', `/pair${QP}`, {
          origin: 'signin',
          pairReason: 'password_login',
        }),
        sendFxaLogin: false,
      },
    ],
    [
      'N2 redirectTo hard navigates there',
      verified({ redirectTo: 'https://example.com/next' }),
      toNonOAuth({
        category: 'web-redirect',
        to: 'https://example.com/next',
        hard: true,
      }),
    ],
    [
      'N3 redirectTo /settings is a soft /settings',
      verified({ redirectTo: '/settings' }),
      toNonOAuth({ category: 'settings', to: '/settings' }),
    ],
    [
      'N2 performNavigation false leaves the decision as it is; the executor skips it',
      verified({
        redirectTo: 'https://example.com/next',
        performNavigation: false,
      }),
      toNonOAuth({
        category: 'web-redirect',
        to: 'https://example.com/next',
        hard: true,
      }),
    ],
    [
      'N3 replaces history after set-password',
      verified({ origin: 'post-verify-set-password' }),
      toNonOAuth({ category: 'settings', to: '/settings', replace: true }),
    ],
    [
      'V2, N1 Sync sends fxaLogin and goes to /pair with the pair state',
      syncFacts(),
      toSync('pair', `/pair${QP}`, {
        origin: 'signin',
        pairReason: 'password_login',
      }),
    ],
    [
      'N1 Sync with no query string goes to /pair',
      syncFacts({ queryParams: '' }),
      toSync('pair', '/pair', {
        origin: 'signin',
        pairReason: 'password_login',
      }),
    ],
    [
      'N1 third-party auth goes to set_password',
      syncFacts({ isSignInWithThirdPartyAuth: true }),
      toSync('set-password', `/post_verify/set_password${QP}`, {
        passwordCreationReason: 'third_party_auth',
      }),
    ],
    [
      'N1 recovery key promo goes to inline_recovery_key_setup',
      syncFacts({ showInlineRecoveryKeySetup: true }),
      toSync(
        'inline-recovery-key-setup',
        `/inline_recovery_key_setup${QP}&pairReason=password_login`
      ),
    ],
    [
      'N1 signup confirmed goes to signup_confirmed_sync',
      syncFacts({ showSignupConfirmedSync: true, origin: 'signup' }),
      toSync(
        'signup-confirmed-sync',
        `/signup_confirmed_sync${QP}&pairReason=password_reg`
      ),
    ],
    [
      'N1 passes the OTP and passkey flags to the pair reason',
      syncFacts({ isPasswordlessOtpSignin: true }),
      toSync('pair', `/pair${QP}`, {
        origin: 'signin',
        pairReason: 'otp_login',
      }),
    ],
    [
      'N1 passes passwordCreationReason to the pair reason',
      syncFacts({ passwordCreationReason: 'passkey' }),
      toSync('pair', `/pair${QP}`, {
        origin: 'signin',
        pairReason: 'passkey_login',
      }),
    ],
    [
      'N1 Sync replaces history after set-password',
      syncFacts({ origin: 'post-verify-set-password' }),
      toSync(
        'pair',
        `/pair${QP}`,
        { origin: 'post-verify-set-password', pairReason: 'password_login' },
        true
      ),
    ],
    [
      'N1 Sync ignores redirectTo',
      syncFacts({ redirectTo: 'https://example.com/next' }),
      toSync('pair', `/pair${QP}`, {
        origin: 'signin',
        pairReason: 'password_login',
      }),
    ],
    [
      'N1 a Send Tab entrypoint clears the promos before getSyncNavigate',
      syncFacts({
        isSendTabEntrypoint: true,
        showInlineRecoveryKeySetup: true,
        showSignupConfirmedSync: true,
      }),
      toSync('pair', `/pair${QP}`, {
        origin: 'signin',
        pairReason: 'password_login',
      }),
    ],
    [
      'N1 quirk: the CMS flag clears the promos but does not pass syncHidePromoAfterLogin',
      syncFacts({
        cmsHidePromoAfterLogin: true,
        showInlineRecoveryKeySetup: true,
      }),
      toSync('pair', `/pair${QP}`, {
        origin: 'signin',
        pairReason: 'password_login',
      }),
    ],
  ])('%s', (_name, facts, expected) => {
    expect(routeSignin(facts)).toEqual(expected);
  });
});

describe('routeOAuthResult', () => {
  const UNVERIFIED = AuthUiErrors.UNVERIFIED_SESSION.errno!;
  const TOTP_REQUIRED = AuthUiErrors.TOTP_REQUIRED.errno!;
  const ACR = AuthUiErrors.INSUFFICIENT_ACR_VALUES.errno!;
  const REDIRECT = 'https://rp.example.com/?code=c';
  const ok: OAuthFinishResult = { ok: true, redirect: REDIRECT };
  const failed = (errno?: number): OAuthFinishResult => ({ ok: false, errno });
  const oauthWeb = (overrides: Partial<SigninFacts> = {}) =>
    verified({ integrationKind: 'oauthWeb', ...overrides });
  const nativeSync = (overrides: Partial<SigninFacts> = {}) =>
    verified({
      integrationKind: 'oauthNative',
      isSync: true,
      handleFxaOAuthLogin: true,
      ...overrides,
    });

  const toPage = (
    category: SigninCategory,
    to: string,
    {
      sendFxaOAuthLogin = false,
      logLoginError = false,
      resendVerifyCode = false,
      ...nav
    }: Partial<NavPlan> & {
      sendFxaOAuthLogin?: boolean;
      logLoginError?: boolean;
      resendVerifyCode?: boolean;
    } = {}
  ): OAuthDecision => ({
    kind: 'navigate',
    sendFxaOAuthLogin,
    logLoginError,
    resendVerifyCode,
    nav: {
      category,
      to,
      hard: false,
      replace: true,
      state: 'no-state',
      ignoresPerformNavigation: false,
      ...nav,
    },
  });

  it.each<[string, SigninFacts, OAuthMode, OAuthFinishResult, OAuthDecision]>([
    [
      'O4-e7 any other error passes through with no Glean error',
      oauthWeb(),
      'verified',
      failed(110),
      { kind: 'error', logLoginError: false, error: 'passthrough' },
    ],
    [
      'O4-e7 an error with no errno passes through',
      oauthWeb(),
      'verified',
      failed(),
      { kind: 'error', logLoginError: false, error: 'passthrough' },
    ],
    [
      'O4-e2 an unmet ACR level is an error when the RP takes error redirects',
      oauthWeb({ canRelayPromptNoneError: true }),
      'verified',
      failed(ACR),
      {
        kind: 'error',
        logLoginError: true,
        error: 'UNMET_AUTHENTICATION_REQUIREMENTS',
      },
    ],
    [
      'O4-e3 prompt=none with an unverified session is an error',
      oauthWeb({ isPromptNoneRequest: true }),
      'verified',
      failed(UNVERIFIED),
      { kind: 'error', logLoginError: true, error: 'PROMPT_NONE_UNVERIFIED' },
    ],
    [
      'O4-e4 quirk: an unverified session goes to signin_token_code with no resend',
      oauthWeb({ verificationMethod: VerificationMethods.EMAIL_OTP }),
      'verified',
      failed(UNVERIFIED),
      toPage('verify-token-code', `/signin_token_code${QP}`, {
        state: 'signin',
        logLoginError: true,
      }),
    ],
    [
      'U7, U5 the passthrough resends the code and ignores performNavigation',
      unverified({ integrationKind: 'oauthWeb' }),
      'unverified-passthrough',
      failed(UNVERIFIED),
      toPage('verify-token-code', `/signin_token_code${QP}`, {
        state: 'signin',
        logLoginError: true,
        resendVerifyCode: true,
        ignoresPerformNavigation: true,
      }),
    ],
    [
      'O4-e5 a TOTP account goes to signin_totp_code',
      oauthWeb({ verificationMethod: VerificationMethods.TOTP_2FA }),
      'verified',
      failed(UNVERIFIED),
      toPage('verify-totp', `/signin_totp_code${QP}`, {
        state: 'signin',
        logLoginError: true,
      }),
    ],
    [
      'O4-e6 TOTP required with no TOTP method goes to inline_totp_setup',
      oauthWeb(),
      'verified',
      failed(TOTP_REQUIRED),
      toPage('inline-totp-setup', `/inline_totp_setup${QP}`, {
        state: 'signin',
        logLoginError: true,
      }),
    ],
    [
      'O4-e6 quirk: an unmet ACR level with no error redirect goes to inline_totp_setup',
      oauthWeb(),
      'verified',
      failed(ACR),
      toPage('inline-totp-setup', `/inline_totp_setup${QP}`, {
        state: 'signin',
        logLoginError: true,
      }),
    ],
    [
      'O5, V5 passwordless Sync setup sends fxaOAuthLogin',
      nativeSync({ offersPasswordlessSyncSetup: true }),
      'verified',
      ok,
      toPage(
        'inline-passwordless-sync-setup',
        `/inline_passwordless_sync_setup${QP}`,
        { sendFxaOAuthLogin: true }
      ),
    ],
    [
      'O5 skipped for a Send Tab entrypoint, O6 goes to /pair',
      nativeSync({
        offersPasswordlessSyncSetup: true,
        isSendTabEntrypoint: true,
      }),
      'verified',
      ok,
      toPage('pair', `/pair${QP}`, {
        state: 'signin+sync',
        syncState: { origin: 'signin', pairReason: 'password_login' },
        sendFxaOAuthLogin: true,
      }),
    ],
    [
      'O6 V5 Sync goes to /pair, no fxaOAuthLogin when handleFxaOAuthLogin is false',
      nativeSync({ handleFxaOAuthLogin: false }),
      'verified',
      ok,
      toPage('pair', `/pair${QP}`, {
        state: 'signin+sync',
        syncState: { origin: 'signin', pairReason: 'password_login' },
      }),
    ],
    [
      'O6 OAuth Sync with the CMS promo flag goes to /settings',
      nativeSync({
        cmsHidePromoAfterLogin: true,
        showSignupConfirmedSync: true,
      }),
      'verified',
      ok,
      toPage('settings', `/settings${QP}`, {
        state: 'signin+sync',
        sendFxaOAuthLogin: true,
      }),
    ],
    [
      'O6 Sync shows the recovery key promo',
      nativeSync({ showInlineRecoveryKeySetup: true }),
      'verified',
      ok,
      toPage(
        'inline-recovery-key-setup',
        `/inline_recovery_key_setup${QP}&pairReason=password_login`,
        { state: 'signin+sync', sendFxaOAuthLogin: true }
      ),
    ],
    [
      'O7 a Firefox non-Sync client (Relay) goes to /settings',
      nativeSync({ isSync: false, isFirefoxNonSync: true }),
      'verified',
      ok,
      toPage('settings', '/settings', { sendFxaOAuthLogin: true }),
    ],
    [
      'O7 VPN goes to service_welcome',
      nativeSync({ isSync: false, isFirefoxNonSync: true, isVpnService: true }),
      'verified',
      ok,
      toPage('service-welcome', '/post_verify/service_welcome', {
        state: 'service-welcome',
        sendFxaOAuthLogin: true,
      }),
    ],
    [
      'O7 no fxaOAuthLogin in the passthrough mode',
      nativeSync({ isSync: false, isFirefoxNonSync: true }),
      'unverified-passthrough',
      ok,
      toPage('settings', '/settings', { ignoresPerformNavigation: true }),
    ],
    [
      'O8 an OAuth web RP gets a hard redirect and no fxaOAuthLogin',
      oauthWeb({ handleFxaOAuthLogin: true }),
      'verified',
      ok,
      toPage('rp-redirect', REDIRECT, { hard: true }),
    ],
    [
      'O8 an untrusted RP gets the signin_permissions pseudo-redirect',
      oauthWeb(),
      'verified',
      { ok: true, redirect: `/signin_permissions${QP}` },
      toPage('rp-redirect', `/signin_permissions${QP}`, { hard: true }),
    ],
    [
      'U7 the passthrough redirect ignores performNavigation',
      unverified({ integrationKind: 'oauthWeb' }),
      'unverified-passthrough',
      ok,
      toPage('rp-redirect', REDIRECT, {
        hard: true,
        ignoresPerformNavigation: true,
      }),
    ],
  ])('%s', (_name, facts, mode, result, expected) => {
    expect(routeOAuthResult(facts, mode, result)).toEqual(expected);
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

  it('sets the stage O facts from the caller and the integration', () => {
    expect(
      toSigninFacts(
        baseOptions({
          integration: createMockSigninOAuthNativeSyncIntegration(),
          isSignInWithThirdPartyAuth: true,
          accountHasTotp: false,
          handleFxaOAuthLogin: true,
          syncHidePromoAfterLogin: true,
        })
      )
    ).toMatchObject({
      thirdPartyAuthNeedsPassword: true,
      accountHasTotp: false,
      handleFxaOAuthLogin: true,
      syncHidePromoAfterLogin: true,
      canRelayPromptNoneError: false,
      promptNoneNeedsConsent: false,
      isVpnService: false,
    });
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
