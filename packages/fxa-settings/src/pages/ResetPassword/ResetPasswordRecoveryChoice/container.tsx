/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useEffect, useState, useCallback, useRef } from 'react';
import { useLocation } from 'react-router';
import ResetPasswordRecoveryChoice from '.';
import { useNavigateWithQuery } from '../../../lib/hooks';
import {
  AuthUiErrorNos,
  AuthUiErrors,
} from '../../../lib/auth-errors/auth-errors';
import { CompleteResetPasswordLocationState } from '../CompleteResetPassword/interfaces';
import { getHandledError, HandledError } from '../../../lib/error-utils';
import { useAuthClient, useFtlMsgResolver } from '../../../models';
import { formatPhoneNumber } from '../../../lib/recovery-phone-utils';
import AppLayout from '../../../components/AppLayout';
import { decideRecoveryChoice } from '../../../lib/auth-machine/reset';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';

export const ResetPasswordRecoveryChoiceContainer = () => {
  const authClient = useAuthClient();
  const locationState = useLocation() as ReturnType<typeof useLocation> & {
    state: CompleteResetPasswordLocationState;
  };
  const navigateWithQuery = useNavigateWithQuery();
  const ftlMsgResolver = useFtlMsgResolver();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');

  const [numBackupCodes, setNumBackupCodes] = useState<number>(0);
  const [phoneData, setPhoneData] = useState({
    phoneNumber: '',
    nationalFormat: '',
    maskedPhoneNumber: '',
    lastFourPhoneDigits: '',
  });
  const [loading, setLoading] = useState(true);
  const [dataFetchError, setDataFetchError] = useState<HandledError>();
  const [autoSendAttempted, setAutoSendAttempted] = useState(false);
  const autoSendInProgress = useRef(false);
  const fetchResultSent = useRef(false);
  const machineAutoSendStarted = useRef(false);

  useEffect(() => {
    if (!locationState || !locationState.state.token) {
      return;
    }

    const fetchData = async () => {
      let backupCodesSuccess = false;
      let phoneSuccess = false;

      // Fetch backup codes
      try {
        const { count } =
          await authClient.getRecoveryCodesExistWithPasswordForgotToken(
            locationState.state.token
          );
        count && setNumBackupCodes(count);
        backupCodesSuccess = true;
      } catch (err) {
        const handledError = getHandledError(err);
        // Critical errors should stop everything
        if (handledError.error.errno === AuthUiErrors.INVALID_TOKEN.errno) {
          setDataFetchError(handledError.error);
          setLoading(false);
          return;
        }
        // Non-critical errors - continue trying phone
      }

      // Fetch phone data
      try {
        const { phoneNumber, nationalFormat } =
          await authClient.recoveryPhoneGetWithPasswordForgotToken(
            locationState.state.token
          );

        if (phoneNumber) {
          const { maskedPhoneNumber, lastFourPhoneDigits } = formatPhoneNumber({
            phoneNumber,
            nationalFormat: nationalFormat ?? null,
            ftlMsgResolver,
          });
          setPhoneData({
            phoneNumber,
            nationalFormat: nationalFormat ?? '',
            maskedPhoneNumber,
            lastFourPhoneDigits,
          });
        }
        phoneSuccess = true;
      } catch (err) {
        const handledError = getHandledError(err);
        // Critical errors should stop everything
        if (handledError.error.errno === AuthUiErrors.INVALID_TOKEN.errno) {
          setDataFetchError(handledError.error);
          setLoading(false);
          return;
        }
        // Non-critical errors - continue
      }

      // Only set error if BOTH APIs failed
      if (!backupCodesSuccess && !phoneSuccess) {
        setDataFetchError({
          errno: 999,
          message: 'Failed to fetch recovery methods',
        });
      }

      setLoading(false);
    };
    fetchData();
    // excluding ftlMsgResolver as it is causing re-renders
    // but should be stable and not changing at runtime
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authClient, locationState]);

  // handlePhoneChoice should return an AuthUiError if sending fails, undefined if succeeds
  const handlePhoneChoice = useCallback(async () => {
    if (!locationState || !locationState.state.token) {
      return AuthUiErrors.UNEXPECTED_ERROR;
    }
    try {
      await authClient.recoveryPhonePasswordResetSendCode(
        locationState.state.token
      );
      return undefined;
    } catch (err) {
      if (err.errno && AuthUiErrorNos[err.errno]) {
        if (err.errno === AuthUiErrors.INVALID_TOKEN.errno) {
          navigateWithQuery('/reset_password');
          return;
        }
        return err;
      }
      return AuthUiErrors.UNEXPECTED_ERROR;
    }
  }, [authClient, locationState, navigateWithQuery]);

  const redirectToResetPassword = useCallback(() => {
    navigateWithQuery('/reset_password');
  }, [navigateWithQuery]);

  const redirectToBackupCodes = useCallback(() => {
    navigateWithQuery('/confirm_backup_code_reset_password', {
      state: locationState.state,
      replace: true,
    });
  }, [navigateWithQuery, locationState]);

  const autoSendPhoneCode = useCallback(async () => {
    setAutoSendAttempted(true);
    autoSendInProgress.current = true;

    const error = await handlePhoneChoice();
    navigateWithQuery('/reset_password_recovery_phone', {
      state: {
        ...locationState.state,
        lastFourPhoneDigits: phoneData.lastFourPhoneDigits,
        sendError: error,
        numBackupCodes,
      },
      replace: true,
    });
    autoSendInProgress.current = false;
  }, [
    handlePhoneChoice,
    navigateWithQuery,
    locationState,
    phoneData.lastFourPhoneDigits,
    numBackupCodes,
  ]);

  useEffect(() => {
    // Without a token the slice has no state, so the legacy redirect runs.
    if (machineOn && machine?.state && locationState.state?.token) {
      if (loading || fetchResultSent.current) return;
      fetchResultSent.current = true;
      const { code, token } = locationState.state;
      machine.send(
        dataFetchError
          ? { type: 'RECOVERY_METHODS_FAILED', errno: dataFetchError.errno }
          : {
              type: 'RECOVERY_METHODS_LOADED',
              hasPhone: !!phoneData.phoneNumber,
              numBackupCodes,
              lastFourPhoneDigits: phoneData.lastFourPhoneDigits,
            },
        { code, token }
      );
      return;
    }
    switch (
      decideRecoveryChoice({
        hasToken: !(!locationState || !locationState.state.token),
        dataFetchErrno: dataFetchError?.errno,
        loading,
        hasPhone: !!phoneData.phoneNumber,
        autoSendAttempted,
        numBackupCodes,
      })
    ) {
      case 'redirect-reset':
        redirectToResetPassword();
        break;
      case 'backup-codes':
        redirectToBackupCodes();
        break;
      case 'auto-send-phone':
        autoSendPhoneCode();
        break;
    }
  }, [
    machineOn,
    machine,
    locationState,
    dataFetchError,
    loading,
    phoneData.phoneNumber,
    phoneData.lastFourPhoneDigits,
    autoSendAttempted,
    numBackupCodes,
    redirectToResetPassword,
    redirectToBackupCodes,
    autoSendPhoneCode,
  ]);

  // The slice only marks the auto-send; the page sends the code, then reports it.
  const machineAutoSend =
    machineOn && !!machine?.state?.context?.autoSendAttempted;
  useEffect(() => {
    if (!machineAutoSend || !machine || machineAutoSendStarted.current) return;
    machineAutoSendStarted.current = true;
    (async () => {
      const sendError = await handlePhoneChoice();
      const { code, token } = locationState.state;
      await machine.send(
        { type: 'PHONE_CODE_SENT', sendError },
        { code, token }
      );
    })();
  }, [machineAutoSend, machine, handlePhoneChoice, locationState]);

  if (!locationState || !locationState.state.token) {
    return <AppLayout loading />;
  }

  if (loading) {
    return <AppLayout loading />;
  }

  if (!phoneData.phoneNumber) {
    return <AppLayout loading />;
  } else if (!numBackupCodes || numBackupCodes === 0) {
    // Don't do anything here; auto-send is handled in useEffect above
    return <AppLayout loading />;
  }

  return (
    <ResetPasswordRecoveryChoice
      maskedPhoneNumber={phoneData.maskedPhoneNumber}
      lastFourPhoneDigits={phoneData.lastFourPhoneDigits}
      {...{
        handlePhoneChoice,
        numBackupCodes,
        completeResetPasswordLocationState: locationState.state,
      }}
    />
  );
};

export default ResetPasswordRecoveryChoiceContainer;
