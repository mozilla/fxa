/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';

import AppLayout from '../../../components/AppLayout';
import { useFtlMsgResolver } from '../../../models';
import FormPasswordWithInlineCriteria from '../../../components/FormPasswordWithInlineCriteria';
import LinkRememberPassword from '../../../components/LinkRememberPassword';

import {
  CompleteResetPasswordFormData,
  CompleteResetPasswordProps,
} from './interfaces';
import { FtlMsg } from 'fxa-react/lib/utils';
import ResetPasswordWarning from '../../../components/ResetPasswordWarning';
import { Link, useLocation } from 'react-router';
import Banner from '../../../components/Banner';
import { HeadingPrimary } from '../../../components/HeadingPrimary';
import {
  isPlainClick,
  useAuthMachine,
} from '../../../lib/auth-machine/useAuthMachine';
import { useAuthMachineFlow } from '../../../lib/auth-machine/flag';

const CompleteResetPassword = ({
  email,
  errorMessage,
  hasConfirmedRecoveryKey,
  locationState,
  submitNewPassword,
  estimatedSyncDeviceCount,
  recoveryKeyExists,
  showPasskeyOption,
  integration,
}: CompleteResetPasswordProps) => {
  const location = useLocation();
  const searchParams = location.search;
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('reset');

  const onUseRecoveryKeyClick = (e: React.MouseEvent) => {
    if (machineOn && machine?.state && isPlainClick(e)) {
      e.preventDefault();
      // The executor copies only the token keys into history state.
      machine.send({ type: 'USE_RECOVERY_KEY' }, locationState);
    }
  };
  const additionalAccessibilityInfo =
    integration.getCmsInfo()?.shared.additionalAccessibilityInfo;
  useGleanView(() => {
    if (hasConfirmedRecoveryKey) {
      GleanMetrics.passwordReset.recoveryKeyCreatePasswordView();
    } else {
      const reason = recoveryKeyExists ? 'with key' : 'without key';
      GleanMetrics.passwordReset.createNewView({ event: { reason } });
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const isActiveSyncUser = !!(
    integration.isSync() ||
    (estimatedSyncDeviceCount !== undefined && estimatedSyncDeviceCount > 0)
  );
  const defaultClosed = !isActiveSyncUser;

  const showRecoveryKeyLink = !!(recoveryKeyExists && !hasConfirmedRecoveryKey);

  const { handleSubmit, register, getValues, formState, trigger } =
    useForm<CompleteResetPasswordFormData>({
      mode: 'onTouched',
      criteriaMode: 'all',
      defaultValues: {
        newPassword: '',
        confirmPassword: '',
      },
    });

  const onSubmit = async () => {
    setIsSubmitting(true);
    await submitNewPassword(getValues('newPassword'));
    setIsSubmitting(false);
  };

  const ftlMsgResolver = useFtlMsgResolver();
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'complete-reset-password-page-title',
    'Create a new password'
  );

  return (
    <AppLayout title={localizedPageTitle}>
      <FtlMsg id="password-reset-flow-heading">
        <HeadingPrimary>Reset your password</HeadingPrimary>
      </FtlMsg>

      {/*
        In the event of serious error. A bright red banner will be displayed indicating
        the problem.
      */}
      {errorMessage && (
        <Banner type="error" content={{ localizedHeading: errorMessage }} />
      )}

      {!hasConfirmedRecoveryKey && (
        <ResetPasswordWarning
          {...{ locationState, searchParams, defaultClosed }}
        />
      )}

      {/*
        Hidden email field is to allow Fx password manager
        to correctly save the updated password. Without it,
        the password manager tries to save the old password
        as the username.
      */}
      <input type="email" value={email} className="hidden" readOnly />

      {additionalAccessibilityInfo && (
        <Banner
          type="info"
          content={{ localizedHeading: additionalAccessibilityInfo }}
        />
      )}

      <FtlMsg id="complete-reset-pw-header-v2">
        <h2 className="font-semibold text-xl mt-6">Create a new password</h2>
      </FtlMsg>

      <section className="mt-2">
        <FormPasswordWithInlineCriteria
          {...{
            email,
            errors: formState.errors,
            formState,
            getValues,
            register,
            trigger,
          }}
          passwordFormType="reset"
          onSubmit={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </section>
      <div className="flex flex-col mt-6 gap-4">
        <LinkRememberPassword
          entrypoint="complete_reset_password"
          {...{ email, showPasskeyOption }}
        />
        {showRecoveryKeyLink && (
          <FtlMsg id="complete-reset-pw-recovery-key-link">
            <Link
              to={`/account_recovery_confirm_key${location.search}`}
              state={locationState}
              className="link-blue text-sm"
              data-glean-id="complete_reset_password_recovery_key_link"
              onClick={onUseRecoveryKeyClick}
            >
              Use account recovery key
            </Link>
          </FtlMsg>
        )}
      </div>
    </AppLayout>
  );
};

export default CompleteResetPassword;
