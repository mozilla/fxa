/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { useLocation } from 'react-router';
import { FtlMsg } from 'fxa-react/lib/utils';
import AppLayout from '../../../components/AppLayout';
import { HeadingPrimary } from '../../../components/HeadingPrimary';
import FormChoice, {
  CHOICES,
  FormChoiceData,
  FormChoiceOption,
} from '../../../components/FormChoice';
import { useConfig, useFtlMsgResolver } from '../../../models';
import {
  BackupAuthenticationCodesImage,
  BackupRecoveryPhoneSmsImage,
} from '../../../components/images';
import ButtonBack from '../../../components/ButtonBack';
import { useNavigateWithQuery } from '../../../lib/hooks';
import { useMounted } from '../../../lib/hooks/useMounted';
import { useAuthMachine } from '../../../lib/auth-machine/useAuthMachine';
import { isSigninMachineEnabled } from '../../../lib/auth-machine/flag';
import Banner from '../../../components/Banner';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import {
  AuthUiError,
  AuthUiErrors,
} from '../../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';

export type SigninRecoveryChoiceProps = {
  handlePhoneChoice: () => Promise<AuthUiError | void>;
  maskedPhoneNumber: string;
  lastFourPhoneDigits: string;
  numBackupCodes: number;
  signinState: SigninLocationState;
  integration?: SigninIntegration;
  loading?: boolean;
  setCurrentSplitLayout?: (value: boolean) => void;
};

const SigninRecoveryChoice = ({
  handlePhoneChoice,
  maskedPhoneNumber,
  lastFourPhoneDigits,
  numBackupCodes,
  signinState,
  integration,
  loading = false,
  setCurrentSplitLayout,
}: SigninRecoveryChoiceProps) => {
  const [errorBannerMessage, setErrorBannerMessage] = React.useState('');
  const [errorBannerDescription, setErrorBannerDescription] =
    React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const ftlMsgResolver = useFtlMsgResolver();
  const navigateWithQuery = useNavigateWithQuery();
  const location = useLocation();
  const config = useConfig();
  const machine = useAuthMachine();
  const machineOn =
    !!integration &&
    isSigninMachineEnabled(integration, location.search, config) &&
    machine?.state?.name === 'verify.recoveryChoice';
  const mounted = useMounted();

  const generalSendCodeErrorHeading = ftlMsgResolver.getMsg(
    'signin-recovery-method-send-code-error-heading',
    'There was a problem sending a code to your recovery phone'
  );

  const generalSendCodeErrorDescription = ftlMsgResolver.getMsg(
    'signin-recovery-method-send-code-error-description',
    'Please try again later or use your backup authentication codes.'
  );

  useGleanView(() => GleanMetrics.login.backupChoiceView());

  const handlePhoneChoiceError = (error: AuthUiError) => {
    if (
      error === AuthUiErrors.BACKEND_SERVICE_FAILURE ||
      error === AuthUiErrors.SMS_SEND_RATE_LIMIT_EXCEEDED ||
      error === AuthUiErrors.FEATURE_NOT_ENABLED ||
      error === AuthUiErrors.UNEXPECTED_ERROR
    ) {
      setErrorBannerMessage(generalSendCodeErrorHeading);
      setErrorBannerDescription(generalSendCodeErrorDescription);
      return;
    }
    setErrorBannerMessage(getLocalizedErrorMessage(ftlMsgResolver, error));
    setErrorBannerDescription(generalSendCodeErrorDescription);
  };

  const onSubmit = async ({ choice }: FormChoiceData) => {
    setErrorBannerMessage('');
    setErrorBannerDescription('');
    setIsSubmitting(true);
    GleanMetrics.login.backupChoiceSubmit({ event: { reason: choice } });
    switch (choice) {
      case CHOICES.phone:
        const error = await handlePhoneChoice();
        if (error) {
          handlePhoneChoiceError(error);
          setIsSubmitting(false);
          return;
        }
        const phoneState = { signinState, lastFourPhoneDigits, numBackupCodes };
        // After the user leaves the page, the machine ignores the event, so the legacy call runs.
        if (machineOn && mounted.current) {
          await machine.send(
            { type: 'CHOOSE_RECOVERY_PHONE' },
            { locationState: phoneState }
          );
        } else {
          navigateWithQuery('/signin_recovery_phone', { state: phoneState });
        }
        break;
      case CHOICES.code:
        const codeState = { signinState, lastFourPhoneDigits };
        if (machineOn) {
          await machine.send(
            { type: 'CHOOSE_RECOVERY_CODE' },
            { locationState: codeState }
          );
        } else {
          navigateWithQuery('/signin_recovery_code', { state: codeState });
        }
        break;
    }
  };

  const formChoices: FormChoiceOption[] = [
    {
      id: 'recovery-choice-phone',
      value: CHOICES.phone,
      image: <BackupRecoveryPhoneSmsImage />,
      localizedChoiceTitle: ftlMsgResolver.getMsg(
        'signin-recovery-method-phone',
        'Recovery phone'
      ),
      // This doesn't need localization
      localizedChoiceInfo: maskedPhoneNumber,
    },
    {
      id: 'recovery-choice-code',
      value: CHOICES.code,
      image: <BackupAuthenticationCodesImage />,
      localizedChoiceTitle: ftlMsgResolver.getMsg(
        'signin-recovery-method-code-v2',
        'Backup authentication codes'
      ),
      localizedChoiceInfo: ftlMsgResolver.getMsg(
        'signin-recovery-method-code-info-v2',
        `${numBackupCodes} code${numBackupCodes === 1 ? '' : 's'} remaining`,
        { numBackupCodes }
      ),
    },
  ];

  const cmsInfo = integration?.getCmsInfo();
  const cmsPage = cmsInfo?.SigninRecoveryChoicePage;
  const splitLayout = cmsPage?.splitLayout;
  const cmsPageTitle = cmsPage?.pageTitle;
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'signin-recovery-method-page-title',
    'Sign in with a recovery method'
  );
  const cmsButton = {
    color: cmsInfo?.shared.buttonColor,
    text: cmsPage?.primaryButtonText,
  };

  const legendEl = (
    <>
      <legend>
        {cmsPage?.headline ? (
          <h2 className="card-header">{cmsPage.headline}</h2>
        ) : (
          <FtlMsg id="signin-recovery-method-subheader">
            <h2 className="card-header">Choose a recovery method</h2>
          </FtlMsg>
        )}
      </legend>
      {cmsPage?.description ? (
        <p className="pt-2 mb-8">{cmsPage.description}</p>
      ) : (
        <FtlMsg id="signin-recovery-method-details">
          <p className="pt-2 mb-8">
            Let’s make sure it’s you using your recovery methods.
          </p>
        </FtlMsg>
      )}
    </>
  );

  return (
    <AppLayout
      {...{ cmsInfo, cmsPageTitle, splitLayout, setCurrentSplitLayout }}
      title={localizedPageTitle}
      loading={loading}
    >
      <div className="relative flex items-center mb-5">
        <ButtonBack />
        <FtlMsg id="signin-recovery-method-header">
          <HeadingPrimary marginClass="">Sign in</HeadingPrimary>
        </FtlMsg>
      </div>

      {errorBannerMessage && (
        <Banner
          type="error"
          content={{
            localizedHeading: errorBannerMessage,
            localizedDescription: errorBannerDescription,
          }}
        />
      )}

      <FormChoice
        {...{ legendEl, onSubmit, formChoices, isSubmitting, cmsButton }}
      />
    </AppLayout>
  );
};

export default SigninRecoveryChoice;
