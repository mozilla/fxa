/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { MemoryRouter } from 'react-router';
import { act } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';

import { MOCK_EMAIL } from '../../mocks';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { MozServices } from '../../../lib/types';
import ResetPasswordContainer from './container';
import { ResetPasswordProps } from './interfaces';

const mockPasswordForgotSendOtp = jest.fn();
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => ({ passwordForgotSendOtp: mockPasswordForgotSendOtp }),
  useFtlMsgResolver: () => ({
    getMsg: (_id: string, fallback: string) => fallback,
  }),
}));

const mockNavigate = jest.fn();
jest.mock('../../../lib/hooks', () => ({
  useNavigateWithQuery: () => mockNavigate,
}));

let capturedProps: ResetPasswordProps | undefined;
jest.mock('.', () => (props: ResetPasswordProps) => {
  capturedProps = props;
  return null;
});

const FLOW_QUERY_PARAMS = {
  deviceId: '00112233445566778899aabbccddeeff',
  flowBeginTime: 1700000000000,
  flowId: '00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff',
};

function renderComponent() {
  renderWithLocalizationProvider(
    <MemoryRouter>
      <ResetPasswordContainer
        flowQueryParams={FLOW_QUERY_PARAMS}
        integration={{ isSync: () => false, getCmsInfo: () => undefined }}
        serviceName={MozServices.Default}
        setCurrentSplitLayout={jest.fn()}
      />
    </MemoryRouter>
  );
}

describe('ResetPasswordContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('starts with an empty error message', () => {
    renderComponent();

    expect(capturedProps!.errorMessage).toBe('');
  });

  it('sends the OTP with the metrics context, then pushes /confirm_reset_password', async () => {
    mockPasswordForgotSendOtp.mockResolvedValue({});
    renderComponent();

    await act(() => capturedProps!.requestResetPasswordCode(MOCK_EMAIL));

    const metricsContext = {
      deviceId: FLOW_QUERY_PARAMS.deviceId,
      flowBeginTime: FLOW_QUERY_PARAMS.flowBeginTime,
      flowId: FLOW_QUERY_PARAMS.flowId,
    };
    expect(mockPasswordForgotSendOtp).toHaveBeenCalledWith(MOCK_EMAIL, {
      metricsContext,
    });
    expect(mockNavigate).toHaveBeenCalledWith('/confirm_reset_password', {
      state: { email: MOCK_EMAIL, metricsContext },
    });
  });

  it('shows the localized error and does not navigate when sending the OTP fails', async () => {
    mockPasswordForgotSendOtp.mockRejectedValue({
      errno: AuthUiErrors.UNKNOWN_ACCOUNT.errno,
    });
    renderComponent();

    await act(() => capturedProps!.requestResetPasswordCode(MOCK_EMAIL));

    expect(capturedProps!.errorMessage).toBe(
      AuthUiErrors.UNKNOWN_ACCOUNT.message
    );
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
