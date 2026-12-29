/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider'; // import { getFtlBundle, testAllL10n } from 'fxa-react/lib/test-utils';
// import { FluentBundle } from '@fluent/bundle';
import { logViewEvent, usePageViewEvent } from '../../../lib/metrics';
import { viewName } from '.';
import { ENTRYPOINTS, REACT_ENTRYPOINT } from '../../../constants';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import {
  AlertBarInfo,
  AppContext,
  Session,
  SyncBasicIntegration,
} from '../../../models';
import { mockAppContext, mockSession } from '../../../models/mocks';
import {
  MOCK_AUTH_ERROR,
  MOCK_SIGNUP_CODE,
  Subject,
  createMockAuthClient,
  createMockOAuthNativeIntegration,
  createMockOAuthWebIntegration,
  createMockWebIntegration,
  MOCK_AUTH_ERROR_INVALID_CODE,
  MOCK_AUTH_ERROR_RATE_LIMIT,
} from './mocks';
import {
  MOCK_CMS_INFO,
  MOCK_EMAIL,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_STORED_ACCOUNT,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
  mockFinishOAuthFlowHandler,
} from '../../mocks';
import AuthClient from 'fxa-auth-client/browser';
import {
  getAccountData,
  getCurrentAccountUid,
  setCurrentAccountUid,
  updateAccountData,
} from '../../../lib/account-storage';
import GleanMetrics from '../../../lib/glean';
import { ConfirmSignupCodeIntegration } from './interfaces';
import * as ReactUtils from 'fxa-react/lib/utils';
import {
  FinishOAuthFlowHandler,
  tryAgainError,
} from '../../../lib/oauth/hooks';
import { OAUTH_ERRORS } from '../../../lib/oauth';
import firefox from '../../../lib/channels/firefox';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { mockWebIntegration } from '../../Signin/SigninRecoveryCode/mocks';
import userEvent from '@testing-library/user-event';
import { createMockSyncDesktopV3Integration } from '../../../lib/integrations/mocks';
import { GenericData } from '../../../lib/model-data';

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
  queryParamsToMetricsContext: jest.fn(),
  logViewEventOnce: jest.fn(),
  useMetrics: () => ({
    usePageViewEvent: jest.fn(),
    logViewEvent: jest.fn(),
    logViewEventOnce: jest.fn(),
  }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    registration: {
      successView: jest.fn(),
    },
    signupConfirmation: {
      view: jest.fn(),
      submit: jest.fn(),
      error: jest.fn(),
    },
    isDone: jest.fn(),
  },
}));

jest.mock('../../../lib/cache', () => ({
  ...jest.requireActual('../../../lib/cache'),
  currentAccount: () => MOCK_STORED_ACCOUNT,
}));

jest.mock('../../../lib/storage-utils', () => ({
  ...jest.requireActual('../../../lib/storage-utils'),
  persistAccount: jest.fn(),
}));

jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});

let session: Session;

function renderWithSession({
  session,
  newsletterSlugs,
  integration,
  finishOAuthFlowHandler,
  offeredSyncEngines,
  declinedSyncEngines,
  origin,
}: {
  session?: Session;
  newsletterSlugs?: string[];
  integration?: ConfirmSignupCodeIntegration;
  finishOAuthFlowHandler?: FinishOAuthFlowHandler;
  offeredSyncEngines?: string[];
  declinedSyncEngines?: string[];
  origin?: string;
}) {
  renderWithLocalizationProvider(
    <AppContext.Provider
      value={mockAppContext({ session, authClient: createMockAuthClient() })}
    >
      <Subject
        {...{
          newsletterSlugs,
          integration,
          finishOAuthFlowHandler,
          offeredSyncEngines,
          declinedSyncEngines,
          origin,
        }}
      />
    </AppContext.Provider>
  );
}

