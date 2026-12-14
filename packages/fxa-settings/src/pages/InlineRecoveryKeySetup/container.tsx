/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useState } from 'react';
import {
  RelierCmsInfo,
  useAuthClient,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../models';
import InlineRecoveryKeySetup from '.';
import { currentAccount } from '../../lib/cache';
import {
  createRecoveryKeyWithReauth,
  getRecoveryKeyErrorReason,
} from '../../lib/recovery-key';
import GleanMetrics from '../../lib/glean';
import { CreateRecoveryKeyHandler } from './interfaces';
import { useNavigateWithQuery } from '../../lib/hooks';
import { formatRecoveryKey } from '../../lib/utilities';
import type { PairOrigin } from '../Signin/utils';

const InlineRecoveryKeySetupContainer = ({
  cmsInfo,
}: {
  cmsInfo?: RelierCmsInfo;
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formattedRecoveryKey, setFormattedRecoveryKey] = useState<string>('');
  const ftlMsgResolver = useFtlMsgResolver();
  const authClient = useAuthClient();

  const navigateWithQuery = useNavigateWithQuery();
  const storedLocalAccount = currentAccount();
  const email = storedLocalAccount?.email;
  const sessionToken = storedLocalAccount?.sessionToken;
  const uid = storedLocalAccount?.uid;

  const sensitiveDataClient = useSensitiveDataClient();
  const { authPW, emailForAuth, unwrapBKey } =
    sensitiveDataClient.AuthData || {};

  const navigateForward = useCallback(() => {
    setCurrentStep(currentStep + 1);
  }, [currentStep]);

  const createRecoveryKey = useCallback(
    (
      uid: string,
      sessionToken: string,
      unwrapBKey: string,
      emailForAuth: string,
      authPW: string
    ): (() => Promise<CreateRecoveryKeyHandler>) =>
      async () => {
        try {
          // We must reauth for another `keyFetchToken` because we sent it to Sync
          const recoveryKey = await createRecoveryKeyWithReauth(authClient, {
            uid,
            sessionToken,
            credentials: {
              email: emailForAuth,
              authPW,
              unwrapBKey,
              // emailForAuth differs from the account email after an errno 120 retry
              originalLoginEmail: email !== emailForAuth ? email : undefined,
            },
          });

          setFormattedRecoveryKey(formatRecoveryKey(recoveryKey.buffer));
          GleanMetrics.recoveryKey.success({ event: { flow: 'inline' } });
          navigateForward();
          return { data: { recoveryKey } };
        } catch (error) {
          GleanMetrics.recoveryKey.error({
            event: { flow: 'inline', reason: getRecoveryKeyErrorReason(error) },
          });
          return {
            localizedErrorMessage: ftlMsgResolver.getMsg(
              'inline-recovery-key-setup-create-error',
              'Oops! We couldn’t create your account recovery key. Please try again later.'
            ),
          };
        }
      },
    [authClient, navigateForward, ftlMsgResolver, email]
  );

  const updateRecoveryHint = useCallback(
    (sessionToken: string): ((hint: string) => Promise<void>) =>
      async (hint: string) => {
        // The try/catch for this is handled in the component where it's called
        // because we're sharing the Hint component with Settings
        await authClient.updateRecoveryKeyHint(sessionToken, hint);
      },
    [authClient]
  );

  const isMissingSigninState =
    !uid || !sessionToken || !unwrapBKey || !email || !emailForAuth || !authPW;

  // Navigate from an effect rather than during render: a render discarded by a
  // concurrent root would otherwise still have sent the browser to CAD.
  useEffect(() => {
    if (isMissingSigninState) {
      // go to CAD, we do not want to re-prompt for password
      navigateWithQuery('/pair', {
        state: { origin: 'signin' satisfies PairOrigin },
      });
    }
  }, [isMissingSigninState, navigateWithQuery]);

  if (isMissingSigninState) {
    return <></>;
  }

  // Curry already checked values
  const createRecoveryKeyHandler = createRecoveryKey(
    uid,
    sessionToken,
    unwrapBKey,
    emailForAuth,
    authPW
  );
  const updateRecoveryHintHandler = updateRecoveryHint(sessionToken);

  return (
    <InlineRecoveryKeySetup
      {...{
        createRecoveryKeyHandler,
        updateRecoveryHintHandler,
        currentStep,
        email,
        formattedRecoveryKey,
        navigateForward,
        cmsInfo,
      }}
    />
  );
};

export default InlineRecoveryKeySetupContainer;
