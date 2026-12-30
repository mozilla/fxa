/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act } from '@testing-library/react';
import {
  leavePage,
  moveMachine,
  navigateCalls,
  renderInResetMachine,
  runResetWithDrop,
  legacyNavigates,
} from '../../../lib/auth-machine/mocks';
import { MOCK_EMAIL } from '../../mocks';
import ResetPasswordContainer from './container';
import { ResetPasswordProps } from './interfaces';
import { ResetPasswordIntegration } from '../interfaces';
import { MozServices } from '../../../lib/types';

let mockFlows: string[] = [];
const mockSendOtp = jest.fn();
jest.mock('../../../models', () => ({
  __esModule: true,
  useAuthClient: () => ({ passwordForgotSendOtp: mockSendOtp }),
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let capturedProps: ResetPasswordProps | undefined;
jest.mock('.', () => (props: ResetPasswordProps) => {
  capturedProps = props;
  return null;
});

const mockIntegration: ResetPasswordIntegration = {
  isSync: () => false,
  getCmsInfo: () => undefined,
};

const FLOW_PARAMS = {
  flowId: 'a'.repeat(64),
  flowBeginTime: 1700000000000,
};

describe.each([
  ['off', []],
  ['on', ['reset']],
])('ResetPasswordContainer with the reset flow %s', (_label, flows) => {
  afterEach(() => {
    if (flows.length) expect(legacyNavigates(mockNavigate)).toEqual([]);
  });

  beforeEach(() => {
    mockFlows = flows;
    capturedProps = undefined;
    mockSendOtp.mockReset();
    mockNavigate.mockReset();
    renderInResetMachine(
      <ResetPasswordContainer
        flowQueryParams={FLOW_PARAMS}
        integration={mockIntegration}
        serviceName={MozServices.Default}
        setCurrentSplitLayout={jest.fn()}
      />,
      { navigate: mockNavigate, pathname: '/reset_password' }
    );
  });

  it('navigates to /confirm_reset_password with the email and metrics context after the OTP is sent', async () => {
    mockSendOtp.mockResolvedValueOnce({});

    await act(async () => {
      await capturedProps!.requestResetPasswordCode(MOCK_EMAIL);
    });

    const metricsContext = mockSendOtp.mock.calls[0][1].metricsContext;
    expect(metricsContext).toMatchObject({ flowId: FLOW_PARAMS.flowId });
    expect(navigateCalls(mockNavigate)).toEqual([
      [
        '/confirm_reset_password',
        { state: { email: MOCK_EMAIL, metricsContext }, replace: false },
      ],
    ]);
  });

  it('stays and shows an error when the OTP send rejects', async () => {
    mockSendOtp.mockRejectedValueOnce(new Error('nope'));

    await act(async () => {
      await capturedProps!.requestResetPasswordCode(MOCK_EMAIL);
    });

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(capturedProps!.errorMessage).toBe('Unexpected error');
  });
});

it('uses the legacy navigate when the route gives no machine state', async () => {
  mockFlows = ['reset'];
  mockSendOtp.mockResolvedValueOnce({});
  mockNavigate.mockReset();
  // The route accepts /reset_password/*, but stateFromRoute knows only the exact path.
  renderInResetMachine(
    <ResetPasswordContainer
      flowQueryParams={FLOW_PARAMS}
      integration={mockIntegration}
      serviceName={MozServices.Default}
      setCurrentSplitLayout={jest.fn()}
    />,
    { navigate: mockNavigate, pathname: '/reset_password/extra' }
  );

  await act(async () => {
    await capturedProps!.requestResetPasswordCode(MOCK_EMAIL);
  });

  expect(legacyNavigates(mockNavigate)).toHaveLength(1);
  expect(mockNavigate.mock.calls[0][0]).toBe('/confirm_reset_password');
});

it.each([
  { when: 'the user leaves the page', drop: leavePage, events: [] },
  {
    when: 'the state changes',
    drop: () => moveMachine({ type: 'RESET_OTP_SENT' }),
    events: ['RESET_OTP_SENT', 'RESET_OTP_SENT'],
  },
])(
  'navigates once as with the flow off when $when before the OTP is sent',
  async ({ drop, events }) => {
    const { off, on } = await runResetWithDrop({
      navigate: mockNavigate,
      setFlows: (flows) => (mockFlows = flows),
      ui: (
        <ResetPasswordContainer
          flowQueryParams={FLOW_PARAMS}
          integration={mockIntegration}
          serviceName={MozServices.Default}
          setCurrentSplitLayout={jest.fn()}
        />
      ),
      pathname: '/reset_password',
      request: mockSendOtp,
      response: {},
      submit: () => capturedProps!.requestResetPasswordCode(MOCK_EMAIL),
      drop,
    });

    expect(off.legacy).toEqual([
      [
        '/confirm_reset_password',
        {
          state: {
            email: MOCK_EMAIL,
            metricsContext: expect.objectContaining({
              flowId: FLOW_PARAMS.flowId,
            }),
          },
        },
      ],
    ]);
    expect(on).toEqual({ legacy: off.legacy, events });
  }
);