describe('ConfirmSignupCode page', () => {
  // TODO: enable l10n tests when they've been updated to handle embedded tags in ftl strings
  // TODO: in FXA-6461
  // let bundle: FluentBundle;
  // beforeAll(async () => {
  //   bundle = await getFtlBundle('settings');
  // });
  const submit = (code = MOCK_SIGNUP_CODE, name = 'Confirm') => {
    const codeInput = screen.getByLabelText('Enter 6-digit code');
    fireEvent.input(codeInput, {
      target: { value: code },
    });

    const submitButton = screen.getByRole('button', { name });
    fireEvent.click(submitButton);
  };

  beforeEach(() => {
    session = {
      verifySession: jest.fn().mockResolvedValue(true),
    } as unknown as Session;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders as expected', () => {
    renderWithSession({ session, integration: createMockWebIntegration({}) });
    // testAllL10n(screen, bundle);

    const headingEl = screen.getByRole('heading', { level: 1 });
    expect(headingEl).toHaveTextContent(
      'Enter confirmation code for your Mozilla account'
    );
    screen.getByLabelText('Enter 6-digit code');

    screen.getByRole('button', { name: 'Confirm' });
    screen.getByRole('button', { name: 'Email new code.' });
  });

  it('emits a metrics event on render', async () => {
    renderWithSession({ session });
    expect(usePageViewEvent).toHaveBeenCalledWith(viewName, REACT_ENTRYPOINT);
    expect(GleanMetrics.signupConfirmation.view).toHaveBeenCalledTimes(1);

    // Input field is autofocused on render and should emit an 'engage' event metric
    await waitFor(() => {
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'engage',
        REACT_ENTRYPOINT
      );
    });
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
      renderWithSession({ session, integration: createMockWebIntegration({}) });
      submit();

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

    it('resends the code to the account that the page shows', async () => {
      const user = userEvent.setup();
      renderWithSession({ session, integration: createMockWebIntegration({}) });
      await user.click(screen.getByRole('button', { name: 'Email new code.' }));

      await waitFor(() =>
        expect(authClient.sessionResendVerifyCode).toHaveBeenCalledWith(
          MOCK_SESSION_TOKEN
        )
      );
    });
  });

  it('emits a metrics event on successful form submission', async () => {
    renderWithSession({ session });
    submit();

    await waitFor(() => {
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'verification.success',
        REACT_ENTRYPOINT
      );
      expect(GleanMetrics.signupConfirmation.submit).toHaveBeenCalledTimes(1);
    });
  });

  it('submits successfully without newsletters', async () => {
    renderWithSession({ session });
    submit();

    await waitFor(() => {
      expect(session.verifySession).toHaveBeenCalled();
      expect(logViewEvent).toHaveBeenCalledTimes(3);
      expect(logViewEvent).not.toHaveBeenCalledWith(
        'flow',
        'newsletter.subscribed',
        {
          entrypoint_variation: 'react',
        }
      );
      expect(GleanMetrics.signupConfirmation.submit).toHaveBeenCalledTimes(1);
    });
  });

  it('submits successfully with newsletters', async () => {
    // newsletter slugs are selected on the previous page
    // and received via location state as an array of strings
    const mockNewsletterArray = ['mock-slug-1'];
    renderWithSession({ session, newsletterSlugs: mockNewsletterArray });
    submit();

    await waitFor(() => {
      expect(session.verifySession).toHaveBeenCalledWith(
        MOCK_SIGNUP_CODE,
        { newsletters: mockNewsletterArray },
        { sessionToken: MOCK_SESSION_TOKEN, uid: MOCK_UID }
      );
      expect(logViewEvent).toHaveBeenCalledTimes(4);
      expect(logViewEvent).toHaveBeenCalledWith(
        'flow',
        'newsletter.subscribed',
        {
          entrypoint_variation: 'react',
        }
      );
      expect(GleanMetrics.signupConfirmation.submit).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith('/settings', { replace: true });
    });
  });

  it('renders as expected with cms', () => {
    renderWithSession({
      session,
      integration: createMockOAuthWebIntegration(),
    });
    // testAllL10n(screen, bundle);

    const headingEl = screen.getByRole('heading', { level: 1 });
    expect(headingEl).toHaveTextContent(
      MOCK_CMS_INFO.SignupConfirmCodePage.headline
    );
    screen.getByText(MOCK_CMS_INFO.SignupConfirmCodePage.description);
    screen.getByLabelText('Enter 6-digit code');

    screen.getByRole('button', {
      name: MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText,
    });
    screen.getByRole('button', { name: 'Email new code.' });
    screen.getByTestId('cms-logo');
    screen.getByText(MOCK_CMS_INFO.shared.additionalAccessibilityInfo);
  });

  describe('OAuth web integration', () => {
    let fxaOAuthLoginSpy: jest.SpyInstance;
    beforeEach(() => {
      fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin');
    });
    const integration = createMockOAuthWebIntegration();

    it('shows an error banner for an OAuth error', async () => {
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn().mockReturnValueOnce(tryAgainError()),
      });
      submit(
        MOCK_SIGNUP_CODE,
        MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText
      );

      await waitFor(() => {
        screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message);
      });
      expect(
        screen.getByRole('button', {
          name: MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText,
        })
      ).toBeEnabled();
    });

    it('does not verify the code again while the page navigates away', async () => {
      const user = userEvent.setup();
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn().mockResolvedValue({}),
      });
      screen.getByRole('textbox', { name: 'Enter 6-digit code' }).focus();
      await user.paste(MOCK_SIGNUP_CODE);
      await waitFor(() => expect(ReactUtils.hardNavigate).toHaveBeenCalled());

      const submitButton = screen.getByRole('button', {
        name: MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText,
      });
      expect(submitButton).toBeDisabled();
      await user.click(submitButton);
      screen.getByRole('textbox', { name: 'Enter 6-digit code' }).focus();
      await user.paste(MOCK_SIGNUP_CODE);
      expect(session.verifySession).toHaveBeenCalledTimes(1);
      expect(GleanMetrics.signupConfirmation.error).not.toHaveBeenCalled();
    });

    it('runs one verification at a time when pastes overlap', async () => {
      const user = userEvent.setup();
      let resolveVerify: () => void = () => {};
      session.verifySession = jest.fn(
        () => new Promise<void>((resolve) => (resolveVerify = resolve))
      );
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn().mockResolvedValue({}),
      });
      const input = screen.getByRole('textbox', { name: 'Enter 6-digit code' });
      input.focus();
      await user.paste(MOCK_SIGNUP_CODE);
      await user.paste(MOCK_SIGNUP_CODE);
      expect(session.verifySession).toHaveBeenCalledTimes(1);

      resolveVerify();
      await waitFor(() => expect(ReactUtils.hardNavigate).toHaveBeenCalled());
      input.focus();
      await user.paste(MOCK_SIGNUP_CODE);
      expect(session.verifySession).toHaveBeenCalledTimes(1);
    });

    it('enables the form again when a step after verify fails', async () => {
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn().mockRejectedValue(new Error('fail')),
      });
      submit(
        MOCK_SIGNUP_CODE,
        MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText
      );

      await waitFor(() =>
        expect(GleanMetrics.signupConfirmation.error).toHaveBeenCalled()
      );
      expect(
        screen.getByRole('button', {
          name: MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText,
        })
      ).toBeEnabled();
    });

    it('does not send web channel messages', async () => {
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn(),
      });
      submit(
        MOCK_SIGNUP_CODE,
        MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText
      );

      await waitFor(() => {
        expect(fxaOAuthLoginSpy).not.toHaveBeenCalled();
      });
    });

    it('does not show service=relay text', () => {
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn(),
      });
    });

    it('submits when a valid code is pasted', async () => {
      const user = userEvent.setup();
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: jest.fn(),
      });
      const input = screen.getByRole('textbox', {
        name: 'Enter 6-digit code',
      });
      input.focus();
      await user.paste('123456');
      expect(session.verifySession).toHaveBeenCalledWith(
        '123456',
        expect.anything(),
        { sessionToken: MOCK_SESSION_TOKEN, uid: MOCK_UID }
      );
    });

    it('attaches newAccount=true query param when confirming an account created in the same flow', async () => {
      renderWithSession({
        session,
        integration,
        origin: 'signup',
      });
      submit(
        MOCK_SIGNUP_CODE,
        MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText
      );

      await waitFor(() => {
        expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            newAccount: 'true',
          })
        );
      });
    });

    it('attaches newAccountVerification=true query param when confirming an account created previously but not yet verified', async () => {
      renderWithSession({
        session,
        integration,
        origin: 'signin',
      });
      submit(
        MOCK_SIGNUP_CODE,
        MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText
      );

      await waitFor(() => {
        expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            newAccountVerification: 'true',
          })
        );
      });
    });
    it('navigates to inline_totp_setup without finishing the OAuth flow when acr_values asks for AAL2', async () => {
      const integration = createMockOAuthWebIntegration();
      integration.data.acrValues = 'AAL2';
      const finishOAuthFlowHandler = jest.fn();
      renderWithSession({ session, integration, finishOAuthFlowHandler });
      submit(
        MOCK_SIGNUP_CODE,
        MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText
      );

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/inline_totp_setup', {
          state: {
            email: MOCK_EMAIL,
            uid: MOCK_UID,
            sessionToken: MOCK_SESSION_TOKEN,
            keyFetchToken: MOCK_KEY_FETCH_TOKEN,
            unwrapBKey: MOCK_UNWRAP_BKEY,
            verificationReason: 'signup',
            verified: true,
          },
        });
      });
      expect(finishOAuthFlowHandler).not.toHaveBeenCalled();
      expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
    });
  });

  describe('OAuth native integration', () => {
    let fxaOAuthLoginSpy: jest.SpyInstance;
    beforeEach(() => {
      fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin');
    });

    it('sends expected web channel messages when service=sync', async () => {
      const integration = createMockOAuthNativeIntegration();
      const offeredSyncEngines = ['blabbitybee', 'bloopitybop'];
      const declinedSyncEngines = ['bloopitybop'];
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
        declinedSyncEngines,
        offeredSyncEngines,
      });
      submit(MOCK_SIGNUP_CODE, 'Start syncing');

      await waitFor(() => {
        expect(fxaOAuthLoginSpy).toHaveBeenCalledWith({
          declinedSyncEngines,
          offeredSyncEngines,
          action: 'signup',
          code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
          redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
          state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
          scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
          services: { sync: {} },
        });
      });
    });

    it('sends expected web channel messages when service=relay', async () => {
      const integration = createMockOAuthNativeIntegration(false);
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit();

      await waitFor(() => {
        expect(fxaOAuthLoginSpy).toHaveBeenCalledWith({
          action: 'signup',
          code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
          redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
          state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
          scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
          services: { relay: {} },
        });
      });
    });

    it('navigates to service_welcome with origin=signup when service=vpn', async () => {
      const integration = createMockOAuthNativeIntegration(
        false,
        OAuthNativeServices.Vpn
      );
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit();

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith(
          '/post_verify/service_welcome',
          { state: { origin: 'signup' } }
        );
      });
    });

    it('does not navigate to service_welcome when service=vpn on mobile (page automatically closes on fxaOAuthLogin)', async () => {
      const integration = createMockOAuthNativeIntegration(
        false,
        OAuthNativeServices.Vpn
      );
      jest.spyOn(integration, 'isFirefoxMobileClient').mockReturnValue(true);
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit();

      await waitFor(() => {
        expect(fxaOAuthLoginSpy).toHaveBeenCalledWith({
          action: 'signup',
          code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
          redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
          state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
          scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
          services: { vpn: {} },
        });
      });
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('does not submit on paste when service=sync', async () => {
      const user = userEvent.setup();
      const integration = createMockOAuthNativeIntegration();
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      const input = screen.getByRole('textbox', {
        name: 'Enter 6-digit code',
      });
      input.focus();
      await user.paste('123456');
      expect(session.verifySession).not.toHaveBeenCalled();
    });

    it('navigates to signup_confirmed_sync after fxaOAuthLogin when service=sync on desktop', async () => {
      const integration = createMockOAuthNativeIntegration();
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit(MOCK_SIGNUP_CODE, 'Start syncing');

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith(
          '/signup_confirmed_sync?pairReason=password_reg'
        );
      });
      expect(fxaOAuthLoginSpy.mock.invocationCallOrder[0]).toBeLessThan(
        mockNavigate.mock.invocationCallOrder[0]
      );
    });

    it('navigates to pair with signup state when service=sync on desktop from a send-tab entrypoint', async () => {
      const integration = createMockOAuthNativeIntegration();
      integration.data.entrypoint = ENTRYPOINTS.SEND_TAB_TAB_CONTEXT_MENU;
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit(MOCK_SIGNUP_CODE, 'Start syncing');

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/pair', {
          state: { origin: 'signup', pairReason: 'password_reg' },
        });
      });
      expect(fxaOAuthLoginSpy.mock.invocationCallOrder[0]).toBeLessThan(
        mockNavigate.mock.invocationCallOrder[0]
      );
    });

    it('navigates to settings with a success alert after fxaOAuthLogin when service=relay', async () => {
      const alertSuccessSpy = jest.spyOn(AlertBarInfo.prototype, 'success');
      const integration = createMockOAuthNativeIntegration(false);
      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit();

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/settings', {
          replace: true,
        });
      });
      expect(alertSuccessSpy).toHaveBeenCalledWith(
        'Account confirmed successfully'
      );
      alertSuccessSpy.mockRestore();
      expect(fxaOAuthLoginSpy.mock.invocationCallOrder[0]).toBeLessThan(
        mockNavigate.mock.invocationCallOrder[0]
      );
    });

    it('does not navigate to the confirmed page if integration is mobile sync', async () => {
      const integration = createMockOAuthNativeIntegration(true);
      jest.spyOn(integration, 'isFirefoxMobileClient').mockReturnValue(true);

      renderWithSession({
        session,
        integration,
        finishOAuthFlowHandler: mockFinishOAuthFlowHandler,
      });
      submit(MOCK_SIGNUP_CODE, 'Start syncing');

      await waitFor(() => {
        expect(mockNavigate).not.toHaveBeenCalled();
        expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
      });
    });
  });

  describe('Sync integrations without OAuth', () => {
    it('navigates to signup_confirmed_sync without OAuth messages for Sync desktop v3', async () => {
      const fxaOAuthLoginSpy = jest.spyOn(firefox, 'fxaOAuthLogin');
      const finishOAuthFlowHandler = jest.fn();
      renderWithSession({
        session,
        integration:
          createMockSyncDesktopV3Integration() as ConfirmSignupCodeIntegration,
        finishOAuthFlowHandler,
      });
      submit(MOCK_SIGNUP_CODE, 'Start syncing');

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith(
          '/signup_confirmed_sync?pairReason=password_reg'
        );
      });
      expect(fxaOAuthLoginSpy).not.toHaveBeenCalled();
      expect(finishOAuthFlowHandler).not.toHaveBeenCalled();
      fxaOAuthLoginSpy.mockRestore();
    });

    it('does not navigate for a SyncBasic integration', async () => {
      renderWithSession({
        session,
        integration: new SyncBasicIntegration(
          new GenericData({})
        ) as ConfirmSignupCodeIntegration,
      });
      submit(MOCK_SIGNUP_CODE, 'Start syncing');

      await waitFor(() => {
        expect(GleanMetrics.registration.successView).toHaveBeenCalledTimes(1);
      });
      // Routing runs after `await GleanMetrics.isDone()`, so let it settle first.
      await act(async () => {});
      expect(mockNavigate).not.toHaveBeenCalled();
      expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
    });
  });

  describe('Web integration on submission', () => {
    it('with valid redirectTo', async () => {
      const redirectTo = 'http://localhost/';
      const integration = createMockWebIntegration({ redirectTo });
      renderWithSession({ session, integration });
      submit();

      await waitFor(() => {
        expect(GleanMetrics.registration.successView).toHaveBeenCalledTimes(1);
        expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(redirectTo);
      });
    });

    it('with invalid redirectTo', async () => {
      const integration = createMockWebIntegration({
        redirectTo: 'https://invalidhost/',
      });
      renderWithSession({ session, integration });
      submit();

      await screen.findByText(AuthUiErrors.INVALID_REDIRECT_TO.message);
      expect(screen.getByRole('button', { name: 'Confirm' })).toBeEnabled();
    });

    it('without redirectTo', async () => {
      renderWithSession({
        session,
        integration: createMockWebIntegration({}),
      });
      submit();

      await waitFor(() => {
        expect(GleanMetrics.registration.successView).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith('/settings', {
          replace: true,
        });
      });
    });
  });
});

