/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  fireEvent,
  screen,
  waitFor,
  act,
  within,
} from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';

import GleanMetrics from '../../lib/glean';
import { mockSensitiveDataClient as createMockSensitiveDataClient } from '../../models/mocks';
import {
  CACHED_SIGNIN_HANDLER_RESPONSE,
  createBeginSigninResponse,
  createBeginSigninResponseError,
  createCachedSigninResponseError,
  createMockSigninWebIntegration,
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  Subject,
  SubjectProps,
} from './mocks';
import {
  MOCK_CMS_INFO,
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_PASSWORD,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../mocks';
import { MozServices } from '../../lib/types';
import * as utils from 'fxa-react/lib/utils';
import VerificationMethods from '../../constants/verification-methods';
import VerificationReasons from '../../constants/verification-reasons';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import firefox from '../../lib/channels/firefox';

import { OAuthNativeServices } from '@fxa/accounts/oauth';
import { IntegrationType, RelierCmsInfo } from '../../models';
import userEvent, { UserEvent } from '@testing-library/user-event';
import * as SigninUtils from './utils';
import { mockWindowLocation } from 'fxa-react/lib/test-utils/mockWindowLocation';
import { isWebAuthnSupported } from '../../lib/passkeys/webauthn';

// import { getFtlBundle, testAllL10n } from 'fxa-react/lib/test-utils';
// import { FluentBundle } from '@fluent/bundle';
jest.mock('../../lib/passkeys/webauthn', () => ({
  ...jest.requireActual('../../lib/passkeys/webauthn'),
  isWebAuthnSupported: jest.fn(),
}));

jest.mock('../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
  logViewEventOnce: jest.fn(),
  useMetrics: () => ({
    usePageViewEvent: jest.fn(),
    logViewEvent: jest.fn(),
    logViewEventOnce: jest.fn(),
  }),
}));

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: {
    isDone: jest.fn(),
    login: {
      forgotPassword: jest.fn(),
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
      error: jest.fn(),
      diffAccountLinkClick: jest.fn(),
      engage: jest.fn(),
      lockedAccountBannerView: jest.fn(),
      alternativeAuthView: jest.fn(),
      passkeySubmit: jest.fn(),
      passkeySubmitFrontendError: jest.fn(),
      passkeySubmitSuccess: jest.fn(),
    },
    cachedLogin: {
      forgotPassword: jest.fn(),
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
    },
    thirdPartyAuth: {
      startGoogleAuthFromLogin: jest.fn(),
      startAppleAuthFromLogin: jest.fn(),
      appleDeeplink: jest.fn(),
      googleDeeplink: jest.fn(),
    },
    passkey: {
      buttonView: jest.fn(),
      authSuccess: jest.fn(),
    },
  },
}));

jest.mock('../../lib/storage-utils', () => ({
  storeAccountData: jest.fn(),
}));

const mockSensitiveDataClient = createMockSensitiveDataClient();
const mockSendVerificationCode = jest.fn();
jest.mock('../../models', () => {
  return {
    ...jest.requireActual('../../models'),
    useSensitiveDataClient: () => mockSensitiveDataClient,
    useSession: () => ({
      sendVerificationCode: mockSendVerificationCode,
    }),
    useConfig: () => ({
      servicesWithEmailVerification: ['123456'],
      featureFlags: {
        passkeysEnabled: true,
        passkeyAuthenticationEnabled: true,
      },
    }),
  };
});

const mockNavigate = jest.fn();

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));
// Alias for backward compatibility with tests referencing `navigate` directly
const navigate = mockNavigate;

// TODO: Once https://mozilla-hub.atlassian.net/browse/FXA-6461 is resolved, we can
// add the l10n tests back in. Right now, they can't handle embedded tags.

/**
 * Uses `userEvent.click` to simulate a user clicking the `Sign In` button.
 */
async function submit() {
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
}
/**
 * Uses `userEvent.type` to simulate a user typing the password and then clicking the `Sign In` button.
 */
async function enterPasswordAndSubmit() {
  await user.type(screen.getByLabelText('Password'), MOCK_PASSWORD);
  await submit();
}
const render = (props: SubjectProps = {}) =>
  renderWithLocalizationProvider(<Subject {...props} />);

/* Element rendered or not rendered functions */
function signInHeaderRendered(service: MozServices = MozServices.Default) {
  screen.getByRole('heading', {
    name: 'Sign in',
  });
  screen.getByText(`Continue to ${service}`);
}

function privacyAndTermsRendered() {
  const terms = screen.getByRole('link', {
    name: /Terms of Service/,
  });
  const privacy = screen.getByRole('link', {
    name: /Privacy Notice/,
  });
  expect(terms).toHaveAttribute(
    'href',
    'https://www.mozilla.org/about/legal/terms/services/'
  );
  expect(privacy).toHaveAttribute(
    'href',
    'https://www.mozilla.org/privacy/mozilla-accounts/'
  );
}

function thirdPartyAuthRendered() {
  screen.getByRole('button', {
    name: /Continue with Google/,
  });
  screen.getByRole('button', {
    name: /Continue with Apple/,
  });
}

function thirdPartyAuthNotRendered() {
  expect(
    screen.queryByRole('button', { name: /Continue with Google/ })
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: /Continue with Apple/ })
  ).not.toBeInTheDocument();
}

function signInButtonAndSeparatorRendered() {
  screen.getByRole('button', { name: 'Sign in' });
  screen.getByText('or');
}
function passwordInputRendered() {
  screen.getByLabelText('Password');
}
function passwordInputNotRendered() {
  expect(screen.queryByLabelText('Password')).not.toBeInTheDocument();
}
function avatarAndEmailRendered() {
  screen.getByAltText('Your avatar');
  screen.getByText(MOCK_EMAIL);
}
function defaultAvatarAndEmailRendered() {
  screen.getByAltText('Default avatar');
  screen.getByText(MOCK_EMAIL);
}
function resetPasswordLinkRendered() {
  expect(
    screen.getByRole('link', { name: 'Forgot password?' })
  ).toHaveAttribute('href', '/reset_password');
}
function differentAccountLinkRendered() {
  screen.getByRole('link', { name: 'Use a different account' });
}

