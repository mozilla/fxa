/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FtlMsg } from 'fxa-react/lib/utils';
import AppLayout from '../../../components/AppLayout';
import { FormSetupAccount } from '../../../components/FormSetupAccount';
import { SetPasswordFormData, SetPasswordProps } from './interfaces';
import { useForm } from 'react-hook-form';
import { useCallback, useEffect, useState } from 'react';
import { useFtlMsgResolver } from '../../../models';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import Banner from '../../../components/Banner';
import {
  getCmsHeadlineClassName,
  getCmsHeadlineStyle,
} from '../../../components/CardHeader';
import TermsPrivacyAgreement from '../../../components/TermsPrivacyAgreement';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';

export const SetPassword = ({
  email,
  createPasswordHandler,
  offeredSyncEngineConfigs,
  integration,
  passwordCreationReason = 'third_party_auth',
  gleanReason = passwordCreationReason,
  oidcProvider,
}: SetPasswordProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const [createPasswordLoading, setCreatePasswordLoading] =
    useState<boolean>(false);
  const [bannerErrorText, setBannerErrorText] = useState<string>('');

  useGleanView(() =>
    GleanMetrics.postVerifySetPassword.view({
      event: { reason: gleanReason },
    })
  );

  const onSubmit = useCallback(
    async ({ newPassword }: SetPasswordFormData) => {
      GleanMetrics.postVerifySetPassword.submit({
        event: { reason: gleanReason },
      });
      setCreatePasswordLoading(true);
      setBannerErrorText('');

      const { error } = await createPasswordHandler(newPassword);

      if (error) {
        const localizedErrorMessage = getLocalizedErrorMessage(
          ftlMsgResolver,
          error
        );
        GleanMetrics.postVerifySetPassword.submitFrontendError({
          event: { reason: gleanReason },
        });
        setBannerErrorText(localizedErrorMessage);
        // if the request errored, loading state must be marked as false to reenable submission
        setCreatePasswordLoading(false);
        return;
      }
    },
    [createPasswordHandler, ftlMsgResolver, gleanReason]
  );

  const { handleSubmit, register, getValues, formState, trigger, watch } =
    useForm<SetPasswordFormData>({
      mode: 'onChange',
      criteriaMode: 'all',
      defaultValues: {
        email,
        newPassword: '',
        confirmPassword: '',
      },
    });

  // Fire engage on the first keystroke into the password field (not on focus
  // alone) so the event reflects actual user intent to type a password.
  // Matches the engage pattern used by SigninPasswordlessCode.
  const [hasEngaged, setHasEngaged] = useState(false);
  const newPasswordValue = watch('newPassword');
  useEffect(() => {
    if (hasEngaged === false && newPasswordValue) {
      setHasEngaged(true);
      GleanMetrics.postVerifySetPassword.engage({
        event: { reason: gleanReason },
      });
    }
  }, [hasEngaged, newPasswordValue, gleanReason]);

  const cmsInfo = integration?.getCmsInfo?.();
  const cmsPage = cmsInfo?.PostVerifySetPasswordPage;
  const cmsPageTitle = cmsPage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'set-password-page-title',
    'Create a password to sync'
  );
  const cmsHeadline = cmsPage?.headline;
  const cmsDescription = cmsPage?.description;
  const cmsButton = {
    color: cmsInfo?.shared.buttonColor,
    text: cmsPage?.primaryButtonText,
  };

  return (
    <AppLayout
      cmsInfo={cmsInfo}
      cmsPageTitle={cmsPageTitle}
      title={localizedPageTitle}
    >
      {cmsHeadline ? (
        <h1
          className={getCmsHeadlineClassName(cmsInfo?.shared.headlineFontSize)}
          style={getCmsHeadlineStyle(cmsInfo?.shared.headlineTextColor)}
        >
          {cmsHeadline}
        </h1>
      ) : (
        <FtlMsg id="set-password-heading-v2">
          <h1 className="card-header">Create password to sync</h1>
        </FtlMsg>
      )}
      {bannerErrorText && (
        <Banner type="error" content={{ localizedHeading: bannerErrorText }} />
      )}

      {/* CMS copy is client-scoped, so it wins on every arrival path; the
          hardcoded copy (which differs per path) is the no-CMS fallback. */}
      {cmsDescription ? (
        <p className="text-sm mt-6 mb-5">{cmsDescription}</p>
      ) : passwordCreationReason === 'third_party_auth' && oidcProvider ? (
        oidcProvider.name ? (
          <FtlMsg
            id="set-password-info-oidc"
            vars={{ providerName: oidcProvider.name }}
          >
            <p className="text-sm mt-6 mb-5">
              This encrypts your data. It needs to be different from your{' '}
              {oidcProvider.name} account password.
            </p>
          </FtlMsg>
        ) : (
          <FtlMsg id="set-password-info-oidc-default">
            <p className="text-sm mt-6 mb-5">
              This encrypts your data. It needs to be different from your single
              sign-on password.
            </p>
          </FtlMsg>
        )
      ) : passwordCreationReason === 'third_party_auth' ? (
        <FtlMsg id="set-password-info-v2">
          <p className="text-sm mt-6 mb-5">
            This encrypts your data. It needs to be different from your Google
            or Apple account password.
          </p>
        </FtlMsg>
      ) : (
        <FtlMsg id="set-password-passwordless-info">
          <p className="text-sm mt-6 mb-5">
            This password encrypts your synced data and keeps it secure.
          </p>
        </FtlMsg>
      )}

      <p className="break-all mb-5">{email}</p>

      <FormSetupAccount
        {...{
          formState,
          errors: formState.errors,
          trigger,
          register,
          getValues,
          email,
          handleSubmit,
          offeredSyncEngineConfigs,
        }}
        loading={createPasswordLoading}
        onSubmit={handleSubmit(onSubmit)}
        isSync={integration.isSync()}
        // This form completes Sync sign up, so we want the user to confirm their new password.
        requirePasswordConfirmation={true}
        passwordFormType="post-verify-set-password"
        cmsButton={cmsButton}
      />

      <TermsPrivacyAgreement legalTerms={integration.getLegalTerms?.()} />
    </AppLayout>
  );
};

export default SetPassword;
