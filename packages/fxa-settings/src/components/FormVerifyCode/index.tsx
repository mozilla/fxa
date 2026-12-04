/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import InputText from '../../components/InputText';
import { FtlMsg } from 'fxa-react/lib/utils';
import { logViewEvent } from '../../lib/metrics';
import { REACT_ENTRYPOINT } from '../../constants';
import { useFtlMsgResolver } from '../../models';
import { GleanClickEventDataAttrs } from '../../lib/types';
import CmsButtonWithFallback, { CmsButtonType } from '../CmsButtonWithFallback';
import Banner from '../Banner';

export enum InputModeEnum {
  text = 'text',
  tel = 'tel',
  email = 'email',
  numeric = 'numeric',
}

export const commonBackupCodeFormAttributes = {
  inputMode: InputModeEnum.text,
  pattern: '[a-zA-Z0-9]',
  maxLength: 10,
};

export type FormAttributes = {
  inputLabelText: string;
  inputFtlId: string;
  inputMode?: InputModeEnum;
  pattern: string;
  maxLength: number;
  autoComplete?: 'off' | 'one-time-code';
  submitButtonText: string;
  submitButtonFtlId: string;
};

export type FormVerifyCodeProps = {
  viewName: string;
  formAttributes: FormAttributes;
  verifyCode: (code: string) => Promise<void>;
  localizedCustomCodeRequiredMessage?: string;
  codeErrorMessage: string;
  setCodeErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  setClearMessages?: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading?: boolean;
  gleanDataAttrs?: GleanClickEventDataAttrs;
  submitFormOnPaste?: boolean;
  cmsButton?: CmsButtonType;
  onEngageCb?: () => void;
  onChangeCb?: () => void;
  className?: string;
  /** Disables the submit button during a server-side throttle window. */
  isThrottled?: boolean;
  /** Locks submit independently of the internal empty/invalid-code state. */
  disabled?: boolean;
};

type FormData = {
  code: string;
};

const FormVerifyCode = ({
  viewName,
  verifyCode,
  formAttributes,
  localizedCustomCodeRequiredMessage,
  codeErrorMessage,
  setCodeErrorMessage,
  setClearMessages,
  gleanDataAttrs,
  submitFormOnPaste,
  cmsButton,
  onEngageCb,
  onChangeCb,
  className = 'flex flex-col gap-4 my-6',
  isThrottled = false,
  disabled = false,
}: FormVerifyCodeProps) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDisabled, setIsDisabled] = useState<boolean>(true);

  const inputMode = formAttributes.inputMode || InputModeEnum.numeric;
  const ftlMsgResolver = useFtlMsgResolver();
  const localizedLabel = ftlMsgResolver.getMsg(
    formAttributes.inputFtlId,
    formAttributes.inputLabelText
  );

  const onFocus = () => {
    if (!isFocused && viewName) {
      logViewEvent(`flow.${viewName}`, 'engage', REACT_ENTRYPOINT);
      onEngageCb?.();
      setIsFocused(true);
    }
  };

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
  } = useForm<FormData>({
    criteriaMode: 'all',
    defaultValues: {
      code: '',
    },
  });

  const localizedDefaultCodeRequiredMessage = ftlMsgResolver.getMsg(
    'form-verify-code-default-error',
    'This field is required'
  );

  useEffect(() => {
    if (errors?.code?.type === 'required') {
      setCodeErrorMessage(
        localizedCustomCodeRequiredMessage ||
          localizedDefaultCodeRequiredMessage
      );
    }
  }, [
    errors,
    setCodeErrorMessage,
    localizedCustomCodeRequiredMessage,
    localizedDefaultCodeRequiredMessage,
  ]);

  const onSubmit = async ({ code }: FormData) => {
    // The onPaste auto-submit bypasses the button's disabled attribute.
    if (disabled || isThrottled) {
      return;
    }
    setIsSubmitting(true);
    await verifyCode(code.trim());
    setIsSubmitting(false);
  };

  const onPaste = async (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pastedText = event.clipboardData.getData('text').trim();
    const isValid = new RegExp(formAttributes.pattern).test(pastedText);
    if (isValid) {
      onSubmit({ code: pastedText });
    }
  };

  return (
    <form noValidate {...{ className }} onSubmit={handleSubmit(onSubmit)}>
      {codeErrorMessage && (
        <Banner
          type="error"
          bannerId="verify-code-error"
          content={{ localizedHeading: codeErrorMessage }}
        />
      )}
      {/* Using `type="text" inputmode="numeric"` shows the numeric keyboard on mobile
      and strips out whitespace on desktop, but does not add an incrementer. */}
      <InputText
        type="text"
        inputMode={inputMode}
        label={localizedLabel}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          if (inputMode === InputModeEnum.numeric) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
          }
          const value = e.target.value;
          setValue('code', value);
          const isValid =
            value.length > 0 && new RegExp(formAttributes.pattern).test(value);
          setIsDisabled(!isValid);
          if (setClearMessages) {
            setClearMessages(true);
          } else {
            setCodeErrorMessage('');
          }
          onChangeCb?.();
        }}
        onFocusCb={viewName ? onFocus : undefined}
        onPaste={submitFormOnPaste ? onPaste : undefined}
        errorText={codeErrorMessage}
        autoFocus
        pattern={formAttributes.pattern}
        maxLength={formAttributes.maxLength}
        className="text-start"
        autoComplete={formAttributes.autoComplete ?? 'off'}
        spellCheck={false}
        prefixDataTestId={viewName}
        registration={register('code', { required: true })}
        ariaDescribedBy={codeErrorMessage ? 'verify-code-error' : undefined}
      />

      <FtlMsg id={formAttributes.submitButtonFtlId}>
        <CmsButtonWithFallback
          type="submit"
          className="cta-primary cta-xl"
          disabled={isSubmitting || isDisabled || isThrottled || disabled}
          data-glean-id={gleanDataAttrs?.id}
          data-glean-label={gleanDataAttrs?.label}
          data-glean-type={gleanDataAttrs?.type}
          buttonColor={cmsButton?.color}
          buttonText={cmsButton?.text}
        >
          {formAttributes.submitButtonText}
        </CmsButtonWithFallback>
      </FtlMsg>
    </form>
  );
};

export default FormVerifyCode;
