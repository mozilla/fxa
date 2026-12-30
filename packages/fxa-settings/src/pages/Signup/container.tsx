/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useLocation } from 'react-router';
import {
  useNavigateWithQuery,
  useValidatedQueryParams,
  UseFxAStatusResult,
} from '../../lib/hooks';
import { useAuthClient, useConfig } from '../../models';
import { Signup } from '.';
import { SignupQueryParams } from '../../models/pages/signup';
import { BeginSignupHandler, SignupIntegration } from './interfaces';
import { useCallback, useEffect, useRef } from 'react';
import { handleAuthClientError } from './utils';
import { getNewPasswordCredentials } from '../../lib/crypto/password-credentials';
import { SignUpOptions } from 'fxa-auth-client/lib/client';
import { KeyStretchExperiment } from '../../models/experiments/key-stretch-experiment';
import VerificationMethods from '../../constants/verification-methods';
import { queryParamsToMetricsContext } from '../../lib/metrics';
import { QueryParams } from '../..';
import { isFirefoxService } from '../../models/integrations/utils';
import { isMobileDevice } from '../../lib/utilities';
import AppLayout from '../../components/AppLayout';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../lib/auth-machine/flag';
import { useMachineSend } from '../../lib/auth-machine/useMachineSend';

/*
 * In content-server, the `email` param is optional. If it's provided, we
 * check against it to see if the account exists and if it does, we redirect
 * users to `/signin`.
 *
 * In the React version, we're temporarily always passing the `email` param over
 * from the Backbone index page until the index page is converted over, in which case
 * we can pass the param with router state. Since we already perform this account exists
 * check on the Backbone index page, which is rate limited since it doesn't require a
 * session token, we also temporarily pass `emailStatusChecked=true` to signal not to perform
 * the check again. If this param is not passed and `email` is, we perform the check and
 * redirect existing user emails to `/signin` to match content-server functionality.
 *
 * If the account exists when signup is attempted, the user will be shown an "Account
 * already exists" error message. In content-server, we attempt to redirect users that are
 * on `/signup` with an account that already exists to where they need to go (Settings or
 * RP redirect) if for example, a user begins signup in one tab and then begins and
 * completes it in another tab. The "Account already exists" error message is only shown
 * when we can't automatically redirect, e.g. if they sign up on another browser or device.
 * If we want to mimic this functionality we can once index is converted.
 */

type LocationState = {
  emailStatusChecked?: boolean;
  email?: string;
};

