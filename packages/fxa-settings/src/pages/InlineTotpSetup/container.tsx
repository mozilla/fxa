/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';
import { useNavigateWithQuery } from '../../lib/hooks';
import { useCallback, useEffect, useState, useRef } from 'react';
import * as Sentry from '@sentry/browser';
import InlineTotpSetup from '.';
import InlineTotpEnrolment from './InlineTotpEnrolment';
import { MfaReason, MozServices } from '../../lib/types';
import AppLayout from '../../components/AppLayout';
import { Integration, useSession, useAuthClient } from '../../models';
import { MfaGuardCore } from '../../components/Settings/MfaGuard';
import { getSigninState } from '../Signin/utils';
import { SigninLocationState } from '../Signin/interfaces';
import { QueryParams } from '../..';
import { queryParamsToMetricsContext } from '../../lib/metrics';
import { NavTo } from './interfaces';
import { routeInlineTotpSetupGuard } from '../../lib/auth-machine/inline';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../lib/auth-machine/flag';
import { useMachineSend } from '../../lib/auth-machine/useMachineSend';
import {
  SIGNUP_DONE,
  withoutTokens,
} from '../../lib/auth-machine/signup-slice';

export const InlineTotpSetupContainer = ({
  isSignedIn,
  integration,
  serviceName,
  flowQueryParams,
}: {
  isSignedIn: boolean;
  integration: Integration;
  serviceName: MozServices;
  flowQueryParams: QueryParams;
}) => {
  const [sessionVerified, setSessionVerified] = useState<boolean | undefined>(
    undefined
  );
  const [totpStatus, setTotpStatus] = useState<
    { exists: boolean; verified: boolean } | undefined
  >(undefined);
  const [totpStatusLoading, setTotpStatusLoading] = useState(true);

  const location = useLocation() as ReturnType<typeof useLocation> & {
    state: SigninLocationState;
  };
  const navigateWithQuery = useNavigateWithQuery();
  const session = useSession();
  const authClient = useAuthClient();
  const metricsContext = queryParamsToMetricsContext(flowQueryParams);
  const isTotpStatusChecked = useRef(false);
  // Resolves to false when the send fails.
  const codeSend = useRef<Promise<boolean> | undefined>(undefined);
  const totpVerifiedSeen = useRef(false);

  const [currentStep, setCurrentStep] = useState<number>(0);
  const navigateBackward = useCallback(() => {
    setCurrentStep((step) => Math.max(0, step - 1));
  }, []);

  const signinState = getSigninState(location.state);

  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('inlineSetup');
  const machineSend = machineOn && machine?.state ? machine.send : undefined;
  const enrolmentSend = useMachineSend(!!machineSend);
  const machineDone = machine?.state?.name === SIGNUP_DONE;

  const navTo: NavTo = useCallback(
    (uri, state) => {
      navigateWithQuery(uri, { state });
    },
    [navigateWithQuery]
  );

  useEffect(() => {
    if (isTotpStatusChecked.current || !signinState?.sessionToken) {
      return;
    }
    isTotpStatusChecked.current = true;

    (async () => {
      try {
        const status = await authClient.checkTotpTokenExists(
          signinState.sessionToken
        );
        setTotpStatus(status);
      } catch (error) {
        // If there's an error checking TOTP status, assume it doesn't exist
        setTotpStatus({ exists: false, verified: false });
      } finally {
        setTotpStatusLoading(false);
      }
    })();
  }, [authClient, signinState?.sessionToken]);

  // Determine if the session is verified
  useEffect(() => {
    if (sessionVerified !== undefined) {
      return;
    }
    (async () => {
      // The user is navigated to this page by the web application in response to
      // a sign-in attempt.  But let's do some sanity checks.
      const verified = await session.isSessionVerified();
      setSessionVerified(verified);
    })();
  }, [session, sessionVerified, setSessionVerified]);

  // Once state has settled, determine if user should be directed to another page
  useEffect(() => {
    const facts = {
      isSignedIn,
      hasSigninState: !!signinState,
      totpVerified: totpStatus?.verified,
      sessionVerified,
    };
    const redirect = routeInlineTotpSetupGuard(facts);
    if (machineSend) {
      // Each send rerenders the page, and a stored signinState is a new object each time.
      // So a "stay" event would loop, and a rerun after the exit would email another code.
      if (!redirect) return;
      const totpVerifiedNow =
        redirect === '/signin_totp_code' && !totpVerifiedSeen.current;
      if (totpVerifiedNow) totpVerifiedSeen.current = true;
      if (machineDone) {
        // TOTP verified after the emailed-code exit, so the legacy call runs.
        if (totpVerifiedNow) {
          navTo('/signin_totp_code', signinState ? signinState : undefined);
        }
        return;
      }
      (async () => {
        // The emailed code wins, because the machine takes only one exit.
        if (codeSend.current && (await codeSend.current)) return;
        if (redirect === '/signin_token_code') {
          codeSend.current = session
            .sendVerificationCode(signinState?.sessionToken)
            .then(
              () => true,
              (error) => {
                Sentry.captureException(error);
                return false;
              }
            );
          if (!(await codeSend.current)) return;
        }
        await machineSend(
          {
            type: 'INLINE_TOTP_CHECKED',
            ...facts,
            signinFields: withoutTokens({ ...signinState }),
          },
          { ...signinState }
        );
      })();
      return;
    }
    switch (redirect) {
      case '/':
        navTo('/');
        return;
      case '/signin_totp_code':
        navTo('/signin_totp_code', signinState ? signinState : undefined);
        return;
      case '/signin_token_code':
        (async () => {
          // The `/signin_token_code` does not automatically send a verification code, so we need to do it manually
          // before redirecting to the page
          await session.sendVerificationCode(signinState?.sessionToken);
          navTo('/signin_token_code', signinState ? signinState : undefined);
        })();
        return;
    }
  }, [
    sessionVerified,
    totpStatus,
    totpStatusLoading,
    isSignedIn,
    signinState,
    session,
    navTo,
    navigateWithQuery,
    machineSend,
    machineDone,
  ]);

  const onMfaSessionInvalid = () => {
    if (machineSend) {
      machineSend({ type: 'MFA_SESSION_INVALID' });
    } else {
      navigateWithQuery('/signin');
    }
  };

  if (!isSignedIn || !signinState) {
    return <AppLayout loading />;
  }

  // Still resolving sanity checks, or a redirect effect above is about to fire.
  if (
    totpStatusLoading ||
    sessionVerified === undefined ||
    totpStatus?.verified ||
    sessionVerified === false
  ) {
    return <AppLayout loading />;
  }

  // Gate enrolment behind an MFA email-OTP so a hijacked session can't silently
  // add a second factor. Wraps only step 1, so the intro shows no OTP (FXA-14311).
  const enrolment = (
    <MfaGuardCore
      requiredScope="2fa"
      reason={MfaReason.createTotp}
      email={signinState.email}
      sessionToken={signinState.sessionToken}
      onDismiss={() => setCurrentStep(0)}
      onSessionInvalid={onMfaSessionInvalid}
      onFatalError={onMfaSessionInvalid}
    >
      <InlineTotpEnrolment
        sessionToken={signinState.sessionToken}
        signinState={signinState}
        metricsContext={metricsContext}
        navTo={navTo}
        machineSend={enrolmentSend}
        currentStep={currentStep}
        onBackButtonClick={navigateBackward}
        cmsInfo={integration?.getCmsInfo?.()}
      />
    </MfaGuardCore>
  );

  return (
    <InlineTotpSetup
      currentStep={currentStep}
      onContinue={() => setCurrentStep(1)}
      serviceName={serviceName}
      integration={integration}
      signedInWithPasskey={!!signinState.isPasskeySession}
      enrolment={enrolment}
    />
  );
};

export default InlineTotpSetupContainer;
