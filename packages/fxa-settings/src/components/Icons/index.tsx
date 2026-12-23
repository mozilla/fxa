/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { ImageProps, PreparedImage as PreparedIcon } from '../PreparedImage';
import { ReactComponent as AlertFullLegacy } from './icon_alert_triangle_full_yellow.min.svg';
import { ReactComponent as AlertOutlineCurrentLegacy } from './icon_alert_triangle_outline_current.min.svg';
import { ReactComponent as AuthenticatorAppLegacy } from './icon_authenticator_app.min.svg';
import { ReactComponent as BackupCodesLegacy } from './icon_backup_codes.min.svg';
import { ReactComponent as BackupCodesDisabledLegacy } from './icon_backup_codes_disabled.min.svg';
import { ReactComponent as BackupRecoverySmsDisabledLegacy } from './icon_backup_recovery_sms_disabled.min.svg';
import { ReactComponent as BackupRecoverySmsLegacy } from './icon_backup_recovery_sms.min.svg';
import { ReactComponent as CheckmarkGreenLegacy } from './icon_checkmark_green.min.svg';
import { ReactComponent as CheckmarkCircleFullGreenLegacy } from './icon_checkmark_circle_full_green.min.svg';
import { ReactComponent as CheckmarkCircleOutlineCurrentLegacy } from './icon_checkmark_circle_outline_current.min.svg';
import { ReactComponent as ChevronRightLegacy } from './icon_chevron_right.min.svg';
import { ReactComponent as CloseLegacy } from './icon_close.min.svg';
import { ReactComponent as Code } from './icon_code.min.svg';
import { ReactComponent as ErrorOutlineCurrentLegacy } from './icon_error_circle_outline_current.min.svg';
import { ReactComponent as FlagCanada } from './icon_flag_canada.min.svg';
import { ReactComponent as FlagUsa } from './icon_flag_usa.min.svg';
import { ReactComponent as InformationOutlineCurrentLegacy } from './icon_information_circle_outline_current.min.svg';
import { ReactComponent as InformationOutlineBlue } from './icon_information_circle_outline_blue.min.svg';
import { ReactComponent as LightbulbLegacy } from './icon_lightbulb.min.svg';
import { ReactComponent as LoadingArrowLegacy } from './icon_loading_arrow.min.svg';
import { ReactComponent as PasskeyLegacy } from './icon_passkey.min.svg';
import { ReactComponent as PencilLegacy } from './icon_pencil.min.svg';
import { ReactComponent as ArrowClockwise } from './nova/arrow-clockwise.min.svg';
import { ReactComponent as Checkmark } from './nova/checkmark.min.svg';
import { ReactComponent as CheckmarkCircleFill } from './nova/checkmark-circle-fill.min.svg';
import { ReactComponent as ChevronRightNova } from './nova/chevron-right.min.svg';
import { ReactComponent as CloseNova } from './nova/close.min.svg';
import { ReactComponent as CriticalFill } from './nova/critical-fill.min.svg';
import { ReactComponent as DeviceMobile } from './nova/device-mobile.min.svg';
import { ReactComponent as Edit } from './nova/edit.min.svg';
import { ReactComponent as InformationFill } from './nova/information-fill.min.svg';
import { ReactComponent as LightbulbNova } from './nova/lightbulb.min.svg';
import { ReactComponent as LockDocument } from './nova/lock-document.min.svg';
import { ReactComponent as PasskeyNova } from './nova/passkey.min.svg';
import { ReactComponent as WarningFill } from './nova/warning-fill.min.svg';
import { ReactComponent as ShieldCheckmark } from './nova/shield-checkmark.min.svg';
import { sized, withNova } from '../../lib/nova';

// acorn-icons glyphs are single-color (currentColor). Where the legacy SVG
// hard-codes a status color (yellow alert, green check), the Nova icon gets
// the matching nova:text-icon-* class. Banner's outline status icons use the
// filled variants, which is what Acorn's message bar component shows.

