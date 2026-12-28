/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as ReactUtils from 'fxa-react/lib/utils';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider'; // import { getFtlBundle, testAllL10n } from 'fxa-react/lib/test-utils';
// import { FluentBundle } from '@fluent/bundle';
import { usePageViewEvent } from '../../../lib/metrics';
import AuthClient from 'fxa-auth-client/browser';
import {
  getAccountData,
  getCurrentAccountUid,
  setCurrentAccountUid,
  updateAccountData,
} from '../../../lib/account-storage';
import GleanMetrics from '../../../lib/glean';
import { MemoryRouter } from 'react-router';
import { viewName } from '.';
import { mockAppContext, mockSession } from '../../../models/mocks';
import { REACT_ENTRYPOINT } from '../../../constants';
import { Session, AppContext } from '../../../models';
import { SigninTokenCodeProps } from './interfaces';
import {
  createMockSigninLocationState,
  createOAuthNativeIntegration,
  Subject,
} from './mocks';
import { MOCK_SIGNUP_CODE } from '../../Signup/ConfirmSignupCode/mocks';
import {
  MOCK_CMS_INFO,
  MOCK_EMAIL,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
} from '../../mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import {
  createMockSigninOAuthIntegration,
  createMockSigninOAuthNativeSyncIntegration,
  createMockSigninWebIntegration,
} from '../mocks';
import VerificationReasons from '../../../constants/verification-reasons';

import { SigninOAuthIntegration } from '../interfaces';
import * as SigninUtils from '../utils';

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
}));
jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    loginConfirmation: {
      view: jest.fn(),
      submit: jest.fn(),
      success: jest.fn(),
    },
    isDone: jest.fn(),
  },
}));

function applyDefaultMocks() {
  jest.resetAllMocks();
  jest.restoreAllMocks();

  mockReactUtilsModule();
}

const mockNavigate = jest.fn();
jest.mock('react-router', () => {
  return {
    __esModule: true,
    ...jest.requireActual('react-router'),
    useNavigate: () => mockNavigate,
    useLocation: () => () => {},
  };
});

let session: Session;
function render(
  props: Partial<SigninTokenCodeProps> & {
    verificationReason?: VerificationReasons;
  } = {}
) {
  if (!props.integration) {
    props.integration =
      createMockSigninWebIntegration() as SigninOAuthIntegration;
  }
  renderWithLocalizationProvider(
    <MemoryRouter>
      <AppContext.Provider value={mockAppContext({ session })}>
        <Subject {...props} />
      </AppContext.Provider>
    </MemoryRouter>
  );
}

function mockReactUtilsModule() {
  jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
}

