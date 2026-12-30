/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { useLocation } from 'react-router';
import base32Decode from 'base32-decode';

import {
  decryptRecoveryKeyData,
  getRecoveryKeyIdByUid,
} from 'fxa-auth-client/lib/recoveryKey';
import { useConfig } from '../../../models';
import {
  useAuthClient,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../../models/hooks';

import { AccountRecoveryConfirmKeyLocationState } from './interfaces';
import { PasskeyResetSignals, ResetPasswordIntegration } from '../interfaces';

import AccountRecoveryConfirmKey from '.';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { shouldShowPasskeyResetOption } from '../../../lib/passkeys';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';
import { useMachineSend } from '../../../lib/auth-machine/useMachineSend';

const AccountRecoveryConfirmKeyContainer = ({
  integration,
}: {
  integration: ResetPasswordIntegration;
}) => {
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const authClient = useAuthClient();
  const config = useConfig();
  const ftlMsgResolver = useFtlMsgResolver();
  const location = useLocation();
  const navigateWithQuery = useNavigateWithQuery();
  const sensitiveDataClient = useSensitiveDataClient();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');
  const sendToMachine = useMachineSend(machineOn && !!machine?.state);

  const {
    accountResetToken: previousAccountResetToken,
    code,
    email,
    emailToHashWith,
    estimatedSyncDeviceCount,
    recoveryKeyExists,
    recoveryKeyHint,
    token,
    uid,
    totpExists,
    hasPasskey,
    hasPasskeyWraps,
  } = (location.state as AccountRecoveryConfirmKeyLocationState) || {};

  // Built once and spread, so a new signal is one edit rather than one per
  // navigate target — an omission arrives undefined and fails closed silently.
  const passkeySignals: PasskeyResetSignals = { hasPasskey, hasPasskeyWraps };

  const showPasskeyOption = shouldShowPasskeyResetOption(config, {
    ...passkeySignals,
    serviceRequiresKeys: integration.isSync(),
    requireHasPasskey: true,
  });

  // The password forgot code can only be used once to retrieve `accountResetToken`
  // so we set its value after the first request for subsequent requests.
  const [accountResetToken, setAccountResetToken] = useState(
    previousAccountResetToken || ''
  );

  const getRecoveryBundleAndNavigate = async (
    fetchedAccountResetToken: string,
    recoveryKey: string
  ) => {
    const decodedRecoveryKey = base32Decode(recoveryKey, 'Crockford');
    const uint8RecoveryKey = new Uint8Array(decodedRecoveryKey);
    const recoveryKeyId = await getRecoveryKeyIdByUid(uint8RecoveryKey, uid);

    const { recoveryData } = await authClient.getRecoveryKey(
      fetchedAccountResetToken,
      recoveryKeyId
    );

    const { kB } = await decryptRecoveryKeyData(
      uint8RecoveryKey,
      // A legacy key can have null data, which fails to decrypt.
      recoveryData as string,
      uid
    );

    sensitiveDataClient.DecryptedRecoveryKeyData = { kB };

    const { handled } = await sendToMachine(
      { type: 'RECOVERY_KEY_OK', recoveryKeyId },
      { accountResetToken: fetchedAccountResetToken }
    );
    if (!handled) {
      navigateWithQuery('/account_recovery_reset_password', {
        state: {
          accountResetToken: fetchedAccountResetToken,
          email,
          emailToHashWith,
          estimatedSyncDeviceCount,
          kB,
          recoveryKeyId,
          ...passkeySignals,
        },
        replace: true,
      });
    }
  };

  const verifyRecoveryKey = async (recoveryKey: string) => {
    try {
      let fetchedAccountResetToken = accountResetToken;
      if (!fetchedAccountResetToken) {
        const verifyCodeResult = await authClient.passwordForgotVerifyCode(
          code,
          token
        );
        fetchedAccountResetToken = verifyCodeResult.accountResetToken;
        setAccountResetToken(fetchedAccountResetToken);
      }
      await getRecoveryBundleAndNavigate(fetchedAccountResetToken, recoveryKey);
    } catch (error) {
      const localizedBannerMessage = getLocalizedErrorMessage(
        ftlMsgResolver,
        error
      );
      setErrorMessage(localizedBannerMessage);
    }
  };

  return (
    <AccountRecoveryConfirmKey
      {...{
        accountResetToken,
        code,
        email,
        emailToHashWith,
        errorMessage,
        estimatedSyncDeviceCount,
        isSubmitDisabled,
        recoveryKeyExists,
        recoveryKeyHint,
        setErrorMessage,
        setIsSubmitDisabled,
        token,
        verifyRecoveryKey,
        uid,
        totpExists,
        ...passkeySignals,
        showPasskeyOption,
      }}
    />
  );
};

export default AccountRecoveryConfirmKeyContainer;
