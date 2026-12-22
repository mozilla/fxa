/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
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
import { AuthMachineProvider } from '../../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../../lib/auth-machine/effects';
import { buildAuthMachineFacts } from '../../../lib/auth-machine/facts';
import { definedArgs, navigateCalls } from '../../../lib/auth-machine/mocks';
import {
  reduceSignup,
  signupSlice,
} from '../../../lib/auth-machine/signup-slice';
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
import { ConfirmSignupCodeIntegration } from './interfaces';
import {
  MOCK_SIGNUP_CODE,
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
        } as Partial<EffectEnv> as EffectEnv
      }
      facts={buildAuthMachineFacts(integration, search, redirectAllowlist)}
    >
      {children}
    </AuthMachineProvider>
  );
};

async function confirm(
  integration: ConfirmSignupCodeIntegration,
  { machineOn, origin }: { machineOn: boolean; origin?: string }
) {
  const config = {
    ...getDefault(),
    featureFlags: { authStateMachineFlows: machineOn ? ['signup'] : [] },
  };
  const session = {
    verifySession: jest.fn().mockResolvedValue(true),
  } as Partial<Session> as Session;
  renderWithLocalizationProvider(
    <AppContext.Provider value={mockAppContext({ config, session })}>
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
          <ConfirmSignupCode
            {...{ integration, finishOAuthFlowHandler, origin }}
            flowQueryParams={{ flowId: MOCK_FLOW_ID }}
            email={MOCK_EMAIL}
            uid={MOCK_UID}
            sessionToken={MOCK_SESSION_TOKEN}
            keyFetchToken={MOCK_KEY_FETCH_TOKEN}
            unwrapBKey={MOCK_UNWRAP_BKEY}
          />
        </Machine>
      </MemoryRouter>
    </AppContext.Provider>
  );
  await userEvent.type(
    screen.getByLabelText('Enter 6-digit code'),
    MOCK_SIGNUP_CODE
  );
  await userEvent.click(submitButton());
  // The routing runs after `await GleanMetrics.isDone()`.
  await waitFor(() => expect(session.verifySession).toHaveBeenCalledTimes(1));
  await act(async () => {});
}

// The resend button is the other button on the page.
const submitButton = () =>
  screen
    .getAllByRole('button')
    .find((button) => button.getAttribute('type') === 'submit')!;

function calls() {
  return {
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

const createAal2Integration = () => {
  const integration = createMockOAuthWebIntegration();
  integration.data.acrValues = 'AAL2';
  return integration;
};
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

  it.each<[string, () => ConfirmSignupCodeIntegration, number]>([
    ['Sync desktop v3', createSyncV3Integration, 0],
    ['OAuth Sync', () => createMockOAuthNativeIntegration(), 1],
    [
      'VPN',
      () => createMockOAuthNativeIntegration(false, OAuthNativeServices.Vpn),
      1,
    ],
    ['Relay', () => createMockOAuthNativeIntegration(false), 1],
    ['OAuth web with 2FA', createAal2Integration, 0],
  ])(
    '%s: runs the legacy code and sends no event',
    async (_name, createIntegration, finishCalls) => {
      const { off, on } = await confirmOffAndOn(createIntegration, 'signup');
      expect(on).toEqual(off);
      expect(on.navigate).toHaveLength(1);
      expect(on.finish).toHaveLength(finishCalls);
      expect(signupSlice.reduce).not.toHaveBeenCalled();
    }
  );

  it.each<[string, () => ConfirmSignupCodeIntegration]>([
    ['Sync desktop v3', createSyncV3Integration],
    ['OAuth Sync', () => createMockOAuthNativeIntegration()],
  ])(
    '%s: reduceSignup navigates as the page does with the flag off',
    async (_name, createIntegration) => {
      const integration = createIntegration();
      await confirm(integration, { machineOn: false, origin: 'signup' });

      const facts = buildAuthMachineFacts(
        integration as Integration,
        SEARCH,
        getDefault().redirectAllowlist
      );
      const context = { origin: 'signup' };
      let transition = reduceSignup(
        { name: 'verifying.signupCode', context },
        { type: 'SIGNUP_CODE_OK' },
        facts
      )!;
      if (transition.state.name === 'finalizing.resolvingOAuth') {
        transition = reduceSignup(
          transition.state,
          { type: 'OAUTH_RESOLVED' },
          facts
        )!;
      }
      const navigations = transition.effects.flatMap((effect) =>
        effect.type === 'NAVIGATE'
          ? [[effect.to, { state: effect.state, replace: !!effect.replace }]]
          : []
      );
      expect(navigations).toHaveLength(1);
      expect(navigations).toEqual(navigateCalls(mockNavigate));
    }
  );
});
