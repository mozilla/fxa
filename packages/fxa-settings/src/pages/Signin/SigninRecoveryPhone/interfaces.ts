/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { HandledError } from '../../../lib/error-utils';
import { AuthUiError } from '../../../lib/auth-errors/auth-errors';
import { Integration } from '../../../models';
import { SigninIntegration, SigninLocationState } from '../interfaces';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';

export interface SigninRecoveryPhoneContainerProps {
  integration: Integration;
  setCurrentSplitLayout?: (value: boolean) => void;
  fxaStatusState?: FxAStatusState;
}

export interface SigninRecoveryPhoneLocationState extends SigninLocationState {
  signinState: SigninLocationState;
  lastFourPhoneDigits: string;
  sendError?: AuthUiError;
  numBackupCodes?: number;
}

export type SigninRecoveryPhoneProps = {
  lastFourPhoneDigits: string;
  verifyCode: (code: string) => Promise<HandledError | void>;
  resendCode: () => Promise<HandledError | void>;
  integration?: SigninIntegration;
  sendError?: AuthUiError;
  numBackupCodes?: number;
  signinState: SigninLocationState | null;
  setCurrentSplitLayout?: (value: boolean) => void;
};
