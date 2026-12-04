/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useState } from 'react';
import FlowContainer from '../FlowContainer';
import ProgressBar from '../ProgressBar';
import { FtlMsg } from 'fxa-react/lib/utils';
import { useAccount, useAuthClient, useFtlMsgResolver } from '../../../models';
import { useForm } from 'react-hook-form';
import { logViewEvent } from '../../../lib/metrics';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import InputPassword from '../../InputPassword';
import { PasswordImage } from '../../images';
import { RecoveryKeyAction } from '../PageRecoveryKeyCreate';
import { Link } from 'react-router';
import { SETTINGS_PATH } from '../../../constants';
import {
  getLocalizedErrorMessage,
  isIncorrectPassword,
} from '../../../lib/error-utils';
import { formatRecoveryKey } from '../../../lib/utilities';
import Banner from '../../Banner';
import { useMfaErrorHandler } from '../../../lib/hooks';
import {
  createRecoveryKeyWithReauth,
  getRecoveryKeyErrorReason,
} from '../../../lib/recovery-key';
import { sessionToken } from '../../../lib/cache';
import { updateExtendedAccountState } from '../../../lib/account-storage';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';

type FormData = {
  password: string;
};

export type FlowRecoveryKeyConfirmPwdProps = {
  localizedBackButtonTitle: string;
  localizedPageTitle: string;
  navigateBackward: () => void;
  navigateForward: () => void;
  setFormattedRecoveryKey: React.Dispatch<React.SetStateAction<string>>;
  viewName: string;
};

