/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FtlMsg } from 'fxa-react/lib/utils';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { sessionToken } from '../../../lib/cache';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { useAuthClient, useFtlMsgResolver } from '../../../models';
import Banner from '../../Banner';
import { PasswordImage } from '../../images';
import InputPassword from '../../InputPassword';
import FlowContainer from '../FlowContainer';
import ProgressBar from '../ProgressBar';

type FormData = { password: string };

export type FlowDeleteSyncDataConfirmPwdProps = {
  localizedBackButtonTitle: string;
  localizedPageTitle: string;
  navigateBackward: () => void;
  navigateForward: () => void;
  /** Replaces the default reauthentication. A rejection shows as the step's error. */
  reauth?: (password: string) => Promise<void>;
  /** For a flow where this step is not one of two numbered steps. */
  hideSteps?: boolean;
  /** Shows above the form, for example the reason why the flow is at this step again. */
  localizedNotice?: string;
};

/**
 * Re-authenticates the session with the password. The auth server records it
 * on the session, and the Sync data destroy route refuses sessions that have
 * not done this.
 */
export const FlowDeleteSyncDataConfirmPwd = ({
  localizedBackButtonTitle,
  localizedPageTitle,
  navigateBackward,
  navigateForward,
  reauth,
  hideSteps = false,
  localizedNotice,
}: FlowDeleteSyncDataConfirmPwdProps) => {
  const authClient = useAuthClient();
  const ftlMsgResolver = useFtlMsgResolver();
  const [errorText, setErrorText] = useState<string>();
  const [localizedBannerError, setLocalizedBannerError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), []);

  const { formState, handleSubmit, register } = useForm<FormData>({
    mode: 'all',
    defaultValues: { password: '' },
  });
  const { isDirty } = formState;

  const onSubmit = async ({ password }: FormData) => {
    setIsLoading(true);
    setLocalizedBannerError(undefined);
    try {
      if (reauth) {
        await reauth(password);
      } else {
        const token = sessionToken()!;
        await authClient.sessionReauth(
          token,
          await authClient.accountEmails(token),
          password,
          { reason: 'sync_data' }
        );
      }
      navigateForward();
    } catch (err) {
      const localizedError = getLocalizedErrorMessage(ftlMsgResolver, err);
      if (err.errno === AuthUiErrors.INCORRECT_PASSWORD.errno) {
        setErrorText(localizedError);
      } else {
        setLocalizedBannerError(localizedError);
      }
      setIsLoading(false);
    }
  };

  return (
    <FlowContainer
      title={
        hideSteps
          ? localizedPageTitle
          : ftlMsgResolver.getMsg('delete-sync-data-step-1', 'Step 1 of 2')
      }
      headTitle={localizedPageTitle}
      titleTag="p"
      titleAriaHidden={!hideSteps}
      onBackButtonClick={navigateBackward}
      {...{ localizedBackButtonTitle }}
    >
      <div className="w-full flex flex-col gap-4">
        {!hideSteps && <ProgressBar currentStep={1} numberOfSteps={2} />}
        {localizedNotice && (
          <Banner type="info" content={{ localizedHeading: localizedNotice }} />
        )}
        {localizedBannerError && (
          <Banner
            type="error"
            content={{ localizedHeading: localizedBannerError }}
          />
        )}
        {errorText && (
          <Banner
            type="error"
            bannerId="delete-sync-data-password-error"
            content={{ localizedHeading: errorText }}
          />
        )}
        <PasswordImage />
        <FtlMsg id="delete-sync-data-confirm-pwd-heading">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-xl focus:outline-none"
          >
            Re-enter your password for security
          </h1>
        </FtlMsg>
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputPassword
            label={ftlMsgResolver.getMsg(
              'delete-sync-data-confirm-pwd-input-label',
              'Enter your password'
            )}
            onChange={() => errorText && setErrorText(undefined)}
            registration={register('password', { required: true })}
            ariaDescribedBy={
              errorText ? 'delete-sync-data-password-error' : undefined
            }
            {...{ errorText }}
          />
          <FtlMsg id="delete-sync-data-confirm-pwd-submit-button">
            <button
              className="cta-primary cta-xl w-full mt-4"
              type="submit"
              disabled={isLoading || !isDirty}
            >
              Continue
            </button>
          </FtlMsg>
        </form>
      </div>
    </FlowContainer>
  );
};

export default FlowDeleteSyncDataConfirmPwd;
