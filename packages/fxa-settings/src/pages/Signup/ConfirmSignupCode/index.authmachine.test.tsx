/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AuthClient from 'fxa-auth-client/browser';
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router';
import * as ReactUtils from 'fxa-react/lib/utils';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { OAuthNativeServices } from '@fxa/accounts/oauth';
import ConfirmSignupCode from '.';
import {
  AlertBarInfo,
  AppContext,
  Integration,
  Session,
  useAlertBar,
  useConfig,
  useFtlMsgResolver,
} from '../../../models';
import { mockAppContext } from '../../../models/mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../../lib/glean';
import { logViewEvent } from '../../../lib/metrics';
import { getAccountData } from '../../../lib/account-storage';
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import { buildAuthMachineFacts } from '../../../lib/auth-machine/facts';
import {
  definedArgs,
  leavePage,
  navigateCalls,
} from '../../../lib/auth-machine/mocks';
import { signupSlice } from '../../../lib/auth-machine/signup-slice';
import { ENTRYPOINTS } from '../../../constants';
import firefox from '../../../lib/channels/firefox';
import { getDefault } from '../../../lib/config';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { createMockSyncDesktopV3Integration } from '../../../lib/integrations/mocks';
import { OAUTH_ERRORS } from '../../../lib/oauth';
import { tryAgainError } from '../../../lib/oauth/hooks';
import {
  MOCK_EMAIL,
  MOCK_FLOW_ID,
  MOCK_KEY_FETCH_TOKEN,
  MOCK_OAUTH_FLOW_HANDLER_RESPONSE,
  MOCK_SESSION_TOKEN,
  MOCK_UID,
  MOCK_UNWRAP_BKEY,
} from '../../mocks';
import {
  ConfirmSignupCodeIntegration,
  ConfirmSignupCodeOAuthIntegration,
} from './interfaces';
import {
  MOCK_SIGNUP_CODE,
  createMockAuthClient,
  createMockOAuthNativeIntegration,
  createMockOAuthWebIntegration,
  createMockWebIntegration,
} from './mocks';

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
  useMetrics: () => ({ logViewEventOnce: jest.fn() }),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    registration: { successView: jest.fn() },
    signupConfirmation: {
      view: jest.fn(),
      submit: jest.fn(),
      error: jest.fn(),
    },
    isDone: jest.fn(),
  },
}));

const SEARCH = '?utm_source=test';

const SYNC_ENGINES = {
  offeredSyncEngines: ['bookmarks', 'history', 'tabs'],
  declinedSyncEngines: ['history'],
};
const loginPayload = (services: object) => ({
  action: 'signup',
  redirect: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
  code: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.code,
  state: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.state,
  scope: MOCK_OAUTH_FLOW_HANDLER_RESPONSE.scope,
  services,
});
const SYNC_LOGIN = { ...loginPayload({ sync: {} }), ...SYNC_ENGINES };
const VPN_LOGIN = loginPayload({ vpn: {} });

const finishOAuthFlowHandler = jest.fn();

// Builds the env and the facts as App does.
const Machine = ({
  integration,
  children,
}: {
  integration: Integration;
  children: React.ReactNode;
}) => {
  const navigateWithQuery = useNavigateWithQuery();
  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const { redirectAllowlist } = useConfig();
  const { search } = useLocation();
  return (
    <AuthMachineProvider
      slices={[signupSlice]}
      env={
        {
          navigate: mockNavigate,
          navigateWithQuery,
          hardNavigate: ReactUtils.hardNavigate,
          finishOAuthFlowHandler,
          alertBar,
          ftlMsgResolver,
          firefox,
          integration,
        } as Partial<EffectEnv> as EffectEnv
      }
      facts={buildAuthMachineFacts(integration, search, redirectAllowlist)}
    >
      {children}
    </AuthMachineProvider>
  );
};

