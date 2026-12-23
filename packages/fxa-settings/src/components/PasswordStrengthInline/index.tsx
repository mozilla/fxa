/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useMemo } from 'react';
import { ReactComponent as PassedIconLegacy } from './icon-check.svg';
import { ReactComponent as FailedLegacy } from './icon-x.svg';
import { FtlMsg } from 'fxa-react/lib/utils';
import { PasswordFormType } from '../FormPasswordWithInlineCriteria';
import { ReactComponent as Checkmark } from '../Icons/nova/checkmark.min.svg';
import { ReactComponent as Close } from '../Icons/nova/close.min.svg';
import { withNova } from '../../lib/nova';
import { useFtlMsgResolver } from '../../models';

const PassedIcon = withNova(PassedIconLegacy, Checkmark);
const Failed = withNova(FailedLegacy, Close);

export type PasswordStrengthInlineProps = {
  isPasswordEmpty: boolean;
  isConfirmedPasswordEmpty: boolean;
  isTooShort: boolean;
  isSameAsEmail: boolean;
  isCommon: boolean;
  isUnconfirmed: boolean | undefined;
  passwordFormType: PasswordFormType;
  requirePasswordConfirmation?: boolean;
};

// Label for one password rule. Once the rule is checked, screen readers get one
// sentence (e.g. "At least 8 characters, met") instead of the visible label, so
// the rule and its status are read together, in the order each locale chooses.
// Also used by FormPassword so both password forms announce the same strings.
export const RequirementLabel = ({
  ftlId,
  children,
  hasError,
  className,
}: {
  ftlId: string;
  children: string;
  hasError?: boolean;
  className?: string;
}) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const isChecked = hasError !== undefined;
  const requirement = ftlMsgResolver.getMsg(ftlId, children);
  return (
    <>
      <FtlMsg id={ftlId}>
        <span aria-hidden={isChecked} {...{ className }}>
          {children}
        </span>
      </FtlMsg>
      {isChecked && (
        <FtlMsg
          id={
            hasError
              ? 'password-requirement-not-met'
              : 'password-requirement-met'
          }
          vars={{ requirement }}
        >
          <span className="sr-only">
            {`${requirement}, ${hasError ? 'not met' : 'met'}`}
          </span>
        </FtlMsg>
      )}
    </>
  );
};

const ValidationIcon = ({ hasError }: { hasError: boolean }) => {
  return hasError ? (
    <Failed
      aria-hidden
      className="inline-block nova:w-3 nova:h-3 nova:text-icon-critical"
    />
  ) : (
    <PassedIcon
      aria-hidden
      className="inline-block nova:w-3 nova:h-3 nova:text-icon-success"
    />
  );
};

export const PasswordStrengthInline = ({
  isPasswordEmpty,
  isConfirmedPasswordEmpty,
  isTooShort,
  isSameAsEmail,
  isCommon,
  isUnconfirmed,
  passwordFormType,
  requirePasswordConfirmation,
}: PasswordStrengthInlineProps) => {
  const isNewPasswordForm =
    passwordFormType === 'reset' ||
    passwordFormType === 'force-password-change';

  const passwordInstruction = useMemo(() => {
    if (isNewPasswordForm) {
      return (
        <FtlMsg id="password-strength-long-instruction">
          <p className="mb-2 text-start">
            Pick a strong password you haven’t used on other sites. Ensure it
            meets the security requirements:
          </p>
        </FtlMsg>
      );
    }

    return (
      <FtlMsg id="password-strength-short-instruction">
        <p className="mb-2 text-start">Pick a strong password:</p>
      </FtlMsg>
    );
  }, [isNewPasswordForm]);

  return (
    <div className="text-sm mb-2" id="password-strength-inline">
      {passwordInstruction}
      {/* Read before the list when a password field is described by it. */}
      <FtlMsg id="password-strength-balloon-heading">
        <span id="password-strength-inline-heading" hidden>
          Password requirements
        </span>
      </FtlMsg>
      <ul
        id="password-strength-inline-requirements"
        className="mt-2 mb-2 text-deemphasized"
      >
        <li data-testid="password-min-char-req" className="flex -mb-1">
          <span className="w-7 h-7 text-center">
            {isPasswordEmpty ? (
              <span translate="no" aria-hidden>
                •
              </span>
            ) : (
              <ValidationIcon hasError={isTooShort} />
            )}
          </span>
          <RequirementLabel
            ftlId="password-strength-inline-min-length"
            className="ps-2"
            hasError={isPasswordEmpty ? undefined : !!isTooShort}
          >
            At least 8 characters
          </RequirementLabel>
        </li>
        <li data-testid="password-not-email-req" className="flex -mb-1">
          <span className="w-7 h-7 text-center">
            {isPasswordEmpty ? (
              <span translate="no" aria-hidden>
                •
              </span>
            ) : (
              <ValidationIcon hasError={!isTooShort && isSameAsEmail} />
            )}
          </span>
          <RequirementLabel
            ftlId="password-strength-inline-not-email"
            className="ps-2"
            hasError={
              isPasswordEmpty ? undefined : !isTooShort && !!isSameAsEmail
            }
          >
            Not your email address
          </RequirementLabel>
        </li>
        <li data-testid="password-not-common-req" className="flex -mb-1">
          <span className="w-7 h-7 text-center">
            {isPasswordEmpty ? (
              <span translate="no" aria-hidden>
                •
              </span>
            ) : (
              <ValidationIcon hasError={isCommon} />
            )}
          </span>
          <RequirementLabel
            ftlId="password-strength-inline-not-common"
            className="ps-2"
            hasError={isPasswordEmpty ? undefined : !!isCommon}
          >
            Not a commonly used password
          </RequirementLabel>
        </li>
        {isUnconfirmed !== undefined && isNewPasswordForm && (
          <li data-testid="passwords-match" className="flex">
            <span className="w-7 h-7 text-center">
              {isPasswordEmpty || isConfirmedPasswordEmpty ? (
                <span translate="no" aria-hidden>
                  •
                </span>
              ) : (
                <ValidationIcon hasError={isUnconfirmed} />
              )}
            </span>
            <RequirementLabel
              ftlId="password-strength-inline-confirmed-must-match"
              className="ps-2"
              hasError={
                isPasswordEmpty || isConfirmedPasswordEmpty
                  ? undefined
                  : !!isUnconfirmed
              }
            >
              Confirmation matches the new password
            </RequirementLabel>
          </li>
        )}
        {requirePasswordConfirmation &&
          isUnconfirmed !== undefined &&
          (passwordFormType === 'signup' ||
            passwordFormType === 'post-verify-set-password') && (
            <li data-testid="passwords-match" className="flex">
              <span className="w-7 h-7 text-center">
                {isPasswordEmpty || isConfirmedPasswordEmpty ? (
                  <span translate="no" aria-hidden>
                    •
                  </span>
                ) : (
                  <ValidationIcon hasError={isUnconfirmed} />
                )}
              </span>
              <RequirementLabel
                ftlId="password-strength-inline-passwords-match"
                className="ps-2"
                hasError={
                  isPasswordEmpty || isConfirmedPasswordEmpty
                    ? undefined
                    : !!isUnconfirmed
                }
              >
                Passwords match
              </RequirementLabel>
            </li>
          )}
      </ul>
    </div>
  );
};

export default PasswordStrengthInline;
