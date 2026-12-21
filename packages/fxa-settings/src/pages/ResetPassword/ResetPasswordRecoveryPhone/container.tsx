/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';
import ResetPasswordRecoveryPhone from '.';
import { getHandledError } from '../../../lib/error-utils';
import { ResetPasswordRecoveryPhoneLocationState } from './interfaces';
import { useAuthClient } from '../../../models';
import { ResetPasswordIntegration } from '../interfaces';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';

const ResetPasswordRecoveryPhoneContainer = ({
  integration,
}: {
  integration: ResetPasswordIntegration;
}) => {
  const authClient = useAuthClient();
  const navigateWithQuery = useNavigateWithQuery();
  const machine = useAuthMachine();
  // The provider holds this state only when the reset flow is on.
  const machineOn = machine?.state?.name === 'resetPassword.recoveryPhone';

  const locationState = useLocation() as ReturnType<typeof useLocation> & {
    state: ResetPasswordRecoveryPhoneLocationState;
  };

  const {
    lastFourPhoneDigits = '',
    sendError,
    numBackupCodes,
  } = locationState.state;

  const handleSuccess = async () => {
    try {
      if (machineOn && machine) {
        const { code, token } = locationState.state;
        await machine.send({ type: 'RESET_2FA_OK' }, { code, token });
      } else {
        navigateWithQuery('/complete_reset_password', {
          state: locationState.state,
          replace: true,
        });
      }
    } catch (error) {
      throw error;
    }
  };

  const verifyCode = async (otpCode: string) => {
    try {
      await authClient.recoveryPhoneResetPasswordConfirm(
        locationState.state.token,
        otpCode
      );

      await handleSuccess();
      return;
    } catch (err) {
      const { error: handledError } = getHandledError(err);
      return handledError;
    }
  };

  const resendCode = async () => {
    try {
      await authClient.recoveryPhonePasswordResetSendCode(
        locationState.state.token
      );
      return;
    } catch (err) {
      const { error: handledError } = getHandledError(err);
      return handledError;
    }
  };

  return (
    <ResetPasswordRecoveryPhone
      {...{
        lastFourPhoneDigits,
        verifyCode,
        resendCode,
        sendError,
        numBackupCodes,
        location: locationState,
        integration,
      }}
    />
  );
};

export default ResetPasswordRecoveryPhoneContainer;