let user: UserEvent;
describe('Signin component', () => {
  // let bundle: FluentBundle;
  // beforeAll(async () => {
  //   bundle = await getFtlBundle('settings');
  // });

  beforeEach(() => {
    user = userEvent.setup();
    mockSensitiveDataClient.Password = undefined;

    // because there is a navigation that happens in one test during the forgot password flow,
    // we need to mock location so that it can be reset fully between each test, otherwise
    // the reach router holds onto the last location and then renders the forgot password page anchor
    // with an `aria-current="page"` attribute since it thinks we're on that page when we're not.
    mockWindowLocation({ pathname: '/signin' });
  });

  afterEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  describe('sent from set_password', () => {
    it('labels the submit button as starting Sync', () => {
      render({ locationState: { origin: 'post-verify-set-password' } });
      expect(
        screen.getByRole('button', { name: 'Start syncing' })
      ).toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: 'Sign in' })
      ).not.toBeInTheDocument();
    });

    it('keeps the Sign in label otherwise', () => {
      render();
      expect(
        screen.getByRole('button', { name: 'Sign in' })
      ).toBeInTheDocument();
    });
  });

  describe('passkey signin CTA gating', () => {
    beforeEach(() => {
      (isWebAuthnSupported as jest.Mock).mockReturnValue(true);
    });

    const passkeyButton = () =>
      screen.queryByRole('button', { name: 'Sign in with passkey' });

    it('renders the passkey CTA when hasPasskey is true', () => {
      render({ hasPasskey: true });
      expect(passkeyButton()).toBeInTheDocument();
    });

    it('hides the passkey CTA when hasPasskey is undefined (fails closed)', () => {
      render({ hasPasskey: undefined });
      expect(passkeyButton()).not.toBeInTheDocument();
    });

    it('hides the passkey CTA when WebAuthn is unsupported', () => {
      (isWebAuthnSupported as jest.Mock).mockReturnValue(false);
      render({ hasPasskey: true });
      expect(passkeyButton()).not.toBeInTheDocument();
    });

    it('keeps the passkey button enabled after a failed password attempt (only the submit button stays disabled)', async () => {
      const beginSigninHandler = jest.fn().mockReturnValueOnce(
        createBeginSigninResponseError({
          errno: AuthUiErrors.INCORRECT_PASSWORD.errno,
        })
      );
      render({ hasPasskey: true, beginSigninHandler });

      await enterPasswordAndSubmit();

      await waitFor(() => {
        expect(passkeyButton()).toBeEnabled();
      });
      expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled();
    });

    it('releases the passkey lock and surfaces an error when the sign-in handler throws', async () => {
      const beginSigninHandler = jest
        .fn()
        .mockRejectedValueOnce(new Error('network'));
      render({ hasPasskey: true, beginSigninHandler });

      await enterPasswordAndSubmit();

      await waitFor(() => {
        expect(passkeyButton()).toBeEnabled();
      });
      expect(GleanMetrics.login.error).toHaveBeenCalledWith({
        event: { reason: 'network' },
      });
    });
  });

  describe('without sessionToken', () => {
    describe('user has a password', () => {
      it('renders as expected', () => {
        render();

        expect(GleanMetrics.login.view).toHaveBeenCalledTimes(1);
        expect(GleanMetrics.login.view).toHaveBeenCalledWith({
          event: { thirdPartyLinks: true },
        });
        screen.getByRole('heading', {
          name: 'Enter your password for your Mozilla account',
        });
        defaultAvatarAndEmailRendered();
        passwordInputRendered();
        thirdPartyAuthRendered();
        signInButtonAndSeparatorRendered();
        privacyAndTermsRendered();
        resetPasswordLinkRendered();
        differentAccountLinkRendered();
      });

      it('does not render third party auth for sync, emits expected Glean event', async () => {
        const integration = createMockSigninOAuthNativeSyncIntegration();
        render({ integration });
        await enterPasswordAndSubmit();

        await waitFor(() => {
          expect(navigate).toHaveBeenCalledWith('/pair', {
            state: expect.objectContaining({
              origin: 'signin',
              pairReason: 'password_login',
            }),
            replace: true,
          });
        });

        thirdPartyAuthNotRendered();
        expect(GleanMetrics.login.view).toHaveBeenCalledWith({
          event: { thirdPartyLinks: false },
        });
      });

      it('does not render third party auth when service=relay and supportsKeysOptionalLogin is false', () => {
        const integration = createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Relay,
          isSync: false,
        });
        render({
          integration,
          supportsKeysOptionalLogin: false,
        });

        thirdPartyAuthNotRendered();
        expect(GleanMetrics.login.view).toHaveBeenCalledWith({
          event: { thirdPartyLinks: false },
        });
      });

      it('renders third party auth when service=relay and supportsKeysOptionalLogin is true', () => {
        const integration = createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Relay,
          isSync: false,
        });
        render({
          integration,
          supportsKeysOptionalLogin: true,
        });

        expect(
          screen.getByRole('button', { name: /Continue with Google/ })
        ).toBeInTheDocument();
        expect(
          screen.getByRole('button', { name: /Continue with Apple/ })
        ).toBeInTheDocument();
        expect(GleanMetrics.login.view).toHaveBeenCalledWith({
          event: { thirdPartyLinks: true },
        });
      });

      it('renders third party auth when service=smartwindow and supportsKeysOptionalLogin is true', () => {
        const integration = createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.SmartWindow,
          isSync: false,
        });
        render({
          integration,
          supportsKeysOptionalLogin: true,
        });

        expect(
          screen.getByRole('button', { name: /Continue with Google/ })
        ).toBeInTheDocument();
        expect(
          screen.getByRole('button', { name: /Continue with Apple/ })
        ).toBeInTheDocument();
        expect(GleanMetrics.login.view).toHaveBeenCalledWith({
          event: { thirdPartyLinks: true },
        });
      });

      it('emits an event on forgot password link click', async () => {
        render();
        fireEvent.click(screen.getByText('Forgot password?'));
        await waitFor(() => {
          expect(GleanMetrics.login.forgotPassword).toHaveBeenCalledTimes(1);
        });
      });

      it('emits an event when password field is focused', async () => {
        render();
        expect(
          fireEvent.input(screen.getByLabelText(/Password/), {
            target: {
              value: MOCK_PASSWORD.substring(0, MOCK_PASSWORD.length - 2),
            },
          })
        ).toBeTruthy();
        expect(
          fireEvent.input(screen.getByLabelText(/Password/), {
            target: { value: MOCK_PASSWORD },
          })
        ).toBeTruthy();

        await waitFor(() => {
          // Make sure event didn't double fire.
          expect(GleanMetrics.login.engage).toHaveBeenCalledTimes(1);
        });
      });

      describe('signInWithPassword', () => {
        it('renders an error banner on empty field submission, clears onchange', async () => {
          const beginSigninHandler = jest.fn();
          render({ beginSigninHandler });
          await submit();
          await waitFor(() => {
            screen.getByText('Valid password required');
          });
          expect(GleanMetrics.login.submit).not.toHaveBeenCalled();
          expect(beginSigninHandler).not.toHaveBeenCalled();

          fireEvent.input(screen.getByLabelText(/Password/), {
            target: { value: MOCK_PASSWORD },
          });
          await waitFor(() => {
            expect(
              screen.queryByText('Valid password required')
            ).not.toBeInTheDocument();
          });
        });

        describe('account locked', () => {
          it('shows the error banner', async () => {
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponseError({
                errno: AuthUiErrors.ACCOUNT_RESET.errno,
              })
            );
            render({ beginSigninHandler });

            await enterPasswordAndSubmit();

            expect(
              await screen.findByText('Reset your password')
            ).toBeVisible();
            expect(
              await screen.findByText(
                'We locked your account to keep it safe from suspicious activity.'
              )
            ).toBeVisible();
            const resetPasswordLink = await screen.findByRole('link', {
              name: 'Reset your password to sign in',
            });
            expect(resetPasswordLink).toHaveAttribute(
              'href',
              `/reset_password?email=${MOCK_EMAIL}`
            );
            expect(resetPasswordLink).toHaveAttribute(
              'data-glean-id',
              'login_locked_account_banner_link'
            );
            expect(GleanMetrics.login.error).toHaveBeenCalledWith({
              event: { reason: AuthUiErrors.ACCOUNT_RESET.message },
            });
            expect(
              GleanMetrics.login.lockedAccountBannerView
            ).toHaveBeenCalledTimes(1);
          });
        });

        describe('successful submission', () => {
          it('submits and emits metrics', async () => {
            const beginSigninHandler = jest
              .fn()
              .mockReturnValueOnce(createBeginSigninResponse());
            render({ beginSigninHandler });
            await enterPasswordAndSubmit();

            await waitFor(() => {
              expect(beginSigninHandler).toHaveBeenCalledWith(
                MOCK_EMAIL,
                MOCK_PASSWORD
              );
            });
            expect(GleanMetrics.login.submit).toHaveBeenCalledTimes(1);
            expect(GleanMetrics.login.success).toHaveBeenCalledTimes(1);
          });

          it('navigates to /signin_totp_code when TOTP verification requested', async () => {
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponse({
                emailVerified: true,
                sessionVerified: false,
                verificationMethod: VerificationMethods.TOTP_2FA,
              })
            );
            render({ beginSigninHandler });

            await enterPasswordAndSubmit();
            await waitFor(() => {
              expect(navigate).toHaveBeenCalledWith('/signin_totp_code', {
                replace: false,
                state: {
                  email: MOCK_EMAIL,
                  uid: MOCK_UID,
                  sessionToken: MOCK_SESSION_TOKEN,
                  emailVerified: true,
                  sessionVerified: false,
                  verificationMethod: VerificationMethods.TOTP_2FA,
                  verificationReason: VerificationReasons.SIGN_IN,
                },
              });
            });
          });

          it('navigates to /confirm_signup_code when account unverified', async () => {
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponse({
                emailVerified: false,
                sessionVerified: false,
                verificationReason: VerificationReasons.SIGN_UP,
              })
            );
            render({ beginSigninHandler });

            await enterPasswordAndSubmit();
            await waitFor(() => {
              expect(navigate).toHaveBeenCalledWith('/confirm_signup_code', {
                replace: false,
                state: {
                  email: MOCK_EMAIL,
                  uid: MOCK_UID,
                  sessionToken: MOCK_SESSION_TOKEN,
                  emailVerified: false,
                  sessionVerified: false,
                  verificationReason: 'signup',
                  verificationMethod: 'email-otp',
                },
              });
            });
          });

          it('navigates to /signin_token_code when session unverified', async () => {
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponse({
                emailVerified: true,
                sessionVerified: false,
              })
            );
            render({ beginSigninHandler });

            await enterPasswordAndSubmit();
            await waitFor(() => {
              expect(navigate).toHaveBeenCalledWith('/signin_token_code', {
                replace: false,
                state: {
                  email: MOCK_EMAIL,
                  uid: MOCK_UID,
                  sessionToken: MOCK_SESSION_TOKEN,
                  emailVerified: true,
                  sessionVerified: false,
                  verificationMethod: 'email-otp',
                  verificationReason: VerificationReasons.SIGN_IN,
                },
              });
            });
          });

          it('does not call sendVerificationCode when reason is signup, on successful signin unverified session', async () => {
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponse({
                emailVerified: false,
                sessionVerified: false,
                verificationReason: VerificationReasons.SIGN_UP,
              })
            );

            render({ beginSigninHandler });

            await enterPasswordAndSubmit();
            await waitFor(() => {
              expect(navigate).toHaveBeenCalled();
            });
            expect(mockSendVerificationCode).not.toHaveBeenCalled();
          });

          it('OAuth forced 2FA without TOTP navigates to /signin_token_code (email OTP first)', async () => {
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponse({
                emailVerified: true,
                sessionVerified: false,
                verificationMethod: VerificationMethods.EMAIL_OTP,
              })
            );
            const integration = createMockSigninOAuthIntegration();
            // Force RP to require two-step authentication
            (integration.wantsTwoStepAuthentication as unknown as
              | jest.Mock
              | undefined) = undefined;
            integration.wantsTwoStepAuthentication = () => true;

            render({ beginSigninHandler, integration });

            await enterPasswordAndSubmit();

            await waitFor(() => {
              expect(navigate).toHaveBeenCalledWith('/signin_token_code', {
                replace: false,
                state: {
                  email: MOCK_EMAIL,
                  uid: MOCK_UID,
                  sessionToken: MOCK_SESSION_TOKEN,
                  emailVerified: true,
                  sessionVerified: false,
                  verificationMethod: 'email-otp',
                  verificationReason: VerificationReasons.SIGN_IN,
                },
              });
            });
          });

          it('navigates to /inline_recovery_key_setup when showInlineRecoveryKeySetup is true', async () => {
            const integration = createMockSigninOAuthNativeSyncIntegration();
            const beginSigninHandler = jest.fn().mockReturnValueOnce(
              createBeginSigninResponse({
                showInlineRecoveryKeySetup: true,
                keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                unwrapBKey: MOCK_UNWRAP_BKEY,
              })
            );
            render({ beginSigninHandler, integration });

            await enterPasswordAndSubmit();
            await waitFor(() => {
              expect(navigate).toHaveBeenCalledWith(
                // pairReason rides along so it survives the later hard
                // navigation from this interstitial to /pair.
                '/inline_recovery_key_setup?pairReason=password_login',
                {
                  replace: true,
                  state: {
                    email: MOCK_EMAIL,
                    uid: MOCK_UID,
                    sessionToken: MOCK_SESSION_TOKEN,
                    emailVerified: true,
                    sessionVerified: true,
                    showInlineRecoveryKeySetup: true,
                    verificationMethod: 'email-otp',
                    verificationReason: VerificationReasons.SIGN_IN,
                  },
                }
              );
            });
          });

          it('navigates to /settings', async () => {
            const beginSigninHandler = jest
              .fn()
              .mockReturnValueOnce(createBeginSigninResponse());
            render({ beginSigninHandler });

            await enterPasswordAndSubmit();
            await waitFor(() => {
              expect(navigate).toHaveBeenCalledWith('/settings', {
                replace: false,
              });
            });
          });

          // When CAD is converted to React, just test navigation since CAD will handle fxaLogin
          describe('fxaLogin webchannel message', () => {
            let fxaLoginSpy: jest.SpyInstance;
            let hardNavigateSpy: jest.SpyInstance;
            beforeEach(() => {
              fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin');
              hardNavigateSpy = jest
                .spyOn(utils, 'hardNavigate')
                .mockImplementation(() => {});
            });
            it('is sent if Sync integration and navigates to CAD', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                  unwrapBKey: MOCK_UNWRAP_BKEY,
                })
              );
              const integration = createMockSigninOAuthNativeSyncIntegration({
                type: IntegrationType.SyncDesktopV3,
              });
              render({ beginSigninHandler, integration });
              await enterPasswordAndSubmit();
              await waitFor(() => {
                // Since it's not OAuth, this should be called with keyFetchToken and unwrapBKey
                expect(fxaLoginSpy).toHaveBeenCalledWith({
                  email: MOCK_EMAIL,
                  sessionToken: MOCK_SESSION_TOKEN,
                  uid: MOCK_UID,
                  verified: true,
                  services: { sync: {} },
                  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                  unwrapBKey: MOCK_UNWRAP_BKEY,
                });
              });
              expect(navigate).toHaveBeenCalledWith('/pair', {
                state: expect.objectContaining({
                  origin: 'signin',
                  pairReason: 'password_login',
                }),
                replace: false,
              });
            });
            it('is not sent if user has 2FA enabled', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  emailVerified: false,
                  sessionVerified: false,
                  verificationMethod: VerificationMethods.TOTP_2FA,
                })
              );
              const integration = createMockSigninOAuthNativeSyncIntegration();
              await act(() => {
                render({ beginSigninHandler, integration });
              });
              await enterPasswordAndSubmit();
              expect(fxaLoginSpy).not.toHaveBeenCalled();
            });
            it('is not sent otherwise', async () => {
              render();
              await enterPasswordAndSubmit();
              expect(fxaLoginSpy).not.toHaveBeenCalled();
              expect(hardNavigateSpy).not.toHaveBeenCalled();
            });
          });

          describe('OAuth integration', () => {
            let fxaOAuthLoginSpy: jest.SpyInstance;
            let fxaLoginSpy: jest.SpyInstance;
            let hardNavigateSpy: jest.SpyInstance;
            let finishOAuthFlowHandler: jest.Mock;
            beforeEach(() => {
              fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin');
              fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin');
              hardNavigateSpy = jest
                .spyOn(utils, 'hardNavigate')
                .mockImplementation(() => {});
              finishOAuthFlowHandler = jest
                .fn()
                .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
            });
            it('unverified, wantsKeys, navigates to /confirm_signup_code with keys', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  emailVerified: false,
                  sessionVerified: false,
                  verificationReason: VerificationReasons.SIGN_UP,
                  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                  unwrapBKey: MOCK_UNWRAP_BKEY,
                })
              );
              const integration = createMockSigninOAuthIntegration();
              render({
                beginSigninHandler,
                integration,
                finishOAuthFlowHandler,
              });

              await enterPasswordAndSubmit();
              await waitFor(() => {
                expect(navigate).toHaveBeenCalledWith('/confirm_signup_code', {
                  replace: false,
                  state: {
                    email: MOCK_EMAIL,
                    uid: MOCK_UID,
                    sessionToken: MOCK_SESSION_TOKEN,
                    emailVerified: false,
                    sessionVerified: false,
                    verificationReason: 'signup',
                    verificationMethod: 'email-otp',
                  },
                });
              });
            });
            it('unverified, does not want keys, navigates to /confirm_signup_code without keys', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  emailVerified: false,
                  sessionVerified: false,
                  verificationReason: VerificationReasons.SIGN_UP,
                })
              );
              const integration = createMockSigninOAuthIntegration();
              render({
                beginSigninHandler,
                integration,
                finishOAuthFlowHandler,
              });

              await enterPasswordAndSubmit();
              await waitFor(() => {
                expect(navigate).toHaveBeenCalledWith('/confirm_signup_code', {
                  replace: false,
                  state: {
                    email: MOCK_EMAIL,
                    uid: MOCK_UID,
                    sessionToken: MOCK_SESSION_TOKEN,
                    emailVerified: false,
                    sessionVerified: false,
                    verificationReason: 'signup',
                    verificationMethod: 'email-otp',
                  },
                });
              });
            });
            it('verified, not sync, navigates to RP redirect', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                  unwrapBKey: MOCK_UNWRAP_BKEY,
                })
              );
              const integration = createMockSigninOAuthIntegration();
              render({
                beginSigninHandler,
                integration,
                finishOAuthFlowHandler,
              });
              await enterPasswordAndSubmit();
              await waitFor(() => {
                expect(fxaOAuthLoginSpy).not.toHaveBeenCalled();
                expect(hardNavigateSpy).toHaveBeenCalledWith(
                  MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
                  undefined,
                  undefined,
                  true
                );
              });
            });
            it('verified, service=sync, navigates to pair and sends fxaOAuthLogin', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                  unwrapBKey: MOCK_UNWRAP_BKEY,
                })
              );
              const integration = createMockSigninOAuthNativeIntegration();
              render({
                beginSigninHandler,
                integration,
                finishOAuthFlowHandler,
              });
              await enterPasswordAndSubmit();
              await waitFor(() => {
                // Ensure it's not called with keyFetchToken, unwrapBKey, or { relay: {} }
                expect(fxaLoginSpy).toHaveBeenCalledWith({
                  email: MOCK_EMAIL,
                  sessionToken: MOCK_SESSION_TOKEN,
                  uid: MOCK_UID,
                  verified: true,
                  services: { sync: {} },
                });
                expect(fxaOAuthLoginSpy).toHaveBeenCalledWith({
                  action: 'signin',
                  code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
                  redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
                  state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
                  scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
                  services: { sync: {} },
                });

                const fxaLoginCallOrder =
                  fxaLoginSpy.mock.invocationCallOrder[0];
                const fxaOAuthLoginCallOrder =
                  fxaOAuthLoginSpy.mock.invocationCallOrder[0];
                // Ensure fxaLogin is called first
                expect(fxaLoginCallOrder).toBeLessThan(fxaOAuthLoginCallOrder);

                expect(navigate).toHaveBeenCalledWith('/pair', {
                  state: expect.objectContaining({
                    origin: 'signin',
                    pairReason: 'password_login',
                  }),
                  replace: true,
                });
              });
            });

            it('verified, OAuthNative service=relay, navigates to settings and sends fxaOAuthLogin', async () => {
              const beginSigninHandler = jest.fn().mockReturnValueOnce(
                createBeginSigninResponse({
                  keyFetchToken: MOCK_KEY_FETCH_TOKEN,
                  unwrapBKey: MOCK_UNWRAP_BKEY,
                })
              );
              const integration = createMockSigninOAuthNativeIntegration({
                isSync: false,
                service: OAuthNativeServices.Relay,
              });
              render({
                beginSigninHandler,
                integration,
                finishOAuthFlowHandler,
              });
              await enterPasswordAndSubmit();
              await waitFor(() => {
                // Ensure it's not called with keyFetchToken or unwrapBKey, or services: { sync: {} }
                expect(fxaLoginSpy).toHaveBeenCalledWith({
                  email: MOCK_EMAIL,
                  sessionToken: MOCK_SESSION_TOKEN,
                  uid: MOCK_UID,
                  verified: true,
                  services: { relay: {} },
                });
                expect(fxaOAuthLoginSpy).toHaveBeenCalledWith({
                  action: 'signin',
                  code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
                  redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
                  state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
                  scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
                  services: { relay: {} },
                });

                const fxaLoginCallOrder =
                  fxaLoginSpy.mock.invocationCallOrder[0];
                const fxaOAuthLoginCallOrder =
                  fxaOAuthLoginSpy.mock.invocationCallOrder[0];
                // Ensure fxaLogin is called first
                expect(fxaLoginCallOrder).toBeLessThan(fxaOAuthLoginCallOrder);

                expect(navigate).toHaveBeenCalledWith('/settings', {
                  replace: true,
                });
              });
            });
          });
        });
      });

      describe('errored submission', () => {
        it('shows error due to incorrect password', async () => {
          const response = createBeginSigninResponseError();
          const beginSigninHandler = jest.fn().mockReturnValueOnce(response);
          render({ beginSigninHandler });

          await enterPasswordAndSubmit();
          await waitFor(() => {
            screen.getByText('Incorrect password');
          });
          expect(GleanMetrics.login.submit).toHaveBeenCalledTimes(1);
          expect(GleanMetrics.login.error).toHaveBeenCalledWith({
            event: { reason: response.error.message },
          });
          expect(GleanMetrics.login.error).toHaveBeenCalledTimes(1);
        });

        it('shows INCORRECT_EMAIL_CASE as the incorrect-password field error', async () => {
          const beginSigninHandler = jest.fn().mockReturnValueOnce(
            createBeginSigninResponseError({
              errno: AuthUiErrors.INCORRECT_EMAIL_CASE.errno,
            })
          );
          render({ beginSigninHandler });

          await enterPasswordAndSubmit();

          expect(await screen.findByRole('alert')).toHaveTextContent(
            'Incorrect password'
          );
          expect(screen.getByLabelText(/Password/)).toHaveAttribute(
            'aria-invalid',
            'true'
          );
        });
      });

      it('handles error due to throttled or blocked request', async () => {
        const beginSigninHandler = jest.fn().mockReturnValueOnce(
          createBeginSigninResponseError({
            errno: AuthUiErrors.THROTTLED.errno,
          })
        );
        const sendUnblockEmailHandler = jest.fn().mockReturnValueOnce({});
        render({ beginSigninHandler, sendUnblockEmailHandler });

        await enterPasswordAndSubmit();
        await waitFor(() => {
          expect(sendUnblockEmailHandler).toHaveBeenCalled();
          expect(mockSensitiveDataClient.Password).toEqual({
            plainTextPassword: MOCK_PASSWORD,
          });
          expect(mockNavigate).toHaveBeenCalledWith('/signin_unblock', {
            state: {
              email: MOCK_EMAIL,
              hasLinkedAccount: false,
              hasPassword: true,
            },
          });
        });
      });

      it('passes the approved UID to signin_unblock', async () => {
        const beginSigninHandler = jest.fn().mockReturnValueOnce(
          createBeginSigninResponseError({
            errno: AuthUiErrors.REQUEST_BLOCKED.errno,
          })
        );
        const sendUnblockEmailHandler = jest.fn().mockReturnValueOnce({});
        render({
          beginSigninHandler,
          sendUnblockEmailHandler,
          canLinkAccountUid: MOCK_UID,
        });

        await enterPasswordAndSubmit();
        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledWith('/signin_unblock', {
            state: expect.objectContaining({ canLinkAccountUid: MOCK_UID }),
          });
        });
      });

      it.each([
        ['406', AuthUiErrors.REQUEST_BLOCKED, /blocked for security reasons/],
        ['429', AuthUiErrors.THROTTLED, /tried too many times/],
      ])(
        'shows a banner instead of the unblock flow for a WAF %s',
        async (_, authUiError, bannerText) => {
          const { error } = createBeginSigninResponseError({
            errno: authUiError.errno,
          });
          const beginSigninHandler = jest
            .fn()
            .mockReturnValueOnce({ error: { ...error, error: 'WAF blocked' } });
          const sendUnblockEmailHandler = jest.fn();
          render({ beginSigninHandler, sendUnblockEmailHandler });

          await enterPasswordAndSubmit();
          await waitFor(() => {
            expect(screen.getByText(bannerText)).toBeInTheDocument();
          });
          expect(sendUnblockEmailHandler).not.toHaveBeenCalled();
          expect(mockNavigate).not.toHaveBeenCalled();
        }
      );

      it('handles error on request to send unblock email', async () => {
        const beginSigninHandler = jest.fn().mockReturnValueOnce(
          createBeginSigninResponseError({
            errno: AuthUiErrors.THROTTLED.errno,
          })
        );
        const sendUnblockEmailHandler = jest
          .fn()
          .mockReturnValueOnce({ localizedErrorMessage: 'Some error' });
        render({ beginSigninHandler, sendUnblockEmailHandler });

        await enterPasswordAndSubmit();
        await waitFor(() => {
          expect(sendUnblockEmailHandler).toHaveBeenCalled();
          expect(mockNavigate).not.toHaveBeenCalled();
          expect(navigate).not.toHaveBeenCalled();
          expect(screen.getByText('Some error')).toBeInTheDocument();
        });
      });

      it('handles error due to hard bounce or email complaint', async () => {
        const beginSigninHandler = jest.fn().mockReturnValueOnce(
          createBeginSigninResponseError({
            errno: AuthUiErrors.EMAIL_HARD_BOUNCE.errno,
          })
        );
        render({ beginSigninHandler });

        await enterPasswordAndSubmit();
        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledWith('/signin_bounced');
        });
        expect(GleanMetrics.login.submit).toHaveBeenCalledTimes(1);
        expect(GleanMetrics.login.error).toHaveBeenCalledWith({
          event: { reason: AuthUiErrors.EMAIL_HARD_BOUNCE.message },
        });
        expect(GleanMetrics.login.error).toHaveBeenCalledTimes(1);
      });
    });

    it('does not fire login.alternativeAuthView (owned by SigninAlternativeAuthOptions)', () => {
      render({ hasPassword: true, hasLinkedAccount: true });
      expect(GleanMetrics.login.alternativeAuthView).not.toHaveBeenCalled();
    });
  });

  describe('with sessionToken', () => {
    it('renders as expected', () => {
      renderWithLocalizationProvider(
        <Subject sessionToken={MOCK_SESSION_TOKEN} />
      );

      expect(GleanMetrics.cachedLogin.view).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.cachedLogin.view).toHaveBeenCalledWith({
        event: { thirdPartyLinks: false },
      });
      signInHeaderRendered();
      avatarAndEmailRendered();
      screen.getByRole('button', { name: 'Sign in' });
      privacyAndTermsRendered();
      differentAccountLinkRendered();
      thirdPartyAuthNotRendered();
      expect(
        screen.queryByRole('link', { name: 'Forgot password?' })
      ).not.toBeInTheDocument();
      passwordInputNotRendered();
    });

    it('sends webchannel message if cached signin for service=relay when supportsKeysOptionalLogin is true', async () => {
      const fxaLoginSpy = jest.spyOn(firefox, 'fxaLogin');

      const integration = createMockSigninOAuthNativeIntegration({
        service: OAuthNativeServices.Relay,
        isSync: false,
      });
      render({
        integration,
        sessionToken: MOCK_SESSION_TOKEN,
        supportsKeysOptionalLogin: true,
      });
      await submit();
      await waitFor(() => {
        expect(fxaLoginSpy).toHaveBeenCalledWith({
          email: MOCK_EMAIL,
          sessionToken: MOCK_SESSION_TOKEN,
          uid: MOCK_UID,
          verified: true,
          services: { relay: {} },
        });
      });
    });

    describe('successful submission', () => {
      it('submits and emits metrics', async () => {
        const cachedSigninHandler = jest
          .fn()
          .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
        renderWithLocalizationProvider(
          <Subject
            sessionToken={MOCK_SESSION_TOKEN}
            {...{ cachedSigninHandler }}
          />
        );

        await submit();
        await waitFor(() => {
          expect(cachedSigninHandler).toHaveBeenCalledWith(MOCK_SESSION_TOKEN);
        });
        expect(GleanMetrics.cachedLogin.submit).toHaveBeenCalledTimes(1);
        expect(GleanMetrics.cachedLogin.success).toHaveBeenCalledTimes(1);
      });

      describe('OAuth integration', () => {
        let hardNavigateSpy: jest.SpyInstance;
        beforeEach(() => {
          hardNavigateSpy = jest
            .spyOn(utils, 'hardNavigate')
            .mockImplementation(() => {});
        });

        afterEach(() => {
          hardNavigateSpy.mockRestore();
        });

        it('passes isSignInWithThirdPartyAuth for cached Sync passwordless user', async () => {
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeSyncIntegration();
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: true,
            cachedSigninHandler,
          });

          await submit();
          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                isSignInWithThirdPartyAuth: true,
                handleFxaLogin: false,
                handleFxaOAuthLogin: false,
              })
            );
          });
          handleNavigationSpy.mockRestore();
        });

        it('allows navigation for cached Sync passwordless user on mobile', async () => {
          const ensureCanLinkSpy = jest
            .spyOn(SigninUtils, 'ensureCanLinkAcountOrRedirect')
            .mockResolvedValue(true);
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeSyncIntegration({
            isMobile: true,
          });
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: false,
            cachedSigninHandler,
          });

          await submit();
          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                performNavigation: true,
              })
            );
          });
          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('shows merge warning for cached Sync passwordless signin when user accepts', async () => {
          const ensureCanLinkSpy = jest
            .spyOn(SigninUtils, 'ensureCanLinkAcountOrRedirect')
            .mockResolvedValue(true);
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeSyncIntegration();
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: false,
            cachedSigninHandler,
          });

          await submit();

          await waitFor(() => {
            expect(ensureCanLinkSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                email: MOCK_EMAIL,
                uid: MOCK_UID,
              })
            );
          });

          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalled();
          });

          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('aborts cached Sync passwordless signin when user rejects merge', async () => {
          const ensureCanLinkSpy = jest
            .spyOn(SigninUtils, 'ensureCanLinkAcountOrRedirect')
            .mockResolvedValue(false);
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeSyncIntegration();
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: false,
            cachedSigninHandler,
          });

          await submit();

          await waitFor(() => {
            expect(ensureCanLinkSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                email: MOCK_EMAIL,
                uid: MOCK_UID,
              })
            );
          });

          // Should NOT call handleNavigation when user rejects merge
          expect(handleNavigationSpy).not.toHaveBeenCalled();

          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('skips merge check for cached Sync signin with linked account', async () => {
          const ensureCanLinkSpy = jest.spyOn(
            SigninUtils,
            'ensureCanLinkAcountOrRedirect'
          );
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeSyncIntegration();
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: true,
            cachedSigninHandler,
          });

          await submit();

          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalled();
          });

          // Should NOT call ensureCanLinkAcountOrRedirect when hasLinkedAccount is true
          expect(ensureCanLinkSpy).not.toHaveBeenCalled();

          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('skips merge check for non-Sync cached passwordless signin', async () => {
          const ensureCanLinkSpy = jest.spyOn(
            SigninUtils,
            'ensureCanLinkAcountOrRedirect'
          );
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthIntegration(); // Non-Sync integration
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: false,
            cachedSigninHandler,
          });

          await submit();

          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalled();
          });

          // Should NOT call ensureCanLinkAcountOrRedirect for non-Sync integrations
          expect(ensureCanLinkSpy).not.toHaveBeenCalled();

          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('shows merge warning for cached Firefox non-Sync (Relay) passwordless signin when user accepts', async () => {
          const ensureCanLinkSpy = jest
            .spyOn(SigninUtils, 'ensureCanLinkAcountOrRedirect')
            .mockResolvedValue(true);
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeIntegration({
            isSync: false,
            service: OAuthNativeServices.Relay,
          });
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: false,
            cachedSigninHandler,
          });

          await submit();

          await waitFor(() => {
            expect(ensureCanLinkSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                email: MOCK_EMAIL,
                uid: MOCK_UID,
              })
            );
          });

          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalled();
          });

          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('skips merge check for cached Firefox non-Sync signin with linked account', async () => {
          const ensureCanLinkSpy = jest.spyOn(
            SigninUtils,
            'ensureCanLinkAcountOrRedirect'
          );
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeIntegration({
            isSync: false,
            service: OAuthNativeServices.Relay,
          });
          render({
            integration,
            sessionToken: MOCK_SESSION_TOKEN,
            hasPassword: false,
            hasLinkedAccount: true,
            cachedSigninHandler,
          });

          await submit();

          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalled();
          });

          // Should NOT call ensureCanLinkAcountOrRedirect when hasLinkedAccount is true
          expect(ensureCanLinkSpy).not.toHaveBeenCalled();

          ensureCanLinkSpy.mockRestore();
          handleNavigationSpy.mockRestore();
        });

        it('navigates to OAuth redirect', async () => {
          const cachedSigninHandler = jest
            .fn()
            .mockReturnValueOnce(CACHED_SIGNIN_HANDLER_RESPONSE);
          const finishOAuthFlowHandler = jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthIntegration();
          render({
            cachedSigninHandler,
            integration,
            finishOAuthFlowHandler,
          });

          await enterPasswordAndSubmit();
          await waitFor(() => {
            expect(hardNavigateSpy).toHaveBeenCalledWith(
              'someUri',
              undefined,
              undefined,
              true
            );
          });
        });

        it('does not navigate when integration isFirefoxMobileClient and the sign-in is verified', async () => {
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const finishOAuthFlowHandler = jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeIntegration({
            isMobile: true,
          });
          render({
            beginSigninHandler: jest.fn().mockReturnValue(
              createBeginSigninResponse({
                emailVerified: true,
                sessionVerified: true,
              })
            ),
            integration,
            finishOAuthFlowHandler,
            sessionToken: MOCK_SESSION_TOKEN,
          });

          enterPasswordAndSubmit();
          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                performNavigation: false,
              })
            );
          });
          handleNavigationSpy.mockRestore();
        });

        it('still navigates if integration isFirefoxMobileClient and the sign-in is not verified', async () => {
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const finishOAuthFlowHandler = jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthNativeIntegration({
            isMobile: true,
          });
          render({
            beginSigninHandler: jest.fn().mockReturnValue(
              createBeginSigninResponse({
                emailVerified: false,
                sessionVerified: false,
              })
            ),
            integration,
            finishOAuthFlowHandler,
            sessionToken: MOCK_SESSION_TOKEN,
          });

          enterPasswordAndSubmit();
          await waitFor(() => {
            expect(handleNavigationSpy).toHaveBeenCalledWith(
              expect.objectContaining({
                performNavigation: true,
              })
            );
          });
          handleNavigationSpy.mockRestore();
        });

        it('correctly provides isServiceWithEmailVerification to handleNavigation when client is in servicesWithEmailVerification', async () => {
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const finishOAuthFlowHandler = jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthIntegration({
            clientId: '123456',
          });
          render({
            beginSigninHandler: jest.fn().mockReturnValue(
              createBeginSigninResponse({
                emailVerified: true,
                sessionVerified: false,
              })
            ),
            integration,
            finishOAuthFlowHandler,
          });

          await enterPasswordAndSubmit();
          expect(handleNavigationSpy).toHaveBeenCalledWith(
            expect.objectContaining({
              isServiceWithEmailVerification: true,
            })
          );

          handleNavigationSpy.mockRestore();
        });

        it('correctly provides isServiceWithEmailVerification to handleNavigation when client is not in servicesWithEmailVerification', async () => {
          const handleNavigationSpy = jest.spyOn(
            SigninUtils,
            'handleNavigation'
          );
          const finishOAuthFlowHandler = jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
          const integration = createMockSigninOAuthIntegration({
            clientId: '654321',
          });
          render({
            beginSigninHandler: jest.fn().mockReturnValue(
              createBeginSigninResponse({
                emailVerified: true,
                sessionVerified: false,
              })
            ),
            integration,
            finishOAuthFlowHandler,
          });

          await enterPasswordAndSubmit();
          expect(handleNavigationSpy).toHaveBeenCalledWith(
            expect.objectContaining({
              isServiceWithEmailVerification: false,
            })
          );

          handleNavigationSpy.mockRestore();
        });

        it('handles error due to TOTP required or insufficent ARC value', async () => {
          const signinResponse = createBeginSigninResponse();
          const beginSigninHandler = jest
            .fn()
            .mockReturnValueOnce(signinResponse);
          const finishOAuthFlowHandler = jest
            .fn()
            .mockImplementationOnce(() => ({
              error: AuthUiErrors.TOTP_REQUIRED,
            }));
          const integration = createMockSigninOAuthIntegration();
          render({ finishOAuthFlowHandler, integration, beginSigninHandler });

          await enterPasswordAndSubmit();
          await waitFor(() => {
            expect(GleanMetrics.login.submit).toHaveBeenCalledTimes(1);
          });
          expect(GleanMetrics.login.error).toHaveBeenCalledWith({
            event: { reason: AuthUiErrors.TOTP_REQUIRED.message },
          });
          expect(GleanMetrics.login.error).toHaveBeenCalledTimes(1);

          expect(navigate).toHaveBeenCalledWith('/inline_totp_setup', {
            replace: true,
            state: {
              email: MOCK_EMAIL,
              keyFetchToken: signinResponse.data.signIn.keyFetchToken,
              sessionToken: signinResponse.data.signIn.sessionToken,
              uid: signinResponse.data.signIn.uid,
              unwrapBKey: signinResponse.data.unwrapBKey,
              verificationMethod: signinResponse.data.signIn.verificationMethod,
              verificationReason: signinResponse.data.signIn.verificationReason,
              emailVerified: signinResponse.data.signIn.emailVerified,
              sessionVerified: signinResponse.data.signIn.sessionVerified,
            },
          });
        });

        it('navigates to /inline_totp_setup when RP requires two-step auth and session is verified', async () => {
          const signinResponse = createBeginSigninResponse({
            emailVerified: true,
            sessionVerified: true,
          });
          const beginSigninHandler = jest
            .fn()
            .mockReturnValueOnce(signinResponse);
          const finishOAuthFlowHandler = jest
            .fn()
            .mockImplementationOnce(() => ({
              error: AuthUiErrors.TOTP_REQUIRED,
            }));
          const integration = createMockSigninOAuthIntegration();
          // Make the RP explicitly request AAL2
          (integration.wantsTwoStepAuthentication as unknown as
            | jest.Mock
            | undefined) = undefined;
          integration.wantsTwoStepAuthentication = () => true;

          render({ finishOAuthFlowHandler, integration, beginSigninHandler });

          await enterPasswordAndSubmit();
          await waitFor(() => {
            expect(navigate).toHaveBeenCalledWith('/inline_totp_setup', {
              replace: true,
              state: {
                email: MOCK_EMAIL,
                keyFetchToken: signinResponse.data.signIn.keyFetchToken,
                sessionToken: signinResponse.data.signIn.sessionToken,
                uid: signinResponse.data.signIn.uid,
                unwrapBKey: signinResponse.data.unwrapBKey,
                verificationMethod:
                  signinResponse.data.signIn.verificationMethod,
                verificationReason:
                  signinResponse.data.signIn.verificationReason,
                emailVerified: signinResponse.data.signIn.emailVerified,
                sessionVerified: signinResponse.data.signIn.sessionVerified,
              },
            });
          });
        });
      });
    });

    describe('errored submission', () => {
      it('displays other errors', async () => {
        const unexpectedError = AuthUiErrors.UNEXPECTED_ERROR;
        const cachedSigninHandler = jest.fn().mockReturnValueOnce(
          createCachedSigninResponseError({
            errno: unexpectedError.errno,
          })
        );
        renderWithLocalizationProvider(
          <Subject
            sessionToken={MOCK_SESSION_TOKEN}
            {...{ cachedSigninHandler }}
          />
        );

        await submit();
        await waitFor(() => {
          screen.getByText(unexpectedError.message);
          passwordInputNotRendered();
        });
      });
    });

    describe('UI simplification for cached users', () => {
      it('hides OAuth buttons for cached users', () => {
        renderWithLocalizationProvider(
          <Subject sessionToken={MOCK_SESSION_TOKEN} />
        );

        thirdPartyAuthNotRendered();
      });

      it('hides forgot password link for cached users', () => {
        renderWithLocalizationProvider(
          <Subject sessionToken={MOCK_SESSION_TOKEN} />
        );

        expect(
          screen.queryByRole('link', { name: 'Forgot password?' })
        ).not.toBeInTheDocument();
      });

      it('hides "use a different account" link when signed into Firefox desktop with a service', () => {
        const integration = createMockSigninOAuthNativeSyncIntegration();
        renderWithLocalizationProvider(
          <Subject
            integration={integration}
            sessionToken={MOCK_SESSION_TOKEN}
            hasBrowserAccount={true}
          />
        );

        expect(
          screen.queryByRole('link', { name: 'Use a different account' })
        ).not.toBeInTheDocument();
      });

      it('hides "use a different account" link when signed into Firefox mobile with a service (cached view via keys_optional)', () => {
        const integration = createMockSigninOAuthNativeIntegration({
          service: OAuthNativeServices.Vpn,
          isSync: false,
          isMobile: true,
        });
        renderWithLocalizationProvider(
          <Subject
            integration={integration}
            sessionToken={MOCK_SESSION_TOKEN}
            hasBrowserAccount={true}
            supportsKeysOptionalLogin={true}
          />
        );

        expect(
          screen.queryByRole('link', { name: 'Use a different account' })
        ).not.toBeInTheDocument();
      });

      it('shows "use a different account" link when not signed into Firefox', () => {
        renderWithLocalizationProvider(
          <Subject sessionToken={MOCK_SESSION_TOKEN} />
        );

        expect(
          screen.getByRole('link', { name: 'Use a different account' })
        ).toBeInTheDocument();
      });

      it('shows cached signin button for passwordless accounts', () => {
        renderWithLocalizationProvider(
          <Subject
            sessionToken={MOCK_SESSION_TOKEN}
            hasPassword={false}
            hasLinkedAccount={true}
          />
        );

        // Sign in button should be visible for passwordless cached users
        expect(
          screen.getByRole('button', { name: 'Sign in' })
        ).toBeInTheDocument();
      });

      it('emits correct Glean metrics for cached signin with hidden OAuth', () => {
        renderWithLocalizationProvider(
          <Subject sessionToken={MOCK_SESSION_TOKEN} />
        );

        expect(GleanMetrics.cachedLogin.view).toHaveBeenCalledWith({
          event: { thirdPartyLinks: false },
        });
      });
    });
  });

  describe('hardNavigate', () => {
    let hardNavigateSpy: jest.SpyInstance;

    beforeEach(() => {
      hardNavigateSpy = jest
        .spyOn(utils, 'hardNavigate')
        .mockImplementation(() => {});
    });
    afterEach(() => {
      hardNavigateSpy.mockRestore();
    });

    it('allows users to use a different account', async () => {
      render();

      await waitFor(() => {
        fireEvent.click(
          screen.getByRole('link', {
            name: 'Use a different account',
          })
        );
      });
      await waitFor(() => {
        expect(GleanMetrics.login.diffAccountLinkClick).toHaveBeenCalledTimes(
          1
        );
      });
      expect(mockNavigate).toHaveBeenCalledWith('/?', {
        state: { prefillEmail: MOCK_EMAIL },
      });
    });
  });

  describe('snapshots - CMS', () => {
    const cmsProps = {
      cmsInfo: MOCK_CMS_INFO,
    };

    beforeEach(() => {
      HTMLFormElement.prototype.submit = jest.fn();
    });

    it('sets the shared page title from CMS', () => {
      // Ensure pageTitle is not available on SigninPage, cast to type
      // to allow undefined
      (cmsProps.cmsInfo as RelierCmsInfo).SigninPage!.pageTitle = undefined;
      render({ integration: createMockSigninWebIntegration(cmsProps) });

      expect(document.title).toBe(
        `${cmsProps.cmsInfo.shared.pageTitle} – Mozilla accounts`
      );
    });

    it('sets the localized page title without CMS', () => {
      render({ integration: createMockSigninWebIntegration() });

      expect(document.title).toBe('Enter your password – Mozilla accounts');
    });

    it('renders CardHeader with CMS content when password is needed', () => {
      // This path: isPasswordNeededRef.current && hasPassword === true
      // Renders CardHeader with CMS headline and description
      const props = {
        integration: createMockSigninWebIntegration(cmsProps),
        hasPassword: true,
        sessionToken: undefined,
      };

      render(props);

      // grab the parent element because searching by our test
      // description only returns the <p> tag. Other elements
      // we care about are siblings to the tag.
      const card = screen.getByText(
        cmsProps.cmsInfo.SigninPage.description
      ).parentElement!;

      const cmsLogo = within(card).getByRole('img', {
        name: cmsProps.cmsInfo.shared.logoAltText,
      });
      const cmsHeadline = within(card).getByRole('heading', {
        name: cmsProps.cmsInfo.SigninPage.headline,
      });
      const cmsDescription = within(card).getByText(
        cmsProps.cmsInfo.SigninPage.description
      );

      expect(cmsLogo).toMatchSnapshot('cms logo');
      expect(cmsHeadline).toMatchSnapshot('cms headline');
      expect(cmsDescription).toMatchSnapshot('cms description');
    });

    it('renders the CMS-styled submit button', () => {
      render({ integration: createMockSigninWebIntegration(cmsProps) });

      const submitButton = screen.getByRole('button', {
        name: cmsProps.cmsInfo.SigninPage.primaryButtonText,
      });

      expect(submitButton).toMatchSnapshot();
    });

    it('renders AppLayout with CMS header logo', () => {
      render({ integration: createMockSigninWebIntegration(cmsProps) });

      const headerLogo = screen.getByRole('img', {
        name: cmsProps.cmsInfo.shared.headerLogoAltText,
      });

      expect(headerLogo).toMatchSnapshot();
    });

    it('renders additional accessibility info from CMS', () => {
      render({ integration: createMockSigninWebIntegration(cmsProps) });

      const additionalInfo = screen.getByText(
        cmsProps.cmsInfo.shared.additionalAccessibilityInfo
      );

      expect(additionalInfo).toBeInTheDocument();
    });

    describe('activePageCms resolution', () => {
      const cachedCmsInfo: RelierCmsInfo = {
        ...MOCK_CMS_INFO,
        SigninCachedPage: {
          headline: 'Welcome back',
          description: 'Continue to your Mozilla account',
          primaryButtonText: 'Continue',
          pageTitle: 'Welcome back',
        },
      };

      it('cached user sees SigninCachedPage CMS content', () => {
        render({
          integration: createMockSigninWebIntegration({
            cmsInfo: cachedCmsInfo,
          }),
          sessionToken: MOCK_SESSION_TOKEN,
          hasPassword: true,
        });

        expect(
          screen.getByRole('heading', { name: 'Welcome back' })
        ).toBeInTheDocument();
        expect(
          screen.getByText('Continue to your Mozilla account')
        ).toBeInTheDocument();
      });

      it('cached user sees SigninCachedPage button text', () => {
        render({
          integration: createMockSigninWebIntegration({
            cmsInfo: cachedCmsInfo,
          }),
          sessionToken: MOCK_SESSION_TOKEN,
          hasPassword: true,
        });

        expect(
          screen.getByRole('button', { name: 'Continue' })
        ).toBeInTheDocument();
      });

      it('cached user falls back to default when SigninCachedPage is not set', () => {
        render({
          integration: createMockSigninWebIntegration(cmsProps),
          sessionToken: MOCK_SESSION_TOKEN,
          hasPassword: true,
        });

        expect(
          screen.queryByRole('heading', {
            name: cmsProps.cmsInfo.SigninPage.headline,
          })
        ).not.toBeInTheDocument();
        expect(
          screen.getByRole('heading', { name: 'Sign in' })
        ).toBeInTheDocument();
      });

      it('non-cached user uses SigninPage CMS even when SigninCachedPage is set', () => {
        render({
          integration: createMockSigninWebIntegration({
            cmsInfo: cachedCmsInfo,
          }),
          hasPassword: true,
          sessionToken: undefined,
        });

        expect(
          screen.getByRole('heading', {
            name: cachedCmsInfo.SigninPage?.headline,
          })
        ).toBeInTheDocument();
        expect(
          screen.queryByRole('heading', { name: 'Welcome back' })
        ).not.toBeInTheDocument();
      });

      it('signed-into-Firefox cached signin uses SigninCachedPage CMS content', () => {
        render({
          integration: createMockSigninOAuthNativeIntegration({
            service: OAuthNativeServices.Vpn,
            isSync: false,
            cmsInfo: cachedCmsInfo,
          }),
          isSignedIntoFirefox: true,
          hasBrowserAccount: true,
          supportsKeysOptionalLogin: true,
          sessionToken: MOCK_SESSION_TOKEN,
          hasPassword: true,
        });

        expect(
          screen.getByRole('heading', { name: 'Welcome back' })
        ).toBeInTheDocument();
      });
    });
  });

  describe('error message collisions', () => {
    // The mock auth client has no passkey methods, so the hook surfaces its
    // generic error banner.
    const passkeyError =
      'Something went wrong. Try again or choose another sign-in method.';
    const bannerError = 'Banner error';
    const tooltipError = 'Valid password required';

    const clickPasskey = () =>
      user.click(screen.getByRole('button', { name: 'Sign in with passkey' }));

    beforeEach(() => {
      (isWebAuthnSupported as jest.Mock).mockReturnValue(true);
      jest.spyOn(utils, 'hardNavigate').mockImplementation(() => {});
    });

    it('clears the passkey error when the password form is submitted', async () => {
      render({ hasPasskey: true });

      await clickPasskey();
      await screen.findByText(passkeyError);

      await enterPasswordAndSubmit();

      await waitFor(() =>
        expect(screen.queryByText(passkeyError)).not.toBeInTheDocument()
      );
    });

    it('clears the passkey error when Google sign-in is clicked', async () => {
      render({ hasPasskey: true });

      await clickPasskey();
      await screen.findByText(passkeyError);

      await user.click(
        screen.getByRole('button', { name: /Continue with Google/ })
      );

      await waitFor(() =>
        expect(screen.queryByText(passkeyError)).not.toBeInTheDocument()
      );
    });

    it('clears banner and tooltip errors when the passkey button is clicked', async () => {
      render({
        hasPasskey: true,
        localizedErrorFromLocationState: bannerError,
      });

      // An empty password sets the tooltip error.
      await submit();
      await screen.findByText(tooltipError);

      await clickPasskey();

      await waitFor(() =>
        expect(screen.queryByText(bannerError)).not.toBeInTheDocument()
      );
      expect(screen.queryByText(tooltipError)).not.toBeInTheDocument();
    });

    it('clears banner and tooltip errors when Apple sign-in is clicked', async () => {
      render({
        hasPasskey: true,
        localizedErrorFromLocationState: bannerError,
      });

      await submit();
      await screen.findByText(tooltipError);

      await user.click(
        screen.getByRole('button', { name: /Continue with Apple/ })
      );

      await waitFor(() =>
        expect(screen.queryByText(bannerError)).not.toBeInTheDocument()
      );
      expect(screen.queryByText(tooltipError)).not.toBeInTheDocument();
    });
  });
});
