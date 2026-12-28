/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { useAuthClient, useFtlMsgResolver } from '../../../models';

import { ResetPasswordContainerProps } from './interfaces';
import { queryParamsToMetricsContext } from '../../../lib/metrics';
import ResetPassword from '.';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';
import { useMachineSend } from '../../../lib/auth-machine/useMachineSend';

const ResetPasswordContainer = ({
  flowQueryParams = {},
  serviceName,
  setCurrentSplitLayout,
}: ResetPasswordContainerProps) => {
  const authClient = useAuthClient();
  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');
  const sendToMachine = useMachineSend(machineOn && !!machine?.state);

  const [errorMessage, setErrorMessage] = useState<string>('');

  let localizedErrorMessage = '';

  const requestResetPasswordCode = async (email: string) => {
    const metricsContext = queryParamsToMetricsContext(flowQueryParams);
    const options = {
      metricsContext,
    };
    try {
      await authClient.passwordForgotSendOtp(email, options);
      const { handled } = await sendToMachine({
        type: 'RESET_OTP_SENT',
        email,
        metricsContext,
      });
      if (!handled) {
        navigateWithQuery('/confirm_reset_password', {
          state: { email, metricsContext },
        });
      }
    } catch (err) {
      localizedErrorMessage = getLocalizedErrorMessage(ftlMsgResolver, err);
      setErrorMessage(localizedErrorMessage);
    }
  };

  return (
    <ResetPassword
      {...{
        errorMessage,
        requestResetPasswordCode,
        serviceName,
        setErrorMessage,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default ResetPasswordContainer;