function renderPage(
  integration: ConfirmSignupCodeIntegration,
  session: Session,
  {
    machineOn,
    origin,
    authClient = createMockAuthClient(),
  }: { machineOn: boolean; origin?: string; authClient?: AuthClient }
) {
  const config = {
    ...getDefault(),
    featureFlags: { authStateMachineFlows: machineOn ? ['signup'] : [] },
  };
  renderWithLocalizationProvider(
    <AppContext.Provider
      value={mockAppContext({ config, session, authClient })}
    >
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/confirm_signup_code',
            search: SEARCH,
            state: { origin },
          },
        ]}
      >
        <Machine integration={integration as Integration}>
          <Link to="/signin">Leave page</Link>
          <Routes>
            <Route
              path="/confirm_signup_code"
              element={
                <ConfirmSignupCode
                  {...{ integration, finishOAuthFlowHandler, origin }}
                  flowQueryParams={{ flowId: MOCK_FLOW_ID }}
                  email={MOCK_EMAIL}
                  uid={MOCK_UID}
                  sessionToken={MOCK_SESSION_TOKEN}
                  keyFetchToken={MOCK_KEY_FETCH_TOKEN}
                  unwrapBKey={MOCK_UNWRAP_BKEY}
                  {...SYNC_ENGINES}
                />
              }
            />
            <Route path="*" element={null} />
          </Routes>
        </Machine>
      </MemoryRouter>
    </AppContext.Provider>
  );
}

async function confirm(
  integration: ConfirmSignupCodeIntegration,
  {
    machineOn,
    origin,
    leaveDuringVerify,
  }: { machineOn: boolean; origin?: string; leaveDuringVerify?: boolean }
) {
  let finishVerify: (value: boolean) => void = () => {};
  const verified = new Promise<boolean>((resolve) => {
    finishVerify = resolve;
  });
  if (!leaveDuringVerify) finishVerify(true);
  const session = {
    verifySession: jest.fn().mockReturnValue(verified),
  } as Partial<Session> as Session;
  renderPage(integration, session, { machineOn, origin });
  await userEvent.type(
    screen.getByLabelText('Enter 6-digit code'),
    MOCK_SIGNUP_CODE
  );
  await userEvent.click(submitButton());
  // The routing runs after `await GleanMetrics.isDone()`.
  await waitFor(() => expect(session.verifySession).toHaveBeenCalledTimes(1));
  if (leaveDuringVerify) {
    await leavePage();
    finishVerify(true);
  }
  await act(async () => {});
}

// The resend button is the other button on the page.
const submitButton = () =>
  screen
    .getAllByRole('button')
    .find((button) => button.getAttribute('type') === 'submit')!;

function calls() {
  const spies = {
    finish: finishOAuthFlowHandler,
    webChannel: jest.mocked(firefox.fxaOAuthLogin),
    alert: jest.mocked(AlertBarInfo.prototype.success),
    navigate: mockNavigate,
  };
  return {
    order: Object.entries(spies)
      .flatMap(([name, { mock }]) =>
        mock.invocationCallOrder.map((order) => ({ name, order }))
      )
      .sort((a, b) => a.order - b.order)
      .map(({ name }) => name),
    alert: jest.mocked(AlertBarInfo.prototype.success).mock.calls.slice(),
    navigate: navigateCalls(mockNavigate),
    hardNavigate: jest
      .mocked(ReactUtils.hardNavigate)
      .mock.calls.map(definedArgs),
    finish: finishOAuthFlowHandler.mock.calls.map(definedArgs),
    webChannel: jest.mocked(firefox.fxaOAuthLogin).mock.calls.slice(),
  };
}

async function confirmOffAndOn(
  createIntegration: () => ConfirmSignupCodeIntegration,
  origin?: string
) {
  await confirm(createIntegration(), { machineOn: false, origin });
  const off = calls();
  expect(signupSlice.reduce).not.toHaveBeenCalled();
  cleanup();
  // The flag-on calls must not include the flag-off calls.
  jest.clearAllMocks();
  await confirm(createIntegration(), { machineOn: true, origin });
  return { off, on: calls() };
}

const sentEvents = () =>
  jest.mocked(signupSlice.reduce).mock.calls.map(([, event]) => event.type);

const withAal2 = (integration: ConfirmSignupCodeOAuthIntegration) => {
  integration.data.acrValues = 'AAL2';
  return integration;
};
const onMobile = (integration: ConfirmSignupCodeIntegration) => {
  const client = integration as Integration;
  jest.spyOn(client, 'isFirefoxDesktopClient').mockReturnValue(false);
  jest.spyOn(client, 'isFirefoxMobileClient').mockReturnValue(true);
  return integration;
};
const createSendTabIntegration = () => {
  const integration = createMockOAuthNativeIntegration();
  integration.data.entrypoint = ENTRYPOINTS.SEND_TAB_TAB_CONTEXT_MENU;
  return integration;
};
const createVpnIntegration = () =>
  createMockOAuthNativeIntegration(false, OAuthNativeServices.Vpn);
