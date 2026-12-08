/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useMemo } from 'react';

import { useFtlMsgResolver } from '../../models';
import AppLayout from '../../components/AppLayout';
import { InlineRecoverySetupProps } from './interfaces';
import {
  GleanClickEventType2FA,
  RecoveryPhoneSetupReason,
} from '../../lib/types';
import FlowSetup2faBackupChoice from '../../components/Settings/FlowSetup2faBackupChoice';
import FlowSetup2faBackupCodeDownload from '../../components/Settings/FlowSetup2faBackupCodeDownload';
import FlowSetup2faBackupCodeConfirm from '../../components/Settings/FlowSetup2faBackupCodeConfirm';
import FlowSetupRecoveryPhoneSubmitNumber from '../../components/Settings/FlowSetupRecoveryPhoneSubmitNumber';
import FlowSetupRecoveryPhoneConfirmCode from '../../components/Settings/FlowSetupRecoveryPhoneConfirmCode';
import FlowSetup2faComplete from '../../components/Settings/FlowSetup2faComplete';
import { CHOICES } from '../../components/FormChoice';

const InlineRecoverySetup = ({
  flowHasPhoneChoice,
  serviceName,
  email,
  currentStep,
  backupMethod,
  backupCodes,
  generatingCodes,
  phoneData,
  navigateForward,
  navigateBackward,
  backupChoiceCb,
  backupCodeError,
  setBackupCodeError,
  sendSmsCode,
  verifyPhoneNumber,
  verifySmsCode,
  completeBackupCodeSetup,
  successfulSetupHandler,
}: InlineRecoverySetupProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const localizedPageTitle = ftlMsgResolver.getMsg(
    'page-2fa-setup-title',
    'Two-step authentication'
  );

  const BackupChoice = useCallback(
    () => (
      <FlowSetup2faBackupChoice
        onSubmitCb={backupChoiceCb}
        onBackButtonClick={navigateBackward}
        reason={GleanClickEventType2FA.inline}
        {...{ currentStep, localizedPageTitle }}
      />
    ),
    [backupChoiceCb, currentStep, localizedPageTitle, navigateBackward]
  );

  const CodeDownload = useCallback(
    () => (
      <FlowSetup2faBackupCodeDownload
        {...{
          backupCodes,
          currentStep,
          reason: GleanClickEventType2FA.inline,
          email,
          onContinue: navigateForward,
          onBackButtonClick: navigateBackward,
          localizedPageTitle,
          loading: generatingCodes,
        }}
      />
    ),
    [
      backupCodes,
      currentStep,
      email,
      localizedPageTitle,
      navigateBackward,
      navigateForward,
      generatingCodes,
    ]
  );

  const CodeConfirm = useCallback(
    () => (
      <FlowSetup2faBackupCodeConfirm
        verifyCode={completeBackupCodeSetup}
        {...{
          currentStep,
          reason: GleanClickEventType2FA.inline,
          onBackButtonClick: navigateBackward,
          errorMessage: backupCodeError,
          setErrorMessage: setBackupCodeError,
          localizedPageTitle,
        }}
      />
    ),
    [
      backupCodeError,
      completeBackupCodeSetup,
      currentStep,
      localizedPageTitle,
      navigateBackward,
      setBackupCodeError,
    ]
  );

  const RecoveryPhoneSubmit = useCallback(
    () => (
      <FlowSetupRecoveryPhoneSubmitNumber
        {...{
          navigateForward,
          navigateBackward,
          verifyPhoneNumber,
          localizedPageTitle,
          reason: RecoveryPhoneSetupReason.inline,
        }}
      />
    ),
    [localizedPageTitle, navigateBackward, navigateForward, verifyPhoneNumber]
  );

  const RecoveryPhoneConfirm = useCallback(
    () => (
      <FlowSetupRecoveryPhoneConfirmCode
        {...{
          currentStep,
          reason: RecoveryPhoneSetupReason.inline,
          nationalFormatPhoneNumber:
            phoneData.nationalFormat || phoneData.phoneNumber,
          navigateForward,
          navigateBackward,
          sendCode: sendSmsCode,
          showRecoveryPhoneSuccessMessage: false,
          verifyRecoveryCode: verifySmsCode,
          localizedPageTitle,
        }}
      />
    ),
    [
      currentStep,
      localizedPageTitle,
      navigateBackward,
      navigateForward,
      phoneData.nationalFormat,
      phoneData.phoneNumber,
      sendSmsCode,
      verifySmsCode,
    ]
  );

  const Complete = useCallback(
    () =>
      backupMethod === CHOICES.phone ? (
        <FlowSetup2faComplete
          {...{
            serviceName,
            backupType: CHOICES.phone,
            lastFourPhoneDigits: phoneData.phoneNumber.slice(-4),
            reason: GleanClickEventType2FA.inline,
            onContinue: () => {
              successfulSetupHandler();
            },
          }}
        />
      ) : (
        // This is the default when enabling a recovery phone is not available
        // or the user picked backup codes on the choice screen.
        <FlowSetup2faComplete
          {...{
            serviceName,
            backupType: CHOICES.code,
            numCodesRemaining: backupCodes.length,
            reason: GleanClickEventType2FA.inline,
            onContinue: () => {
              successfulSetupHandler();
            },
          }}
        />
      ),
    [
      backupCodes.length,
      backupMethod,
      phoneData.phoneNumber,
      serviceName,
      successfulSetupHandler,
    ]
  );

  const steps = useMemo(() => {
    if (flowHasPhoneChoice) {
      switch (backupMethod) {
        case CHOICES.phone:
          return [
            BackupChoice,
            RecoveryPhoneSubmit,
            RecoveryPhoneConfirm,
            Complete,
          ];
        case CHOICES.code:
        default:
          return [BackupChoice, CodeDownload, CodeConfirm, Complete];
      }
    }

    return [CodeDownload, CodeConfirm, Complete];
  }, [
    BackupChoice,
    CodeConfirm,
    CodeDownload,
    Complete,
    RecoveryPhoneConfirm,
    RecoveryPhoneSubmit,
    backupMethod,
    flowHasPhoneChoice,
  ]);

  const step = steps[currentStep - 1];
  const stepPageTitles = new Map([
    [
      BackupChoice,
      ['inline-recovery-setup-choice-page-title', 'Choose a recovery method'],
    ],
    [
      CodeDownload,
      [
        'inline-recovery-setup-download-codes-page-title',
        'Save your backup codes',
      ],
    ],
    [
      CodeConfirm,
      [
        'inline-recovery-setup-confirm-code-page-title',
        'Confirm a backup code',
      ],
    ],
    [
      RecoveryPhoneSubmit,
      ['inline-recovery-setup-phone-number-page-title', 'Add a recovery phone'],
    ],
    [
      RecoveryPhoneConfirm,
      [
        'inline-recovery-setup-phone-code-page-title',
        'Confirm your recovery phone',
      ],
    ],
    [
      Complete,
      [
        'inline-recovery-setup-complete-page-title',
        'Two-step authentication on',
      ],
    ],
  ]);
  const stepPageTitle = stepPageTitles.get(step);

  return (
    <AppLayout
      title={
        stepPageTitle
          ? ftlMsgResolver.getMsg(stepPageTitle[0], stepPageTitle[1])
          : localizedPageTitle
      }
      wrapInCard={false}
    >
      {step()}
    </AppLayout>
  );
};

export default InlineRecoverySetup;
