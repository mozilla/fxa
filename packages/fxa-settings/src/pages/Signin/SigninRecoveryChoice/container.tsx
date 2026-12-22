/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router';
import SigninRecoveryChoice from '.';
import {
  Integration,
  useAuthClient,
  useConfig,
  useFtlMsgResolver,
} from '../../../models';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import { SigninLocationState } from '../interfaces';
import { getSigninState } from '../utils';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { formatPhoneNumber } from '../../../lib/recovery-phone-utils';
import { getHandledError, HandledError } from '../../../lib/error-utils';
import AppLayout from '../../../components/AppLayout';

export const SigninRecoveryChoiceContainer = ({
  integration,
  setCurrentSplitLayout,
}: {
  integration: Integration;
  setCurrentSplitLayout?: (value: boolean) => void;
}) => {
  const authClient = useAuthClient();
  const location = useLocation() as ReturnType<typeof useLocation> & {
    state: SigninLocationState;
  };
  const navigateWithQuery = useNavigateWithQuery();
  const ftlMsgResolver = useFtlMsgResolver();
  const signinState = getSigninState(location.state);
  const config = useConfig();
  const machine = useAuthMachine();
  // A ref, because a send changes the machine state and must not rerun the effect below.
  const machineSend = useRef(machine?.send);
  machineSend.current =
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.recoveryChoice'
      ? machine.send
      : undefined;
  const backSent = useRef(false);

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

  useEffect(() => {
    if (!signinState || !signinState.sessionToken) {
      return;
    }

    const fetchData = async () => {
      let backupCodesSuccess = false;
      let phoneSuccess = false;

      // Fetch backup codes
      try {
        const { count } = await authClient.getRecoveryCodesExist(
          signinState.sessionToken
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
          await authClient.recoveryPhoneGet(signinState.sessionToken);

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
          phoneSuccess = true;
        }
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
  }, [authClient, signinState]);

  // handlePhoneChoice should return an AuthUiError if sending fails, undefined if succeeds
  const handlePhoneChoice = useCallback(async () => {
    if (!signinState || !signinState.sessionToken) {
      return AuthUiErrors.UNEXPECTED_ERROR;
    }
    try {
      await authClient.recoveryPhoneSigninSendCode(signinState.sessionToken);
      return undefined;
    } catch (err) {
      if (err && typeof err === 'object' && 'errno' in err) {
        if (err.errno === AuthUiErrors.INVALID_TOKEN.errno) {
          navigateWithQuery('/signin');
          return;
        }
        return err;
      }
      return AuthUiErrors.UNEXPECTED_ERROR;
    }
  }, [authClient, signinState, navigateWithQuery]);

  const redirectToSignin = useCallback(() => {
    navigateWithQuery('/signin');
  }, [navigateWithQuery]);

  const redirectToRecoveryCode = useCallback(() => {
    navigateWithQuery('/signin_recovery_code', {
      state: { signinState },
      replace: true,
    });
  }, [navigateWithQuery, signinState]);

  const handleDataFetchError = useCallback(() => {
    if (dataFetchError?.errno === AuthUiErrors.INVALID_TOKEN.errno) {
      if (backSent.current) return;
      if (machineSend.current) {
        backSent.current = true;
        machineSend.current({ type: 'BACK' });
      } else {
        redirectToSignin();
      }
    } else {
      redirectToRecoveryCode();
    }
  }, [dataFetchError, redirectToSignin, redirectToRecoveryCode]);

  const autoSendPhoneCode = useCallback(async () => {
    setAutoSendAttempted(true);
    autoSendInProgress.current = true;

    const error = await handlePhoneChoice();
    // Always navigate, but pass error flag if send failed
    navigateWithQuery('/signin_recovery_phone', {
      state: {
        signinState,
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
    signinState,
    phoneData.lastFourPhoneDigits,
    numBackupCodes,
  ]);

  // Handle all navigation logic in a single effect with clear priority order
  useEffect(() => {
    // Priority 1: Missing signinState or sessionToken
    if (!signinState || !signinState.sessionToken) {
      redirectToSignin();
      return;
    }

    // Priority 2: Data fetch error
    if (dataFetchError) {
      handleDataFetchError();
      return;
    }

    // Priority 3: Still loading - don't make any navigation decisions yet
    if (loading) {
      return;
    }

    // Priority 4: No phone available
    if (!phoneData.phoneNumber) {
      redirectToRecoveryCode();
      return;
    }

    // Priority 5: Auto-send SMS if only phone is available (no backup codes)
    if (!autoSendAttempted && numBackupCodes === 0) {
      autoSendPhoneCode();
      return;
    }
  }, [
    signinState,
    dataFetchError,
    loading,
    phoneData.phoneNumber,
    autoSendAttempted,
    numBackupCodes,
    redirectToSignin,
    handleDataFetchError,
    redirectToRecoveryCode,
    autoSendPhoneCode,
  ]);

  const cmsInfo = integration.getCmsInfo();
  const splitLayout = cmsInfo?.SigninRecoveryChoicePage?.splitLayout;

  if (!signinState || !signinState.sessionToken) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  const shouldLoadInCard = loading || !phoneData.phoneNumber || !numBackupCodes;

  return (
    <SigninRecoveryChoice
      maskedPhoneNumber={phoneData.maskedPhoneNumber}
      lastFourPhoneDigits={phoneData.lastFourPhoneDigits}
      {...{
        handlePhoneChoice,
        numBackupCodes,
        signinState,
        integration,
        loading: shouldLoadInCard,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default SigninRecoveryChoiceContainer;
