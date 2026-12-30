/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { useLocation } from 'react-router';
import { useAuthClient, useConfig, useFtlMsgResolver } from '../../../models';
import ConfirmTotpResetPassword from '.';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { CompleteResetPasswordLocationState } from '../CompleteResetPassword/interfaces';
import { PasskeyResetSignals, ResetPasswordIntegration } from '../interfaces';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { shouldShowPasskeyResetOption } from '../../../lib/passkeys';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';
import { useMachineSend } from '../../../lib/auth-machine/useMachineSend';

const ConfirmTotpResetPasswordContainer = ({
  integration,
}: {
  integration: ResetPasswordIntegration;
}) => {
  const authClient = useAuthClient();
  const config = useConfig();
  const location = useLocation();
  const {
    code,
    email,
    token,
    emailToHashWith,
    recoveryKeyExists,
    estimatedSyncDeviceCount,
    uid,
    hasPasskey,
    hasPasskeyWraps,
  } = location.state as CompleteResetPasswordLocationState;

  // Built once and spread, so a new signal is one edit rather than one per
  // navigate target — an omission arrives undefined and fails closed silently.
  const passkeySignals: PasskeyResetSignals = { hasPasskey, hasPasskeyWraps };

  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');
  const sendToMachine = useMachineSend(machineOn && !!machine?.state);

  const showPasskeyOption = shouldShowPasskeyResetOption(config, {
    ...passkeySignals,
    serviceRequiresKeys: integration.isSync(),
    requireHasPasskey: true,
  });

  const [codeErrorMessage, setCodeErrorMessage] = useState<string>('');

  const onSuccess = async () => {
    const { handled } = await sendToMachine(
      { type: 'RESET_2FA_OK' },
      { code, token }
    );
    if (!handled) {
      navigateWithQuery('/complete_reset_password', {
        state: {
          code,
          email,
          emailToHashWith,
          estimatedSyncDeviceCount,
          recoveryKeyExists,
          token,
          uid,
          ...passkeySignals,
        },
        replace: true,
      });
    }
  };

  const verifyCode = async (totpCode: string) => {
    setCodeErrorMessage('');
    try {
      const result = await authClient.checkTotpTokenCodeWithPasswordForgotToken(
        token,
        totpCode
      );
      if (result.success) {
        await onSuccess();
      } else {
        setCodeErrorMessage(
          getLocalizedErrorMessage(
            ftlMsgResolver,
            AuthUiErrors.INVALID_OTP_CODE
          )
        );
      }
    } catch (error) {
      setCodeErrorMessage(getLocalizedErrorMessage(ftlMsgResolver, error));
    }
  };

  const onTroubleWithCode = async () => {
    const { handled } = await sendToMachine(
      { type: 'TROUBLE_WITH_CODE' },
      { code, token }
    );
    if (!handled) {
      const nextRoute = '/reset_password_totp_recovery_choice';

      navigateWithQuery(nextRoute, {
        state: {
          code,
          email,
          emailToHashWith,
          estimatedSyncDeviceCount,
          recoveryKeyExists,
          token,
          uid,
          ...passkeySignals,
        },
        replace: false,
      });
    }
  };

  return (
    <ConfirmTotpResetPassword
      {...{
        verifyCode,
        codeErrorMessage,
        setCodeErrorMessage,
        onTroubleWithCode,
        email,
        showPasskeyOption,
      }}
    />
  );
};

export default ConfirmTotpResetPasswordContainer;