describe('ConfirmSignupCode page with error states', () => {
  beforeEach(() => {
    session = {
      verifySession: jest.fn().mockResolvedValue(new Error()),
    } as unknown as Session;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('form is disabled without a code', async () => {
    renderWithSession({ session, integration: createMockWebIntegration({}) });

    const codeInput = screen.getByLabelText('Enter 6-digit code');
    fireEvent.change(codeInput, {
      target: { value: '' },
    });

    const submitButton = screen.getByRole('button', { name: 'Confirm' });
    expect(submitButton).toBeDisabled();

    // Button should be disabled, so clicking it should not trigger submission
    fireEvent.click(submitButton);
    expect(GleanMetrics.signupConfirmation.submit).not.toHaveBeenCalled();
  });

  it('form is disabled with invalid code', async () => {
    session = {
      verifySession: jest.fn().mockRejectedValue(MOCK_AUTH_ERROR_INVALID_CODE),
    } as unknown as Session;

    renderWithSession({ session, integration: createMockWebIntegration({}) });

    const codeInput = screen.getByLabelText('Enter 6-digit code');
    fireEvent.change(codeInput, {
      target: { value: '123' }, // Invalid code (less than 6 digits)
    });

    const submitButton = screen.getByRole('button', { name: 'Confirm' });
    expect(submitButton).toBeDisabled();

    // Button should be disabled, so clicking it should not trigger submission
    fireEvent.click(submitButton);
    expect(GleanMetrics.signupConfirmation.submit).not.toHaveBeenCalled();
  });

  it('renders an error when the form is submitted with rate limit', async () => {
    const user = userEvent.setup();
    session = {
      verifySession: jest.fn().mockRejectedValue(MOCK_AUTH_ERROR_RATE_LIMIT),
    } as unknown as Session;

    renderWithSession({ session, integration: createMockWebIntegration({}) });

    const codeInput = screen.getByLabelText('Enter 6-digit code');
    await user.type(codeInput, '123456'); // Valid 6-digit code

    const submitButton = screen.getByRole('button', { name: 'Confirm' });
    expect(submitButton).toBeEnabled();

    // Now the button should be enabled and clicking it should trigger submission
    await user.click(submitButton);
    await waitFor(() => {
      expect(GleanMetrics.signupConfirmation.submit).toHaveBeenCalled();
      expect(GleanMetrics.signupConfirmation.error).toHaveBeenCalledWith({
        event: { reason: MOCK_AUTH_ERROR_RATE_LIMIT.errno.toString() },
      });
    });
  });
});

describe('ConfirmSignupCode page when the session is deleted', () => {
  const signinCall = [
    '/signin',
    {
      state: {
        localizedErrorMessage: 'Something went wrong. Please sign in again.',
      },
    },
  ];

  const submitCode = async (name = 'Confirm') => {
    await userEvent.type(
      screen.getByLabelText('Enter 6-digit code'),
      MOCK_SIGNUP_CODE
    );
    await userEvent.click(screen.getByRole('button', { name }));
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('goes to sign-in when the code check fails', async () => {
    session = {
      verifySession: jest.fn().mockRejectedValue(AuthUiErrors.INVALID_TOKEN),
    } as unknown as Session;
    renderWithSession({ session, integration: createMockWebIntegration({}) });
    await submitCode();

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledTimes(1));
    expect(mockNavigate).toHaveBeenCalledWith(...signinCall);
    expect(GleanMetrics.signupConfirmation.error).toHaveBeenCalledWith({
      event: { reason: String(AuthUiErrors.INVALID_TOKEN.errno) },
    });
  });

  it('goes to sign-in when the resend fails', async () => {
    session = {
      sendVerificationCode: jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INVALID_TOKEN),
    } as unknown as Session;
    renderWithSession({ session, integration: createMockWebIntegration({}) });
    await userEvent.click(
      screen.getByRole('button', { name: 'Email new code.' })
    );

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledTimes(1));
    expect(mockNavigate).toHaveBeenCalledWith(...signinCall);
  });

  it('stays on the page when a step after the code check fails with the same error', async () => {
    session = {
      verifySession: jest.fn().mockResolvedValue(undefined),
    } as unknown as Session;
    renderWithSession({
      session,
      integration: createMockOAuthWebIntegration(),
      finishOAuthFlowHandler: jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INVALID_TOKEN),
    });
    await submitCode(MOCK_CMS_INFO.SignupConfirmCodePage.primaryButtonText);

    expect(await screen.findByText('Invalid token')).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});

describe('Resending a new code from ConfirmSignupCode page', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('displays a success banner when successful', async () => {
    session = mockSession(true, false);

    renderWithSession({
      session,
      integration: mockWebIntegration,
    });

    const resendEmailButton = screen.getByRole('button', {
      name: 'Email new code.',
    });
    fireEvent.click(resendEmailButton);
    await waitFor(() => {
      expect(
        screen.getByText(/A new code was sent to your email./)
      ).toBeInTheDocument();
    });
  });

  it('displays an error banner when unsuccessful', async () => {
    session = {
      sendVerificationCode: jest.fn().mockRejectedValue(MOCK_AUTH_ERROR),
    } as unknown as Session;

    renderWithSession({ session, integration: mockWebIntegration });

    const resendEmailButton = screen.getByRole('button', {
      name: 'Email new code.',
    });
    fireEvent.click(resendEmailButton);
    await waitFor(() => {
      expect(screen.getByText('Unexpected error')).toBeInTheDocument();
    });
  });

  it('shows countdown timer after successful resend', async () => {
    jest.useFakeTimers();
    session = mockSession(true, false);

    renderWithSession({
      session,
      integration: mockWebIntegration,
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
      const button = screen.getByRole('button', { name: /Email new code in/ });
      expect(button).toBeDisabled();
      return button;
    });

    expect(resendButtonAfter.textContent).toMatch(/\d+/);

    jest.useRealTimers();
  });

  it('disables submit and resend when resend hits THROTTLED', async () => {
    session = {
      sendVerificationCode: jest.fn().mockRejectedValue({
        ...AuthUiErrors.THROTTLED,
        retryAfter: 60_000,
      }),
    } as unknown as Session;

    renderWithSession({ session, integration: mockWebIntegration });

    const resendButton = screen.getByRole('button', {
      name: 'Email new code.',
    });
    fireEvent.click(resendButton);

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: 'Email new code.' })
      ).toBeDisabled();
    });
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
  });
});