const createSyncV3Integration = () =>
  createMockSyncDesktopV3Integration() as ConfirmSignupCodeIntegration;

describe('ConfirmSignupCode with the signup auth-machine flow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
    jest.spyOn(AlertBarInfo.prototype, 'success').mockImplementation(() => {});
    jest.spyOn(firefox, 'fxaOAuthLogin').mockImplementation(() => {});
    jest.spyOn(signupSlice, 'reduce');
    finishOAuthFlowHandler.mockResolvedValue(MOCK_OAUTH_FLOW_HANDLER_RESPONSE);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('web without redirectTo: alerts and goes to Settings as with the flag off', async () => {
    const { off, on } = await confirmOffAndOn(createMockWebIntegration);
    expect(off.alert).toEqual([['Account confirmed successfully']]);
    expect(off.navigate).toEqual([
      [`/settings${SEARCH}`, { state: undefined, replace: true }],
    ]);
    expect(on).toEqual(off);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK']);
  });

  it('web with a valid redirectTo: goes there as with the flag off', async () => {
    const redirectTo = 'http://localhost/';
    const { off, on } = await confirmOffAndOn(() =>
      createMockWebIntegration({ redirectTo })
    );
    expect(off.hardNavigate).toEqual([[redirectTo]]);
    expect(on).toEqual(off);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK']);
  });

  it('web with an invalid redirectTo: shows the banner and unlocks the form', async () => {
    const { off, on } = await confirmOffAndOn(() =>
      createMockWebIntegration({ redirectTo: 'https://invalidhost/' })
    );
    expect(on).toEqual(off);
    expect(on.navigate).toEqual([]);
    expect(on.hardNavigate).toEqual([]);
    expect(sentEvents()).toEqual(['REDIRECT_INVALID']);
    expect(
      screen.getByText(AuthUiErrors.INVALID_REDIRECT_TO.message)
    ).toBeInTheDocument();
    expect(submitButton()).toBeEnabled();
  });

  it.each([
    ['signup', { newAccount: 'true' }],
    ['signin', { newAccountVerification: 'true' }],
    [undefined, { newAccountVerification: 'true' }],
  ])(
    'OAuth web with origin %s: goes to the RP as with the flag off',
    async (origin, params) => {
      const { off, on } = await confirmOffAndOn(
        createMockOAuthWebIntegration,
        origin
      );
      expect(off.hardNavigate).toEqual([
        [MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, params],
      ]);
      expect(off.finish).toHaveLength(1);
      expect(on).toEqual(off);
      expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_RESOLVED']);
    }
  );

  it('OAuth finish error: shows the banner and unlocks the form', async () => {
    finishOAuthFlowHandler.mockResolvedValue(tryAgainError());
    const { off, on } = await confirmOffAndOn(createMockOAuthWebIntegration);
    expect(on).toEqual(off);
    expect(on.hardNavigate).toEqual([]);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_FAILED']);
    expect(
      screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message)
    ).toBeInTheDocument();
    expect(submitButton()).toBeEnabled();
  });

  it('OAuth finish throws: unlocks the form, and the next submit still finishes', async () => {
    finishOAuthFlowHandler.mockRejectedValueOnce(new Error('fail'));
    await confirm(createMockOAuthWebIntegration(), { machineOn: true });
    expect(screen.getByText('Unexpected error')).toBeInTheDocument();
    expect(submitButton()).toBeEnabled();

    await userEvent.click(submitButton());
    await waitFor(() =>
      expect(ReactUtils.hardNavigate).toHaveBeenCalledWith(
        MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect,
        { newAccountVerification: 'true' }
      )
    );
  });

  it.each<[string, () => ConfirmSignupCodeIntegration, string, unknown]>([
    [
      'desktop',
      () => createMockOAuthNativeIntegration(),
      `/signup_confirmed_sync${SEARCH}&pairReason=password_reg`,
      undefined,
    ],
    [
      'desktop from a send-tab entrypoint',
      createSendTabIntegration,
      `/pair${SEARCH}`,
      { origin: 'signup', pairReason: 'password_reg' },
    ],
  ])(
    'OAuth Sync %s: logs in with the Sync engines, then navigates as with the flag off',
    async (_name, createIntegration, to, state) => {
      const { off, on } = await confirmOffAndOn(createIntegration, 'signup');
      expect(off.webChannel).toEqual([[SYNC_LOGIN]]);
      expect(off.navigate).toEqual([[to, { state, replace: false }]]);
      expect(off.order).toEqual(['finish', 'webChannel', 'navigate']);
      expect(on).toEqual(off);
      expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_RESOLVED']);
    }
  );

  it('Relay: logs in, then alerts and goes to Settings as with the flag off', async () => {
    const { off, on } = await confirmOffAndOn(
      () => createMockOAuthNativeIntegration(false),
      'signup'
    );
    expect(off.webChannel).toEqual([[loginPayload({ relay: {} })]]);
    expect(off.navigate).toEqual([
      [`/settings${SEARCH}`, { state: undefined, replace: true }],
    ]);
    expect(off.order).toEqual(['finish', 'webChannel', 'alert', 'navigate']);
    expect(on).toEqual(off);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_RESOLVED']);
  });

  it('VPN desktop: logs in, then goes to the service welcome page as with the flag off', async () => {
    const { off, on } = await confirmOffAndOn(createVpnIntegration, 'signup');
    expect(off.webChannel).toEqual([[VPN_LOGIN]]);
    expect(off.navigate).toEqual([
      [
        '/post_verify/service_welcome',
        { state: { origin: 'signup' }, replace: false },
      ],
    ]);
    expect(off.order).toEqual(['finish', 'webChannel', 'navigate']);
    expect(on).toEqual(off);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_RESOLVED']);
  });

  it.each<[string, () => ConfirmSignupCodeIntegration, object]>([
    ['OAuth Sync', () => createMockOAuthNativeIntegration(), SYNC_LOGIN],
    ['VPN', createVpnIntegration, VPN_LOGIN],
  ])(
    '%s mobile: logs in and does not navigate',
    async (_name, createIntegration, login) => {
      const { off, on } = await confirmOffAndOn(
        () => onMobile(createIntegration()),
        'signup'
      );
      expect(off.webChannel).toEqual([[login]]);
      expect(off.order).toEqual(['finish', 'webChannel']);
      expect(on).toEqual(off);
      expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_RESOLVED']);
    }
  );

  it('Sync desktop v3: navigates with no web channel message, as with the flag off', async () => {
    const { off, on } = await confirmOffAndOn(
      createSyncV3Integration,
      'signup'
    );
    expect(off.navigate).toEqual([
      [
        `/signup_confirmed_sync${SEARCH}&pairReason=password_reg`,
        { state: undefined, replace: false },
      ],
    ]);
    expect(off.order).toEqual(['navigate']);
    expect(on).toEqual(off);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK']);
  });

  it.each<[string, () => ConfirmSignupCodeOAuthIntegration]>([
    ['web', () => createMockOAuthWebIntegration()],
    ['native', () => createMockOAuthNativeIntegration()],
  ])(
    'OAuth %s with 2FA: goes to inline TOTP setup, with no token in the event',
    async (_name, createIntegration) => {
      const { off, on } = await confirmOffAndOn(
        () => withAal2(createIntegration()),
        'signup'
      );
      expect(off.navigate).toEqual([
        [
          `/inline_totp_setup${SEARCH}`,
          {
            state: {
              email: MOCK_EMAIL,
              uid: MOCK_UID,
              sessionToken: MOCK_SESSION_TOKEN,
              keyFetchToken: MOCK_KEY_FETCH_TOKEN,
              unwrapBKey: MOCK_UNWRAP_BKEY,
              verificationReason: 'signup',
              verified: true,
            },
            replace: false,
          },
        ],
      ]);
      expect(off.order).toEqual(['navigate']);
      expect(on).toEqual(off);
      const [, event] = jest.mocked(signupSlice.reduce).mock.calls[0];
      expect(event).toEqual({
        type: 'SIGNUP_CODE_OK',
        email: MOCK_EMAIL,
        uid: MOCK_UID,
      });
    }
  );

  it('OAuth Sync: finishes as with the flag off when the user leaves during the code check', async () => {
    const options = { origin: 'signup', leaveDuringVerify: true };
    await confirm(createMockOAuthNativeIntegration(), {
      ...options,
      machineOn: false,
    });
    const off = calls();
    cleanup();
    jest.clearAllMocks();
    await confirm(createMockOAuthNativeIntegration(), {
      ...options,
      machineOn: true,
    });

    expect(off.order).toEqual(['finish', 'webChannel', 'navigate']);
    expect(calls()).toEqual(off);
  });

  it('OAuth Sync finish error: shows the banner and sends no web channel message', async () => {
    finishOAuthFlowHandler.mockResolvedValue(tryAgainError());
    const { off, on } = await confirmOffAndOn(
      () => createMockOAuthNativeIntegration(),
      'signup'
    );
    expect(off.order).toEqual(['finish']);
    expect(on).toEqual(off);
    expect(sentEvents()).toEqual(['SIGNUP_CODE_OK', 'OAUTH_FAILED']);
    expect(
      screen.getByText(OAUTH_ERRORS.TRY_AGAIN.message)
    ).toBeInTheDocument();
    expect(submitButton()).toBeEnabled();
  });

  describe.each([false, true])('resend with the flag on: %s', (machineOn) => {
    const SENT = /A new code was sent to your email/;
    const confirmedClient = createMockAuthClient(true);
    const clientWithStatus = (sessionStatus: jest.Mock) =>
      ({ sessionStatus }) as Partial<AuthClient> as AuthClient;

    // One microtask turn is too short for the resend, status and finish calls.
    const flushPromises = () =>
      act(() => new Promise<void>((resolve) => setTimeout(resolve)));

    async function resend(
      integration: ConfirmSignupCodeIntegration,
      authClient: AuthClient
    ) {
      const session = {
        sendVerificationCode: jest.fn().mockResolvedValue(undefined),
      } as Partial<Session> as Session;
      renderPage(integration, session, {
        machineOn,
        origin: 'signup',
        authClient,
      });
      await userEvent.click(
        screen.getByRole('button', { name: 'Email new code.' })
      );
      await flushPromises();
    }

    afterEach(() => localStorage.clear());

    it('goes to Settings when the session is already confirmed', async () => {
      const sessionStatus = jest
        .fn()
        .mockResolvedValue({ details: { verified: true } });
      await resend(createMockWebIntegration(), clientWithStatus(sessionStatus));

      expect(calls().navigate).toEqual([
        [`/settings${SEARCH}`, { state: undefined, replace: true }],
      ]);
      expect(screen.queryByText(SENT)).not.toBeInTheDocument();
      expect(sessionStatus).toHaveBeenCalledWith(MOCK_SESSION_TOKEN);
      expect(getAccountData(MOCK_UID)).toMatchObject({
        verified: true,
        sessionVerified: true,
      });
      expect(sentEvents()).toEqual(machineOn ? ['SIGNUP_CODE_OK'] : []);
    });

    it('does not record a second sign-up success', async () => {
      await resend(createMockWebIntegration(), confirmedClient);

      expect(calls().navigate).toHaveLength(1);
      expect(GleanMetrics.registration.successView).not.toHaveBeenCalled();
      expect(logViewEvent).not.toHaveBeenCalledWith(
        expect.anything(),
        'verification.success',
        expect.anything()
      );
    });

    it('finishes OAuth when the session is already confirmed', async () => {
      await resend(createMockOAuthWebIntegration(), confirmedClient);

      expect(calls().hardNavigate).toEqual([
        [MOCK_OAUTH_FLOW_HANDLER_RESPONSE.redirect, { newAccount: 'true' }],
      ]);
    });

    it.each<[string, () => void, string]>([
      [
        'returns an error',
        () => finishOAuthFlowHandler.mockResolvedValue(tryAgainError()),
        OAUTH_ERRORS.TRY_AGAIN.message,
      ],
      [
        'throws',
        () => finishOAuthFlowHandler.mockRejectedValue(new Error('fail')),
        'Unexpected error',
      ],
    ])(
      'shows the error and unlocks the form when the OAuth finish %s',
      async (_name, failFinish, message) => {
        failFinish();
        await resend(createMockOAuthNativeIntegration(), confirmedClient);

        expect(screen.getByText(message)).toBeInTheDocument();
        expect(screen.queryByText(SENT)).not.toBeInTheDocument();
        expect(calls().navigate).toEqual([]);
        await userEvent.type(
          screen.getByLabelText('Enter 6-digit code'),
          MOCK_SIGNUP_CODE
        );
        expect(submitButton()).toBeEnabled();
      }
    );

    it('shows the invalid redirect error when the session is already confirmed', async () => {
      await resend(
        createMockWebIntegration({ redirectTo: 'https://invalidhost/' }),
        confirmedClient
      );

      expect(
        screen.getByText(AuthUiErrors.INVALID_REDIRECT_TO.message)
      ).toBeInTheDocument();
      expect(calls().hardNavigate).toEqual([]);
    });

    it.each<[string, AuthClient]>([
      ['the session is not confirmed', createMockAuthClient(false)],
      [
        'the status call fails',
        clientWithStatus(
          jest.fn().mockImplementation(() => Promise.reject(new Error('fail')))
        ),
      ],
    ])('shows the sent banner when %s', async (_name, authClient) => {
      await resend(createMockWebIntegration(), authClient);

      expect(screen.getByText(SENT)).toBeInTheDocument();
      expect(calls().navigate).toEqual([]);
    });

    it('goes to sign-in when the status call finds a deleted session', async () => {
      await resend(
        createMockWebIntegration(),
        clientWithStatus(
          jest.fn().mockRejectedValue(AuthUiErrors.INVALID_TOKEN)
        )
      );

      expect(calls().navigate).toEqual([
        [
          `/signin${SEARCH}`,
          {
            state: {
              localizedErrorMessage:
                'Something went wrong. Please sign in again.',
            },
            replace: false,
          },
        ],
      ]);
      expect(screen.queryByText(SENT)).not.toBeInTheDocument();
    });

    it('leaves the routing to a code check in progress', async () => {
      const session = {
        verifySession: jest.fn().mockReturnValue(new Promise(() => {})),
        sendVerificationCode: jest.fn().mockResolvedValue(undefined),
      } as Partial<Session> as Session;
      renderPage(createMockWebIntegration(), session, {
        machineOn,
        authClient: confirmedClient,
      });
      await userEvent.type(
        screen.getByLabelText('Enter 6-digit code'),
        MOCK_SIGNUP_CODE
      );
      await userEvent.click(submitButton());
      await userEvent.click(
        screen.getByRole('button', { name: 'Email new code.' })
      );
      await flushPromises();

      expect(calls().navigate).toEqual([]);
      expect(screen.queryByText(SENT)).not.toBeInTheDocument();
    });

    describe('when the confirmed status arrives during a code check', () => {
      const INVALID_CODE = AuthUiErrors.INVALID_EXPIRED_OTP_CODE;

      async function resendDuringCheck(
        integration: ConfirmSignupCodeIntegration = createMockWebIntegration()
      ) {
        let acceptCode: () => void = () => {};
        let rejectCode: (error: unknown) => void = () => {};
        const verifySession = jest.fn().mockReturnValueOnce(
          new Promise<void>((resolve, reject) => {
            acceptCode = resolve;
            rejectCode = reject;
          })
        );
        const session = {
          verifySession,
          sendVerificationCode: jest.fn().mockResolvedValue(undefined),
        } as Partial<Session> as Session;
        renderPage(integration, session, {
          machineOn,
          authClient: confirmedClient,
        });
        await userEvent.type(
          screen.getByLabelText('Enter 6-digit code'),
          MOCK_SIGNUP_CODE
        );
        await userEvent.click(submitButton());
        await userEvent.click(
          screen.getByRole('button', { name: 'Email new code.' })
        );
        await flushPromises();
        expect(calls().navigate).toEqual([]);
        return { verifySession, acceptCode, rejectCode };
      }

      it('goes to the next step once when the check rejects', async () => {
        const { rejectCode } = await resendDuringCheck();
        rejectCode(INVALID_CODE);
        await flushPromises();

        expect(calls().navigate).toEqual([
          [`/settings${SEARCH}`, { state: undefined, replace: true }],
        ]);
        expect(
          screen.queryByText(INVALID_CODE.message)
        ).not.toBeInTheDocument();
      });

      it('goes to the next step once when the check succeeds', async () => {
        const { acceptCode } = await resendDuringCheck();
        acceptCode();
        await flushPromises();

        expect(calls().navigate).toHaveLength(1);
      });

      it('goes to sign-in when the check finds a deleted session', async () => {
        const { rejectCode } = await resendDuringCheck();
        rejectCode(AuthUiErrors.INVALID_TOKEN);
        await flushPromises();

        expect(calls().navigate).toEqual([
          [`/signin${SEARCH}`, expect.anything()],
        ]);
      });

      it('does not navigate when the user left before the check rejects', async () => {
        const { rejectCode } = await resendDuringCheck();
        await leavePage();
        rejectCode(INVALID_CODE);
        await flushPromises();

        expect(calls().navigate).toEqual([]);
      });

      it('does not route again after a failed finish or a later rejected code', async () => {
        finishOAuthFlowHandler.mockRejectedValueOnce(new Error('fail'));
        const { verifySession, acceptCode } = await resendDuringCheck(
          createMockOAuthWebIntegration()
        );
        acceptCode();
        await flushPromises();
        expect(screen.getByText('Unexpected error')).toBeInTheDocument();
        expect(finishOAuthFlowHandler).toHaveBeenCalledTimes(1);

        verifySession.mockRejectedValueOnce(INVALID_CODE);
        await userEvent.click(submitButton());
        await flushPromises();
        expect(screen.getByText(INVALID_CODE.message)).toBeInTheDocument();
        expect(finishOAuthFlowHandler).toHaveBeenCalledTimes(1);
      });
    });

    it('does not navigate when the user left before the status result', async () => {
      let resolveStatus: (status: unknown) => void = () => {};
      const pending = new Promise((resolve) => {
        resolveStatus = resolve;
      });
      await resend(
        createMockWebIntegration(),
        clientWithStatus(jest.fn().mockReturnValue(pending))
      );
      await leavePage();
      resolveStatus({ details: { verified: true } });
      await flushPromises();

      expect(calls().navigate).toEqual([]);
    });
  });

  describe('when the session is deleted', () => {
    const signinCall = [
      `/signin${SEARCH}`,
      {
        state: {
          localizedErrorMessage: 'Something went wrong. Please sign in again.',
        },
        replace: false,
      },
    ];
    const submitCode = async () => {
      await userEvent.type(
        screen.getByLabelText('Enter 6-digit code'),
        MOCK_SIGNUP_CODE
      );
      await userEvent.click(submitButton());
    };
    const resendCode = () =>
      userEvent.click(screen.getByRole('button', { name: 'Email new code.' }));

    it.each([
      ['code check', false, submitCode],
      ['code check', true, submitCode],
      ['resend', false, resendCode],
      ['resend', true, resendCode],
    ])(
      '%s with the flag %s: goes to sign-in with the query',
      async (_name, machineOn, triggerCall) => {
        const session = {
          verifySession: jest
            .fn()
            .mockRejectedValue(AuthUiErrors.INVALID_TOKEN),
          sendVerificationCode: jest
            .fn()
            .mockRejectedValue(AuthUiErrors.INVALID_TOKEN),
        } as Partial<Session> as Session;
        renderPage(createMockOAuthWebIntegration(), session, { machineOn });
        await triggerCall();

        await waitFor(() => expect(calls().navigate).toEqual([signinCall]));
        expect(sentEvents()).toEqual(
          machineOn ? ['OAUTH_RECOVERY_FAILED'] : []
        );
      }
    );

    it.each([
      ['code check', submitCode],
      ['resend', resendCode],
    ])(
      '%s: does not navigate when the user already left the page',
      async (_name, triggerCall) => {
        let failRequest: (error: unknown) => void = () => {};
        const pending = new Promise<void>((_resolve, reject) => {
          failRequest = reject;
        });
        const session = {
          verifySession: jest.fn().mockReturnValue(pending),
          sendVerificationCode: jest.fn().mockReturnValue(pending),
        } as Partial<Session> as Session;
        renderPage(createMockOAuthWebIntegration(), session, {
          machineOn: false,
        });
        await triggerCall();
        await leavePage();
        await act(async () => failRequest(AuthUiErrors.INVALID_TOKEN));

        expect(calls().navigate).toEqual([]);
      }
    );

    it('goes to sign-in when the code check fails after the OAuth finish threw', async () => {
      finishOAuthFlowHandler.mockRejectedValueOnce(new Error('fail'));
      const session = {
        verifySession: jest
          .fn()
          .mockResolvedValueOnce(undefined)
          .mockRejectedValue(AuthUiErrors.INVALID_TOKEN),
      } as Partial<Session> as Session;
      renderPage(createMockOAuthWebIntegration(), session, { machineOn: true });
      await submitCode();
      expect(await screen.findByText('Unexpected error')).toBeInTheDocument();

      await userEvent.click(submitButton());
      await waitFor(() => expect(calls().navigate).toEqual([signinCall]));
    });
  });
});