export const FlowRecoveryKeyConfirmPwd = ({
  localizedBackButtonTitle,
  localizedPageTitle,
  navigateBackward,
  navigateForward,
  setFormattedRecoveryKey,
  viewName,
}: FlowRecoveryKeyConfirmPwdProps) => {
  const account = useAccount();
  const authClient = useAuthClient();
  const ftlMsgResolver = useFtlMsgResolver();
  const handleMfaError = useMfaErrorHandler();

  const [errorText, setErrorText] = useState<string>();
  const [localizedErrorBannerMessage, setLocalizedErrorBannerMessage] =
    useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [actionType, setActionType] = useState<RecoveryKeyAction>();

  useGleanView(() => GleanMetrics.recoveryKey.passwordView());

  useEffect(() => {
    if (account.recoveryKey.exists === true) {
      setActionType(RecoveryKeyAction.Change);
    } else {
      setActionType(RecoveryKeyAction.Create);
    }
  }, [account.recoveryKey.exists]);

  const { formState, getValues, handleSubmit, register } = useForm<FormData>({
    mode: 'all',
    defaultValues: {
      password: '',
    },
  });
  // Eagerly read isDirty so react-hook-form's Proxy subscribes to it
  // even when isLoading short-circuits the disabled expression.
  const { isDirty } = formState;

  const createRecoveryKey = useCallback(async () => {
    const password = getValues('password');
    logViewEvent(`flow.${viewName}`, 'confirm-password.submit');
    // if there is an error banner, clear it on form submission
    setLocalizedErrorBannerMessage('');
    try {
      const replaceKey = actionType === RecoveryKeyAction.Change;
      const token = sessionToken();
      if (!token) throw AuthUiErrors.INVALID_TOKEN;
      const recoveryKey = await createRecoveryKeyWithReauth(authClient, {
        uid: account.uid,
        sessionToken: token,
        credentials: { password },
        replaceKey,
        mfaJwt: account.getCachedJwtByScope('recovery_key'),
      });
      updateExtendedAccountState({
        recoveryKey: {
          exists: true,
          estimatedSyncDeviceCount:
            account.recoveryKey?.estimatedSyncDeviceCount,
        },
      });
      setFormattedRecoveryKey(formatRecoveryKey(recoveryKey.buffer));
      logViewEvent(`flow.${viewName}`, 'confirm-password.success');
      GleanMetrics.recoveryKey.success({ event: { flow: 'settings' } });
      navigateForward();
    } catch (err) {
      const errorHandled = handleMfaError(err);
      if (errorHandled) {
        return;
      }

      const localizedErrorMessage = getLocalizedErrorMessage(
        ftlMsgResolver,
        err
      );

      if (isIncorrectPassword(err.errno)) {
        // show error in tooltip if password is incorrect
        // the error will be cleared when the input content is changed
        setErrorText(localizedErrorMessage);
      } else {
        // otherwise show in a banner
        // the error will persist until the form is re-submitted
        setLocalizedErrorBannerMessage(localizedErrorMessage);
      }
      logViewEvent(`flow.${viewName}`, 'confirm-password.fail');
      GleanMetrics.recoveryKey.error({
        event: { flow: 'settings', reason: getRecoveryKeyErrorReason(err) },
      });
      setIsLoading(false);
    }
  }, [
    account,
    authClient,
    actionType,
    ftlMsgResolver,
    getValues,
    navigateForward,
    setErrorText,
    setIsLoading,
    setFormattedRecoveryKey,
    viewName,
    handleMfaError,
  ]);

  return (
    <FlowContainer
      title={localizedPageTitle}
      onBackButtonClick={() => {
        navigateBackward();
        actionType === RecoveryKeyAction.Create
          ? logViewEvent(`flow.${viewName}`, 'create-key.cancel')
          : logViewEvent(`flow.${viewName}`, 'change-key.cancel');
      }}
      {...{ localizedBackButtonTitle }}
    >
      <div className="w-full flex flex-col gap-4">
        <ProgressBar currentStep={2} numberOfSteps={4} />
        {localizedErrorBannerMessage && (
          <Banner
            type="error"
            content={{ localizedHeading: localizedErrorBannerMessage }}
          />
        )}
        {errorText && (
          <Banner
            type="error"
            bannerId="recovery-key-password-error"
            content={{ localizedHeading: errorText }}
          />
        )}
        <PasswordImage />

        <FtlMsg id="flow-recovery-key-confirm-pwd-heading-v2">
          <h2 className="font-heading text-xl">
            Re-enter your password for security
          </h2>
        </FtlMsg>

        <form
          onSubmit={handleSubmit(({ password }) => {
            setIsLoading(true);
            createRecoveryKey();
          })}
        >
          <InputPassword
            label={ftlMsgResolver.getMsg(
              'flow-recovery-key-confirm-pwd-input-label',
              'Enter your password'
            )}
            onChange={() => {
              errorText && setErrorText(undefined);
            }}
            registration={register('password', {
              required: true,
            })}
            ariaDescribedBy={
              errorText ? 'recovery-key-password-error' : undefined
            }
            {...{ errorText }}
          />
          {actionType === RecoveryKeyAction.Create && (
            <FtlMsg id="flow-recovery-key-confirm-pwd-submit-button">
              <button
                className="cta-primary cta-xl w-full mt-4"
                type="submit"
                disabled={isLoading || !isDirty}
                data-glean-id="recovery_key_password_submit"
              >
                Create account recovery key
              </button>
            </FtlMsg>
          )}
          {actionType === RecoveryKeyAction.Change && (
            <FtlMsg id="flow-recovery-key-confirm-pwd-submit-button-change-key">
              <button
                className="cta-primary cta-xl w-full mt-4"
                type="submit"
                disabled={isLoading || !isDirty}
                data-glean-id="recovery_key_password_submit"
              >
                Create new account recovery key
              </button>
            </FtlMsg>
          )}
        </form>
        {actionType === RecoveryKeyAction.Change && (
          <FtlMsg id="flow-recovery-key-info-cancel-link">
            <Link
              className="link-blue text-sm mx-auto"
              to={SETTINGS_PATH}
              data-glean-id="recovery_key_password_cancel"
              onClick={() => {
                logViewEvent(`flow.${viewName}`, 'change-key.cancel');
              }}
            >
              Cancel
            </Link>
          </FtlMsg>
        )}
      </div>
    </FlowContainer>
  );
};

export default FlowRecoveryKeyConfirmPwd;