describe('SigninTokenCode page', () => {
  beforeEach(() => {
    applyDefaultMocks();
    session = {
      verifySession: jest.fn().mockResolvedValue(true),
      sendVerificationCode: jest.fn().mockResolvedValue(true),
    } as unknown as Session;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // TODO: enable l10n tests when they've been updated to handle embedded tags in ftl strings
  // TODO: in FXA-6461
  // let bundle: FluentBundle;
  // beforeAll(async () => {
  //   bundle = await getFtlBundle('settings');
  // });

  it('renders as expected', () => {
    render();
    // testAllL10n(screen, bundle);

    const headingEl = screen.getByRole('heading', { level: 1 });
    expect(headingEl).toHaveTextContent(
      'Enter confirmation code for your Mozilla account'
    );
    screen.getByText(
      (_, element) =>
        element?.tagName === 'P' &&
        element?.textContent ===
          `Enter the code that was sent to ${MOCK_EMAIL} within 5 minutes.`
    );
    screen.getByLabelText('Enter 6-digit code');
    screen.getByRole('button', { name: 'Confirm' });
    screen.getByRole('button', { name: 'Email new code.' });

    // initially hidden
    expect(screen.queryByRole('Code expired?')).not.toBeInTheDocument();
  });

  it('renders additional accessibility info from CMS', () => {
    const mockIntegrationWithCms = createOAuthNativeIntegration(
      true,
      MOCK_CMS_INFO
    );
    render({ integration: mockIntegrationWithCms });
    expect(
      screen.getByText(MOCK_CMS_INFO.shared.additionalAccessibilityInfo)
    ).toBeInTheDocument();
  });

  it('renders the CMS headline when provided', () => {
    render({
      integration: createOAuthNativeIntegration(true, MOCK_CMS_INFO),
    });
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: MOCK_CMS_INFO.SigninTokenCodePage.headline,
      })
    ).toBeInTheDocument();
  });

  it('emits a metrics event on render', () => {
    render();
    expect(usePageViewEvent).toHaveBeenCalledWith(viewName, REACT_ENTRYPOINT);
    expect(GleanMetrics.loginConfirmation.view).toHaveBeenCalledTimes(1);
  });

  describe('when another tab made a different account current', () => {
    const OTHER_UID = 'other-uid';
    const UNVERIFIED = { verified: false, sessionVerified: false };
    const authClient = {
      sessionVerifyCode: jest.fn(),
      sessionResendVerifyCode: jest.fn(),
    };

    beforeEach(() => {
      authClient.sessionVerifyCode.mockResolvedValue({});
      authClient.sessionResendVerifyCode.mockResolvedValue({});
      session = new Session(authClient as unknown as AuthClient);
      updateAccountData(
        { sessionToken: MOCK_SESSION_TOKEN, ...UNVERIFIED },
        MOCK_UID
      );
      updateAccountData(
        { sessionToken: 'other-token', ...UNVERIFIED },
        OTHER_UID
      );
      setCurrentAccountUid(OTHER_UID);
    });

    afterEach(() => localStorage.clear());

    it('confirms the account that the page shows', async () => {
      const user = userEvent.setup();
      render();
      await user.type(
        screen.getByLabelText('Enter 6-digit code'),
        MOCK_SIGNUP_CODE
      );
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await waitFor(() => expect(getCurrentAccountUid()).toBe(MOCK_UID));
      expect(authClient.sessionVerifyCode).toHaveBeenCalledWith(
        MOCK_SESSION_TOKEN,
        MOCK_SIGNUP_CODE,
        {}
      );
      expect(getAccountData(MOCK_UID)).toMatchObject({
        verified: true,
        sessionVerified: true,
      });
      expect(getAccountData(OTHER_UID)).toMatchObject(UNVERIFIED);
    });

    it('keeps the current account when the code is rejected', async () => {
      authClient.sessionVerifyCode.mockRejectedValue(
        AuthUiErrors.INVALID_EXPIRED_OTP_CODE
      );
      const user = userEvent.setup();
      render();
      await user.type(
        screen.getByLabelText('Enter 6-digit code'),
        MOCK_SIGNUP_CODE
      );
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      await screen.findByText('Invalid or expired confirmation code');
      expect(getCurrentAccountUid()).toBe(OTHER_UID);
      expect(getAccountData(MOCK_UID)).toMatchObject(UNVERIFIED);
    });

    it('resends the code to the account that the page shows', async () => {
      const user = userEvent.setup();
      render();
      await user.click(screen.getByRole('button', { name: 'Email new code.' }));

      await waitFor(() =>
        expect(authClient.sessionResendVerifyCode).toHaveBeenCalledWith(
          MOCK_SESSION_TOKEN
        )
      );
    });
  });

  describe('handleResendCode submission', () => {
    async function renderAndResend() {
      render();
      await waitFor(() => {
        screen.getByText('Code expired?');
      });
      fireEvent.click(screen.getByRole('button', { name: 'Email new code.' }));
      await waitFor(() => {
        expect(session.sendVerificationCode).toHaveBeenCalled();
      });
    }
    it('on success, renders banner', async () => {
      session = mockSession();
      await renderAndResend();
      await screen.findByText(/A new code was sent to your email./);
    });
    it('on throttled error, renders banner with throttled message', async () => {
      session = {
        sendVerificationCode: jest
          .fn()
          .mockRejectedValue(AuthUiErrors.THROTTLED),
      } as unknown as Session;
      await renderAndResend();
      await screen.findByText(
        'You’ve tried too many times. Please try again later.'
      );
    });

    it('on throttled resend, disables the submit button', async () => {
      session = {
        sendVerificationCode: jest
          .fn()
          .mockRejectedValue({ ...AuthUiErrors.THROTTLED, retryAfter: 60_000 }),
      } as unknown as Session;
      render();

      // Enter a valid code so the submit button is enabled absent throttling;
      // this isolates the throttle disable from the empty-input disable.
      const user = userEvent.setup();
      await user.type(
        screen.getByLabelText('Enter 6-digit code'),
        MOCK_SIGNUP_CODE
      );
      expect(screen.getByRole('button', { name: 'Confirm' })).toBeEnabled();

      fireEvent.click(screen.getByRole('button', { name: 'Email new code.' }));
      await waitFor(() => {
        expect(session.sendVerificationCode).toHaveBeenCalled();
      });

      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
      });
    });
    it('on other error, renders banner with expected default error message', async () => {
      session = {
        sendVerificationCode: jest.fn().mockRejectedValue(new Error()),
      } as unknown as Session;
      await renderAndResend();
      await screen.findByText(
        'Something went wrong. A new code could not be sent.'
      );
    });

    it('shows countdown timer after successful resend', async () => {
      jest.useFakeTimers();
      session = mockSession();
      render();
      await waitFor(() => {
        screen.getByText('Code expired?');
      });

      const resendButton = screen.getByRole('button', {
        name: 'Email new code.',
      });
      fireEvent.click(resendButton);

      await waitFor(() => {
        expect(session.sendVerificationCode).toHaveBeenCalled();
      });

      // Countdown button should appear and be disabled
      const resendButtonAfter = await waitFor(() => {
        const button = screen.getByRole('button', {
          name: /Email new code in/,
        });
        expect(button).toBeDisabled();
        return button;
      });

      expect(resendButtonAfter.textContent).toMatch(/\d+/);

      jest.useRealTimers();
    });
  });

  describe('onSubmit code submission', () => {
    async function submit() {
      const button = screen.getByRole('button', { name: 'Confirm' });
      expect(button).toBeEnabled();
      await userEvent.click(button);
    }
    async function submitCode(code = MOCK_SIGNUP_CODE) {
      const user = userEvent.setup();
      const input = screen.getByLabelText('Enter 6-digit code');
      await user.type(input, code);
      await submit();
    }
    describe('does not submit and displays tooltip', () => {
      beforeEach(() => {
        render();
      });
      it('if no input', async () => {
        const button = screen.getByRole('button', { name: 'Confirm' });
        expect(button).toBeDisabled();

        // Button should be disabled, so clicking it should not trigger submission
        fireEvent.click(button);
        expect(session.verifySession).not.toHaveBeenCalled();
        expect(GleanMetrics.loginConfirmation.submit).not.toHaveBeenCalled();
      });
      // Note, we don't have a test for more than 6 because the input doesn't allow this
      it('if input length is less than 6', async () => {
        // whitespace should get trimmed, so this should be a length of 5
        const user = userEvent.setup();
        const input = screen.getByLabelText('Enter 6-digit code');
        await user.type(input, '12345 ');

        const button = screen.getByRole('button', { name: 'Confirm' });
        expect(button).toBeDisabled();

        // Button should be disabled, so clicking it should not trigger submission
        fireEvent.click(button);
        expect(session.verifySession).not.toHaveBeenCalled();
        expect(GleanMetrics.loginConfirmation.submit).not.toHaveBeenCalled();
      });
      it('if input is not numeric', async () => {
        const user = userEvent.setup();
        const input = screen.getByLabelText('Enter 6-digit code');
        await user.type(input, '1234z5');

        const button = screen.getByRole('button', { name: 'Confirm' });
        expect(button).toBeDisabled();

        // Button should be disabled, so clicking it should not trigger submission
        fireEvent.click(button);
        expect(session.verifySession).not.toHaveBeenCalled();
        expect(GleanMetrics.loginConfirmation.submit).not.toHaveBeenCalled();
      });
      it('if input is scientific notation', async () => {
        const user = userEvent.setup();
        const input = screen.getByLabelText('Enter 6-digit code');
        await user.type(input, '100e10');

        const button = screen.getByRole('button', { name: 'Confirm' });
        expect(button).toBeDisabled();

        // Button should be disabled, so clicking it should not trigger submission
        fireEvent.click(button);
        expect(session.verifySession).not.toHaveBeenCalled();
        expect(GleanMetrics.loginConfirmation.submit).not.toHaveBeenCalled();
      });
    });
    it('on throttled error, renders banner with throttled message', async () => {
      session = {
        verifySession: jest.fn().mockRejectedValue(AuthUiErrors.THROTTLED),
      } as unknown as Session;
      render();
      await submitCode();
      await screen.findByText(
        'You’ve tried too many times. Please try again later.'
      );
      expect(GleanMetrics.loginConfirmation.submit).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.loginConfirmation.success).not.toHaveBeenCalled();
    });

    it('on throttled submit with retryAfter, disables both buttons', async () => {
      session = {
        verifySession: jest
          .fn()
          .mockRejectedValue({ ...AuthUiErrors.THROTTLED, retryAfter: 60_000 }),
      } as unknown as Session;
      render();
      await submitCode();

      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
      });
      expect(
        screen.getByRole('button', { name: 'Email new code.' })
      ).toBeDisabled();
    });
    it('on other error, renders expected default error message in the error banner', async () => {
      session = {
        verifySession: jest
          .fn()
          .mockRejectedValue(AuthUiErrors.INVALID_EXPIRED_OTP_CODE),
      } as unknown as Session;
      render();
      await submitCode();
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Invalid or expired confirmation code'
      );
      expect(GleanMetrics.loginConfirmation.submit).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.loginConfirmation.success).not.toHaveBeenCalled();
    });

    describe('on success', () => {
      let hardNavigateSpy: jest.SpyInstance;
      beforeEach(() => {
        hardNavigateSpy = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementation(() => {});
      });
      afterEach(() => {
        hardNavigateSpy.mockRestore();
      });

      async function expectSuccessGleanEvents() {
        await waitFor(() => {
          expect(GleanMetrics.loginConfirmation.submit).toHaveBeenCalledTimes(
            1
          );
        });
        expect(GleanMetrics.loginConfirmation.success).toHaveBeenCalledTimes(1);
        expect(GleanMetrics.isDone).toHaveBeenCalledTimes(1);
      }
      it('default behavior', async () => {
        const mockOnSessionVerified = jest.fn().mockResolvedValue(true);
        session = mockSession();
        render({
          onSessionVerified: mockOnSessionVerified,
        });
        await submitCode();

        await expectSuccessGleanEvents();
        expect(mockOnSessionVerified).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith('/settings', {
          replace: false,
        });
      });
      it('when verificationReason is a force password change', async () => {
        session = mockSession();
        const verificationReason = VerificationReasons.CHANGE_PASSWORD;
        render({ verificationReason });
        await submitCode();

        await expectSuccessGleanEvents();
        expect(mockNavigate).toHaveBeenCalledWith(
          '/post_verify/password/force_password_change'
        );
        expect(hardNavigateSpy).not.toHaveBeenCalled();
      });
      // it('with sync integration', () => {
      //   // TODO in FXA-9059 sync v3 desktop integration
      // });
      it('with OAuth integration', async () => {
        session = mockSession();
        const finishOAuthFlowHandler = jest
          .fn()
          .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
        const integration = createMockSigninOAuthIntegration();
        const hardNavigate = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementation(() => {});

        render({ finishOAuthFlowHandler, integration });
        await submitCode();
        await expectSuccessGleanEvents();
        await waitFor(() => {
          expect(hardNavigate).toHaveBeenCalledWith(
            'someUri',
            undefined,
            undefined,
            true
          );
        });
      });

      it('does not navigate if integration isFirefoxMobileClient', async () => {
        const handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
        session = mockSession();
        const finishOAuthFlowHandler = jest
          .fn()
          .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
        const integration = createMockSigninOAuthNativeSyncIntegration({
          isMobile: true,
        });
        render({
          finishOAuthFlowHandler,
          integration,
        });
        await submitCode();
        await waitFor(() => {
          expect(handleNavigationSpy).toHaveBeenCalledWith(
            expect.objectContaining({
              performNavigation: false,
            })
          );
        });
      });

      // Keeps /pair's cad_firefox.choice_view reason accurate when this page is
      // reached with an OTP session via the unverified_session OAuth error
      // branch, matching the other post-2FA pages.
      it('forwards isPasswordlessOtpSignin to handleNavigation for an OTP sign-in', async () => {
        const handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
        session = mockSession();
        const integration = createMockSigninOAuthNativeSyncIntegration();
        render({
          finishOAuthFlowHandler: jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
          integration,
          signinState: {
            ...createMockSigninLocationState(integration.wantsKeys()),
            isPasswordlessOtpSignin: true,
          },
        });
        await submitCode();
        await waitFor(() => {
          expect(handleNavigationSpy).toHaveBeenCalledWith(
            expect.objectContaining({ isPasswordlessOtpSignin: true })
          );
        });
      });

      it('sends a passwordless Sync session to set a password instead of finishing OAuth', async () => {
        session = mockSession();
        const finishOAuthFlowHandler = jest.fn();
        const integration = createMockSigninOAuthNativeSyncIntegration();
        render({
          finishOAuthFlowHandler,
          integration,
          signinState: {
            ...createMockSigninLocationState(integration.wantsKeys()),
            isSignInWithThirdPartyAuth: true,
          },
        });
        await submitCode();
        await waitFor(() => {
          expect(mockNavigate).toHaveBeenCalledWith(
            expect.stringMatching(/^\/post_verify\/set_password/),
            expect.objectContaining({
              state: expect.objectContaining({
                passwordCreationReason: 'third_party_auth',
              }),
            })
          );
        });
        expect(finishOAuthFlowHandler).not.toHaveBeenCalled();
      });

      it('leaves isPasswordlessOtpSignin unset for a password sign-in', async () => {
        const handleNavigationSpy = jest.spyOn(SigninUtils, 'handleNavigation');
        session = mockSession();
        const integration = createMockSigninOAuthNativeSyncIntegration();
        render({
          finishOAuthFlowHandler: jest
            .fn()
            .mockReturnValueOnce(MOCK_OAUTH_FLOW_HANDLER_RESPONSE),
          integration,
        });
        await submitCode();
        await waitFor(() => {
          expect(handleNavigationSpy).toHaveBeenCalledWith(
            expect.objectContaining({ isPasswordlessOtpSignin: undefined })
          );
        });
      });
    });
  });
});
