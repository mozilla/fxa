/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Localized } from '@fluent/react';
import React, { useCallback, useState } from 'react';
import { ReactComponent as ValidIconLegacy } from './valid.svg';
import { ReactComponent as InvalidIconLegacy } from './invalid.svg';
import { ReactComponent as UnsetIconLegacy } from './unset.svg';
import { ReactComponent as CheckmarkCircleFill } from '../Icons/nova/checkmark-circle-fill.min.svg';
import { ReactComponent as CriticalFill } from '../Icons/nova/critical-fill.min.svg';
import { UseFormReturn, ValidateResult } from 'react-hook-form';
import LinkExternal from 'fxa-react/components/LinkExternal';
import InputPassword from '../InputPassword';
import Banner from '../Banner';
import PasswordValidator from '../../lib/password-validator';
import { SETTINGS_PATH } from '../../constants';
import { logViewEvent, settingsViewName } from '../../lib/metrics';
import { useNavigate } from 'react-router';
import { sized, withNova } from '../../lib/nova';
import { RequirementLabel } from '../PasswordStrengthInline';

// Unset reuses the valid glyph, deemphasized, so it keeps the same footprint.
const ValidIcon = withNova(
  ValidIconLegacy,
  sized(CheckmarkCircleFill, 'nova:text-icon-success', 16)
);
const InvalidIcon = withNova(
  InvalidIconLegacy,
  sized(CriticalFill, 'nova:text-icon-critical', 16)
);
const UnsetIcon = withNova(
  UnsetIconLegacy,
  sized(CheckmarkCircleFill, 'nova:text-deemphasized', 16)
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFormReturn = UseFormReturn<any>;

type FormPasswordProps = {
  formState: AnyFormReturn['formState'];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: Record<string, any>;
  onSubmit: () => void;
  trigger: AnyFormReturn['trigger'];
  register: AnyFormReturn['register'];
  getValues: AnyFormReturn['getValues'];
  primaryEmail: string;
  newPasswordErrorText?: string;
  setNewPasswordErrorText: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  currentPasswordErrorText?: string;
  setCurrentPasswordErrorText?: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  onFocusMetricsEvent?: string;
  onFirstFocus?: () => void;
  loading: boolean;
};

const ValidationIcon = ({
  isSet,
  hasError,
}: {
  isSet?: boolean;
  hasError: ValidateResult;
}) => {
  if (!isSet) {
    return (
      <UnsetIcon aria-hidden className="inline mr-1" data-testid="icon-unset" />
    );
  }
  return hasError ? (
    <InvalidIcon
      aria-hidden
      className="inline mr-1"
      data-testid="icon-invalid"
    />
  ) : (
    <ValidIcon aria-hidden className="inline mr-1" data-testid="icon-valid" />
  );
};

export const FormPassword = ({
  formState,
  errors,
  onSubmit,
  primaryEmail,
  trigger,
  register,
  getValues,
  newPasswordErrorText,
  setNewPasswordErrorText,
  currentPasswordErrorText,
  setCurrentPasswordErrorText,
  onFocusMetricsEvent,
  onFirstFocus,
  loading,
}: FormPasswordProps) => {
  // Eagerly read formState properties so react-hook-form's Proxy subscribes
  // to each one. Short-circuit `||` in the disabled expression would skip
  // later accesses, preventing re-renders when those properties change.
  const { isDirty, isValid, dirtyFields } = formState;

  const navigate = useNavigate();
  const goHome = useCallback(
    () => navigate(SETTINGS_PATH + '#password', { replace: true }),
    [navigate]
  );
  const passwordValidator = new PasswordValidator(primaryEmail);
  const [hasFocused, setHasFocused] = useState(false);

  const onFocus = () => {
    if (!hasFocused) {
      if (onFocusMetricsEvent) {
        logViewEvent(settingsViewName, onFocusMetricsEvent);
      }
      onFirstFocus?.();
      setHasFocused(true);
    }
  };

  return (
    <form {...{ onSubmit }}>
      <Localized id="password-strength-balloon-heading">
        <h2 id="change-password-heading">Password requirements</h2>
      </Localized>
      <ul
        id="change-password-requirements"
        className="text-deemphasized text-xs m-3 list-inside"
        data-testid="change-password-requirements"
      >
        <li data-testid="change-password-length">
          <ValidationIcon
            isSet={dirtyFields.newPassword}
            hasError={errors.newPassword?.types?.length}
          />
          <RequirementLabel
            ftlId="pw-8-chars"
            hasError={
              dirtyFields.newPassword
                ? !!errors.newPassword?.types?.length
                : undefined
            }
          >
            At least 8 characters
          </RequirementLabel>
        </li>
        <li data-testid="change-password-email">
          <ValidationIcon
            isSet={dirtyFields.newPassword}
            hasError={errors.newPassword?.types?.notEmail}
          />
          <RequirementLabel
            ftlId="pw-not-email"
            hasError={
              dirtyFields.newPassword
                ? !!errors.newPassword?.types?.notEmail
                : undefined
            }
          >
            Not your email address
          </RequirementLabel>
        </li>
        <li data-testid="change-password-common">
          <ValidationIcon
            isSet={dirtyFields.newPassword}
            hasError={errors.newPassword?.types?.uncommon}
          />
          <RequirementLabel
            ftlId="pw-commonly-used"
            hasError={
              dirtyFields.newPassword
                ? !!errors.newPassword?.types?.uncommon
                : undefined
            }
          >
            Not a commonly used password
          </RequirementLabel>
        </li>
        <li data-testid="change-password-match">
          <ValidationIcon
            isSet={dirtyFields.confirmPassword}
            hasError={errors.confirmPassword?.types?.validate}
          />
          <RequirementLabel
            ftlId="pw-change-must-match"
            hasError={
              dirtyFields.confirmPassword
                ? !!errors.confirmPassword?.types?.validate
                : undefined
            }
          >
            New password matches confirmation
          </RequirementLabel>
        </li>
      </ul>

      <Localized
        id="pw-tips"
        elems={{
          linkExternal: (
            <LinkExternal
              className="link-blue"
              data-testid="nav-link-common-passwords"
              href="https://support.mozilla.org/kb/password-strength"
            >
              {' '}
            </LinkExternal>
          ),
        }}
      >
        <p>
          Stay safe — don’t reuse passwords. See more tips to{' '}
          <LinkExternal
            className="link-blue"
            data-testid="nav-link-common-passwords"
            href="https://support.mozilla.org/kb/password-strength"
          >
            create strong passwords
          </LinkExternal>
          .
        </p>
      </Localized>

      <div className="my-6">
        {currentPasswordErrorText && (
          <Banner
            type="error"
            bannerId="current-password-error"
            content={{ localizedHeading: currentPasswordErrorText }}
          />
        )}
        {newPasswordErrorText && (
          <Banner
            type="error"
            bannerId="new-password-error"
            content={{ localizedHeading: newPasswordErrorText }}
          />
        )}
        {setCurrentPasswordErrorText && (
          <Localized id="pw-change-current-password" attrs={{ label: true }}>
            <InputPassword
              label="Enter current password"
              className="mb-2"
              errorText={currentPasswordErrorText}
              ariaDescribedBy={
                currentPasswordErrorText ? 'current-password-error' : undefined
              }
              onChange={() => {
                if (currentPasswordErrorText) {
                  setCurrentPasswordErrorText(undefined);
                }
                trigger('oldPassword');
              }}
              registration={register('oldPassword', {
                required: true,
              })}
              prefixDataTestId="current-password"
            />
          </Localized>
        )}

        <Localized id="pw-change-new-password" attrs={{ label: true }}>
          <InputPassword
            label="Enter new password"
            className="mb-2"
            errorText={newPasswordErrorText}
            ariaDescribedBy={`change-password-heading change-password-requirements${
              newPasswordErrorText ? ' new-password-error' : ''
            }`}
            onFocusCb={
              onFocusMetricsEvent || onFirstFocus ? onFocus : undefined
            }
            onChange={() => {
              if (newPasswordErrorText) {
                setNewPasswordErrorText(undefined);
              }
              trigger(['newPassword', 'confirmPassword']);
            }}
            registration={register('newPassword', {
              required: true,
              validate: {
                // Whitespace-only passwords reuse the 8-character row.
                length: (value: string) =>
                  value.length > 7 && value.trim() !== '',
                notEmail: (value: string) => {
                  return !passwordValidator.isSameAsEmail(value.toLowerCase());
                },
                uncommon: async (value: string) => {
                  const { test: isCommon } = await import(
                    '@fxa/vendored/common-password-list'
                  );
                  const input = value.toLowerCase();
                  return !isCommon(input) && !passwordValidator.isBanned(input);
                },
              },
            })}
            prefixDataTestId="new-password"
          />
        </Localized>

        <Localized id="pw-change-confirm-password" attrs={{ label: true }}>
          <InputPassword
            label="Confirm new password"
            onChange={() => trigger(['newPassword', 'confirmPassword'])}
            onFocusCb={
              onFocusMetricsEvent || onFirstFocus ? onFocus : undefined
            }
            registration={register('confirmPassword', {
              required: true,
              validate: (value: string) => value === getValues().newPassword,
            })}
            prefixDataTestId="verify-password"
          />
        </Localized>
      </div>

      <div className="flex justify-center mb-4 mx-auto max-w-64">
        <Localized id="pw-change-cancel-button">
          <button
            type="button"
            className="cta-neutral cta-base-p mx-2 flex-1"
            onClick={goHome}
            data-testid="cancel-password-button"
          >
            Cancel
          </button>
        </Localized>
        <Localized id="pw-change-save-button">
          <button
            data-testid="save-password-button"
            type="submit"
            className="cta-primary cta-base-p mx-2 flex-1"
            disabled={!isDirty || !isValid || loading}
          >
            Save
          </button>
        </Localized>
      </div>
    </form>
  );
};

export default FormPassword;