const SignupContainer = ({
  integration,
  flowQueryParams,
  useFxAStatusResult,
  setCurrentSplitLayout,
}: {
  integration: SignupIntegration;
  flowQueryParams: QueryParams;
  useFxAStatusResult: UseFxAStatusResult;
  setCurrentSplitLayout?: (value: boolean) => void;
}) => {
  const authClient = useAuthClient();
  const keyStretchExp = useValidatedQueryParams(KeyStretchExperiment);
  const navigateWithQuery = useNavigateWithQuery();
  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('signup');
  // A null state means the route is not in the signup slice, so send would not navigate.
  const machineActive = machineOn && !!machine?.state;
  const sendToMachine = useMachineSend(machineActive);
  const location = useLocation() as ReturnType<typeof useLocation> & {
    state: LocationState;
  };

  const { queryParamModel, validationError } =
    useValidatedQueryParams(SignupQueryParams);
  // emailStatusChecked is passed as a query param when coming from Backbone
  // email-first, but location state when coming from React email-first.
  // We can remove the query param bits once we're confidently at 100% roll out
  // for React.
  // emailStatusChecked can also be passed from React Signin when users hit /signin
  // with an email query param that we already determined doesn't exist.
  const emailStatusChecked =
    queryParamModel.emailStatusChecked || location.state?.emailStatusChecked;
  const email = queryParamModel.email || location.state?.email;

  const wantsKeys = integration.wantsKeys();

  const attemptedEmailStatusCheck = useRef(false);

  useEffect(() => {
    (async () => {
      // wantsKeys() can change when the browser answers fxa_status.
      if (
        email &&
        !validationError &&
        !emailStatusChecked &&
        !attemptedEmailStatusCheck.current &&
        useFxAStatusResult.fxaStatusState !== 'pending'
      ) {
        attemptedEmailStatusCheck.current = true;
        const { exists, hasLinkedAccount, hasPassword, passwordlessSupported } =
          await authClient.accountStatusByEmail(email, {
            thirdPartyAuthStatus: true,
            clientId: integration.getClientId(),
            service: integration.getService(),
          });
        if (exists) {
          const { handled } = await sendToMachine({
            type: 'SIGNUP_ACCOUNT_EXISTS',
            email,
            hasLinkedAccount,
            hasPassword,
          });
          if (!handled) {
            const signInPath = location.pathname.startsWith('/oauth')
              ? '/oauth/signin'
              : '/signin';
            navigateWithQuery(signInPath, {
              replace: true,
              state: {
                email,
                hasLinkedAccount,
                hasPassword,
              },
            });
          }
        } else if (passwordlessSupported && !wantsKeys) {
          // New account can use passwordless signup (non-Sync RPs only)
          const { handled } = await sendToMachine({
            type: 'SIGNUP_PASSWORDLESS_ELIGIBLE',
            email,
            clientId: integration.getClientId(),
          });
          if (!handled) {
            navigateWithQuery('/signin_passwordless_code', {
              replace: true,
              state: {
                email,
                clientId: integration.getClientId(),
                isSignup: true,
              },
            });
          }
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useFxAStatusResult.fxaStatusState]);

  const beginSignupHandler: BeginSignupHandler = useCallback(
    async (email, password) => {
      const service = integration.getService();
      const clientId = integration.getClientId();

      const options: SignUpOptions = {
        verificationMethod: VerificationMethods.EMAIL_OTP,
        keys: wantsKeys,
        // The auth-server expects an RP's client id in `service`; see resolveServiceOrClientId.
        ...(isFirefoxService(service) ? { service } : { service: clientId }),
        metricsContext: queryParamsToMetricsContext(flowQueryParams),
      };

      try {
        const { v1, v2, v2Payload } = await getNewPasswordCredentials(
          email,
          password,
          keyStretchExp.queryParamModel.isV2(config)
        );

        const result = await authClient.signUpWithAuthPW(
          email,
          v1.authPW,
          v2Payload,
          options
        );

        return {
          data: {
            signUp: {
              uid: result.uid,
              sessionToken: result.sessionToken,
              authAt: result.authAt,
              keyFetchToken: result.keyFetchToken,
            },
            ...(wantsKeys && {
              unwrapBKey: (v2 ?? v1).unwrapBKey,
            }),
          },
        };
      } catch (error) {
        return handleAuthClientError(error);
      }
    },
    [
      authClient,
      integration,
      wantsKeys,
      flowQueryParams,
      keyStretchExp.queryParamModel,
      config,
    ]
  );

  // The machine value changes after each send; its send does not, so the effect runs once.
  const machineSend = machine?.send;
  // Navigate from an effect; a render-phase navigation races the commit.
  useEffect(() => {
    if (validationError || !email) {
      if (machineActive && machineSend) {
        machineSend({ type: 'SIGNUP_ENTRY_INVALID' });
      } else {
        navigateWithQuery('/');
      }
    }
  }, [validationError, email, navigateWithQuery, machineActive, machineSend]);

  const cmsInfo = integration.getCmsInfo();
  const splitLayout = cmsInfo?.SignupSetPasswordPage?.splitLayout;

  if (validationError || !email) {
    return (
      <AppLayout
        {...{ cmsInfo, loading: true, splitLayout, setCurrentSplitLayout }}
      />
    );
  }

  const isMobile = isMobileDevice();

  return (
    <Signup
      {...{
        integration,
        email,
        beginSignupHandler,
        useFxAStatusResult,
        flowQueryParams,
        isMobile,
        setCurrentSplitLayout,
      }}
    />
  );
};

export default SignupContainer;