const AlertFull = withNova(
  AlertFullLegacy,
  sized(WarningFill, 'nova:text-icon-warning', 16)
);
const AlertOutlineCurrent = withNova(AlertOutlineCurrentLegacy, WarningFill);
const CheckmarkGreen = withNova(
  CheckmarkGreenLegacy,
  sized(Checkmark, 'nova:text-icon-success', 16)
);
const CheckmarkCircleFullGreen = withNova(
  CheckmarkCircleFullGreenLegacy,
  sized(CheckmarkCircleFill, 'nova:text-icon-success')
);
// The "Enabled" status on a primary Settings row; sub-rows keep CheckmarkGreen.
const CheckmarkEnabled = withNova(
  CheckmarkGreenLegacy,
  sized(CheckmarkCircleFill, 'nova:text-icon-success', 16)
);
const CheckmarkCircleOutlineCurrent = withNova(
  CheckmarkCircleOutlineCurrentLegacy,
  CheckmarkCircleFill
);
const ChevronRight = withNova(ChevronRightLegacy, ChevronRightNova);
const Close = withNova(CloseLegacy, CloseNova);
const ErrorOutlineCurrent = withNova(ErrorOutlineCurrentLegacy, CriticalFill);
const InformationOutlineCurrent = withNova(
  InformationOutlineCurrentLegacy,
  InformationFill
);
const Lightbulb = withNova(LightbulbLegacy, sized(LightbulbNova));
const LoadingArrow = withNova(LoadingArrowLegacy, ArrowClockwise);
const Passkey = withNova(PasskeyLegacy, PasskeyNova);
const Pencil = withNova(PencilLegacy, Edit);
// The disabled recovery icons look the same as the enabled ones under Nova.
const BackupCodes = withNova(BackupCodesLegacy, sized(LockDocument));
const BackupCodesDisabled = withNova(
  BackupCodesDisabledLegacy,
  sized(LockDocument)
);
const BackupRecoverySms = withNova(
  BackupRecoverySmsLegacy,
  sized(DeviceMobile)
);
const BackupRecoverySmsDisabled = withNova(
  BackupRecoverySmsDisabledLegacy,
  sized(DeviceMobile)
);
const AuthenticatorApp = withNova(
  AuthenticatorAppLegacy,
  sized(ShieldCheckmark, undefined, 32)
);

type AlertMode = 'alert' | 'attention' | 'warning';
function getAlertAria(mode: AlertMode) {
  switch (mode) {
    case 'alert':
      return {
        ariaLabel: 'Alert',
        ariaLabelFtlId: 'alert-icon-aria-label',
      };
    case 'attention':
      return {
        ariaLabel: 'Attention',
        ariaLabelFtlId: 'icon-attention-aria-label',
      };
    case 'warning':
    default:
      return {
        ariaLabel: 'Warning',
        ariaLabelFtlId: 'icon-warning-aria-label',
      };
  }
}

export type AlertProps = ImageProps & { mode: AlertMode };
export const AlertFullIcon = ({ className, ariaHidden, mode }: AlertProps) => (
  <PreparedIcon
    Image={AlertFull}
    ariaLabel="Alert"
    ariaLabelFtlId="alert-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

/**
 * To modify the icon color, pass in a tailwind classname with the desired color (text-blue-50, text-red-50, etc.)
 * This SVG icon uses currentColor for better support in High Contrast Mode
 */
export const AlertOutlineCurrentIcon = ({
  className,
  ariaHidden,
  mode,
}: AlertProps) => (
  <PreparedIcon
    Image={AlertOutlineCurrent}
    {...{ className, ariaHidden, ...getAlertAria(mode) }}
  />
);

export const AuthenticatorAppIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={AuthenticatorApp}
    ariaLabel="Authenticator Application"
    ariaLabelFtlId="authenticator-app-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const BackupCodesIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={BackupCodes}
    ariaLabel="Backup authentication codes enabled"
    ariaLabelFtlId="backup-codes-icon-aria-label-v2"
    {...{ className, ariaHidden }}
  />
);

export const BackupCodesDisabledIcon = ({
  className,
  ariaHidden,
}: ImageProps) => (
  <PreparedIcon
    Image={BackupCodesDisabled}
    ariaLabel="Backup authentication codes disabled"
    ariaLabelFtlId="backup-codes-disabled-icon-aria-label-v2"
    {...{ className, ariaHidden }}
  />
);

export const BackupRecoverySmsIcon = ({
  className,
  ariaHidden,
}: ImageProps) => (
  <PreparedIcon
    Image={BackupRecoverySms}
    ariaLabel="Recovery SMS enabled"
    ariaLabelFtlId="backup-recovery-sms-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const BackupRecoverySmsDisabledIcon = ({
  className,
  ariaHidden,
}: ImageProps) => (
  <PreparedIcon
    Image={BackupRecoverySmsDisabled}
    ariaLabel="Recovery SMS Disabled"
    ariaLabelFtlId="backup-recovery-sms-disabled-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

type CheckmarkMode = 'enabled' | 'success' | 'check';
function getCheckMarkAria(mode: CheckmarkMode) {
  switch (mode) {
    case 'enabled':
      return {
        ariaLabel: 'Enabled',
        ariaLabelFtlId: 'checkmark-enabled-icon-aria-label',
      };
    case 'success':
      return {
        ariaLabel: 'Success',
        ariaLabelFtlId: 'checkmark-success-icon-aria-label',
      };
    case 'check':
    default:
      return {
        ariaLabel: 'Check',
        ariaLabelFtlId: 'checkmark-icon-aria-label',
      };
  }
}

export type CheckmarkProps = ImageProps & { mode: CheckmarkMode };
export const CheckmarkGreenIcon = ({
  className,
  ariaHidden,
  mode,
}: CheckmarkProps) => (
  <PreparedIcon
    Image={CheckmarkGreen}
    {...{
      className,
      ariaHidden,
      ...getCheckMarkAria(mode),
    }}
  />
);

export const CheckmarkEnabledIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={CheckmarkEnabled}
    {...{ className, ariaHidden, ...getCheckMarkAria('enabled') }}
  />
);

export const CheckmarkCircleFullGreenIcon = ({
  className,
  ariaHidden,
  mode,
}: CheckmarkProps) => (
  <PreparedIcon
    Image={CheckmarkCircleFullGreen}
    {...{
      className,
      ariaHidden,
      ...getCheckMarkAria(mode),
    }}
  />
);

/**
 * To modify the icon color, pass in a tailwind classname with the desired color (text-blue-50, text-red-50, etc.)
 * This SVG icon uses currentColor for better support in High Contrast Mode
 * Checkmark icons should NOT be reversed for RTL languages. Ref: https://spectrum.adobe.com/page/bi-directionality/#Dont-mirror-checkmarks
 */
export const CheckmarkCircleOutlineCurrentIcon = ({
  className,
  ariaHidden,
  mode,
}: CheckmarkProps) => (
  <PreparedIcon
    Image={CheckmarkCircleOutlineCurrent}
    {...{
      className,
      ariaHidden,
      ...getCheckMarkAria(mode),
    }}
  />
);

export const ChevronRightIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={ChevronRight}
    ariaLabel="Chevron right"
    ariaLabelFtlId="chevron-right-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

/**
 * To modify the icon color, pass in a tailwind classname with the desired color (text-blue-50, text-red-50, etc.)
 * This SVG icon uses currentColor for better support in High Contrast Mode
 */
export const CloseIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    ariaLabel="Close message"
    ariaLabelFtlId="close-icon-aria-label"
    Image={Close}
    {...{ className, ariaHidden }}
  />
);

export const CodeIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={Code}
    ariaLabel="Code"
    ariaLabelFtlId="code-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

/**
 * To modify the icon color, pass in a tailwind classname with the desired color (text-blue-50, text-red-50, etc.)
 * This SVG icon uses currentColor for better support in High Contrast Mode
 */
export const ErrorOutlineCurrentIcon = ({
  className,
  ariaHidden,
}: ImageProps) => (
  <PreparedIcon
    Image={ErrorOutlineCurrent}
    ariaLabel="Error"
    ariaLabelFtlId="error-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const FlagCanadaIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    ariaLabel="Canadian Flag"
    ariaLabelFtlId="canadian-flag-icon-aria-label"
    Image={FlagCanada}
    {...{ className, ariaHidden }}
  />
);

export const FlagUsaIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    ariaLabel="United States Flag"
    ariaLabelFtlId="usa-flag-icon-aria-label"
    Image={FlagUsa}
    {...{ className, ariaHidden }}
  />
);

export const InformationOutlineBlueIcon = ({
  className,
  ariaHidden,
}: ImageProps) => (
  <PreparedIcon
    Image={InformationOutlineBlue}
    ariaLabel="Information"
    ariaLabelFtlId="info-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

/**
 * To modify the icon color, pass in a tailwind classname with the desired color (text-blue-50, text-red-50, etc.)
 * This SVG icon uses currentColor for better support in High Contrast Mode
 */
export const InformationOutlineCurrentIcon = ({
  className,
  ariaHidden,
}: ImageProps) => (
  <PreparedIcon
    Image={InformationOutlineCurrent}
    ariaLabel="Information"
    ariaLabelFtlId="info-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const LightbulbIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={Lightbulb}
    ariaLabel="Lightbulb"
    ariaLabelFtlId="lightbulb-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const LoadingArrowIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={LoadingArrow}
    ariaLabel="Loading"
    ariaLabelFtlId="loading-arrow-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const PasskeyIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={Passkey}
    ariaLabel="Passkey"
    ariaLabelFtlId="passkey-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);

export const EditIcon = ({ className, ariaHidden }: ImageProps) => (
  <PreparedIcon
    Image={Pencil}
    ariaLabel="Edit"
    ariaLabelFtlId="edit-icon-aria-label"
    {...{ className, ariaHidden }}
  />
);
