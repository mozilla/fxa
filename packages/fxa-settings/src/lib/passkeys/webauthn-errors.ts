/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ERRNO } from '@fxa/accounts/errors';
import { isMacOS } from '../utilities';

export type WebAuthnOperation = 'registration' | 'authentication';

/**
 * High-level grouping that drives Sentry logging and UI messaging strategy.
 *
 *   user_action     — User cancelled, dismissed, or let the prompt time out.
 *                     Expected outcomes; do not log to Sentry.
 *   device_platform — Browser or authenticator cannot satisfy the request.
 *                     Do not log to Sentry.
 *   unexpected      — Error we do not expect in a correct integration.
 *                     Log to Sentry for investigation.
 */
export enum WebAuthnErrorCategory {
  UserAction = 'user_action',
  DevicePlatform = 'device_platform',
  Unexpected = 'unexpected',
}

export enum WebAuthnErrorType {
  NotAllowed = 'NotAllowedError',
  Abort = 'AbortError',
  Timeout = 'TimeoutError',
  NotSupported = 'NotSupportedError',
  Security = 'SecurityError',
  InvalidState = 'InvalidStateError',
  NotReadable = 'NotReadableError',
  Type = 'TypeError',
  Constraint = 'ConstraintError',
  Data = 'DataError',
  Encoding = 'EncodingError',
  Operation = 'OperationError',
  Unknown = 'UnknownError',
}

/**
 * Reason value reported in Glean `*_submit_frontend_error` events. The
 * taxonomy in FXA-13475 collapses the larger DOMException set to a few
 * buckets, so error-shape changes inside the same bucket don't fragment
 * the metric. Every entry reporting 'unexpected' logs to Sentry, where the
 * error name is visible.
 */
export type WebAuthnGleanReason =
  | 'not_allowed'
  | 'not_readable'
  | 'not_supported'
  | 'security'
  | 'timeout'
  | 'unexpected';

/**
 * Superset of `WebAuthnGleanReason` used by the passkey sign-in submit
 * events. Adds the reasons for known server errnos.
 */
export type PasskeySignInGleanReason =
  | WebAuthnGleanReason
  | 'no_passkey_found'
  | 'throttled'
  | 'request_blocked'
  | 'authentication_failed'
  | 'challenge_expired';

export interface CategorizedWebAuthnError {
  category: WebAuthnErrorCategory;
  errorType: WebAuthnErrorType;
  ftlId: string;
  fallbackText: string;
  /** Whether the message is followed by a "Learn more" support link. */
  learnMore: boolean;
  warning: boolean;
  logToSentry: boolean;
  gleanReason: WebAuthnGleanReason;
}

type Message = {
  ftlId: string;
  fallbackText: string;
  learnMore: boolean;
  warning?: boolean;
};

interface ErrorEntry {
  category: WebAuthnErrorCategory;
  errorType: WebAuthnErrorType;
  logToSentry: boolean;
  gleanReason: WebAuthnGleanReason;
  message: Record<WebAuthnOperation, Message>;
}

const REGISTRATION_TRY_AGAIN: Omit<Message, 'learnMore'> = {
  ftlId: 'passkey-registration-error-try-again',
  fallbackText: 'Passkey setup couldn’t be completed. Try again.',
};

const REGISTRATION_COULD_NOT_COMPLETE: Message = {
  ftlId: 'passkey-registration-error-could-not-complete-v2',
  fallbackText: 'Passkey setup couldn’t be completed.',
  learnMore: true,
};

// Every sign-in failure shares this heading; the banner adds the next step.
export const SIGNIN_FAILED: Message = {
  ftlId: 'passkey-authentication-trouble-heading',
  fallbackText: 'Couldn’t sign in with a passkey',
  learnMore: true,
};

const UNEXPECTED: Record<WebAuthnOperation, Message> = {
  registration: REGISTRATION_COULD_NOT_COMPLETE,
  authentication: SIGNIN_FAILED,
};

// Usually transient: the authenticator dropped mid-ceremony.
const TRANSIENT: Record<WebAuthnOperation, Message> = {
  registration: { ...REGISTRATION_TRY_AGAIN, learnMore: false },
  authentication: SIGNIN_FAILED,
};

/** Also shown when the user cancels from the add-passkey page itself. */
export const REGISTRATION_CANCELED: Message = {
  ftlId: 'passkey-registration-canceled-v3',
  fallbackText: 'Passkey setup canceled. Try again.',
  learnMore: false,
  warning: true,
};

// Sign-in shows its own warning banner for a cancel, not this entry.
const CANCELED: Record<WebAuthnOperation, Message> = {
  registration: REGISTRATION_CANCELED,
  authentication: SIGNIN_FAILED,
};

export const ERROR_MAP: Record<string, ErrorEntry> = {
  NotAllowedError: {
    category: WebAuthnErrorCategory.UserAction,
    errorType: WebAuthnErrorType.NotAllowed,
    logToSentry: false,
    gleanReason: 'not_allowed',
    message: {
      registration: { ...REGISTRATION_TRY_AGAIN, learnMore: true },
      authentication: SIGNIN_FAILED,
    },
  },
  AbortError: {
    category: WebAuthnErrorCategory.UserAction,
    errorType: WebAuthnErrorType.Abort,
    logToSentry: false,
    gleanReason: 'not_allowed',
    message: CANCELED,
  },
  TimeoutError: {
    category: WebAuthnErrorCategory.UserAction,
    errorType: WebAuthnErrorType.Timeout,
    logToSentry: false,
    gleanReason: 'timeout',
    message: {
      registration: {
        ftlId: 'passkey-registration-error-timeout-v2',
        fallbackText: 'Passkey setup timed out. Try again.',
        learnMore: false,
      },
      authentication: {
        ftlId: 'passkey-authentication-error-timeout-v2',
        fallbackText: 'Passkey sign-in timed out. Try again.',
        learnMore: false,
      },
    },
  },

  // Raised during the prompt, so WebAuthn itself is available; the
  // authenticator refused the request.
  NotSupportedError: {
    category: WebAuthnErrorCategory.DevicePlatform,
    errorType: WebAuthnErrorType.NotSupported,
    logToSentry: false,
    gleanReason: 'not_supported',
    message: UNEXPECTED,
  },
  SecurityError: {
    category: WebAuthnErrorCategory.DevicePlatform,
    errorType: WebAuthnErrorType.Security,
    logToSentry: false,
    gleanReason: 'security',
    // An origin or RP ID mismatch: retrying can't help, so no "Try again".
    message: UNEXPECTED,
  },
  InvalidStateError: {
    category: WebAuthnErrorCategory.DevicePlatform,
    errorType: WebAuthnErrorType.InvalidState,
    logToSentry: false,
    // Chromium's duplicate-passkey error; reported like a cancel, as
    // AuthenticatorAlreadyRegistered is.
    gleanReason: 'not_allowed',
    message: {
      registration: {
        ftlId: 'passkey-registration-error-invalid-state-v2',
        fallbackText:
          'Passkey setup couldn’t be completed. This passkey is already registered.',
        learnMore: true,
        warning: true,
      },
      authentication: UNEXPECTED.authentication,
    },
  },
  NotReadableError: {
    category: WebAuthnErrorCategory.DevicePlatform,
    errorType: WebAuthnErrorType.NotReadable,
    logToSentry: false,
    gleanReason: 'not_readable',
    message: TRANSIENT,
  },

  TypeError: {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Type,
    logToSentry: true,
    gleanReason: 'unexpected',
    message: UNEXPECTED,
  },
  DataError: {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Data,
    logToSentry: true,
    gleanReason: 'unexpected',
    message: UNEXPECTED,
  },
  EncodingError: {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Encoding,
    logToSentry: true,
    gleanReason: 'unexpected',
    message: UNEXPECTED,
  },
  ConstraintError: {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Constraint,
    logToSentry: true,
    gleanReason: 'unexpected',
    message: {
      registration: {
        ftlId: 'passkey-registration-error-constraint-v2',
        fallbackText:
          'Passkey setup couldn’t be completed. Try again with a different authenticator.',
        learnMore: true,
      },
      authentication: UNEXPECTED.authentication,
    },
  },
  OperationError: {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Operation,
    logToSentry: true,
    gleanReason: 'unexpected',
    message: TRANSIENT,
  },
  UnknownError: {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Unknown,
    logToSentry: true,
    gleanReason: 'unexpected',
    message: TRANSIENT,
  },
  // Registration only: the context that detects it is never passed for sign-in.
  AuthenticatorAlreadyRegistered: {
    category: WebAuthnErrorCategory.UserAction,
    errorType: WebAuthnErrorType.NotAllowed,
    logToSentry: false,
    gleanReason: 'not_allowed',
    message: {
      registration: {
        ftlId: 'passkey-registration-error-not-allowed-existing-v2',
        fallbackText:
          'Passkey setup couldn’t be completed. This passkey may already be registered.',
        learnMore: true,
      },
      authentication: SIGNIN_FAILED,
    },
  },
};

/** Server refusals of a registration, keyed by errno. */
export const REGISTRATION_SERVER_ERRORS: Partial<Record<number, Message>> = {
  [ERRNO.PASSKEY_ALREADY_REGISTERED]:
    ERROR_MAP.InvalidStateError.message.registration,
  [ERRNO.PASSKEY_REGISTRATION_FAILED]: TRANSIENT.registration,
};

/**
 * Extra ceremony context that refines error categorization. Currently used to
 * disambiguate NotAllowedError (and UnknownError on macOS) during registration:
 * Firefox collapses user-cancel and excludeCredentials-duplicate into the same
 * DOMException, so we lean on context to choose a more helpful user-facing message.
 */
export interface WebAuthnErrorContext {
  /**
   * True when the registration options included a non-empty excludeCredentials
   * list (i.e., the user already has passkeys registered for this account).
   */
  hadExcludeCredentials?: boolean;
}

/** Never throws; unrecognized errors default to the 'unexpected' category. */
export function categorizeWebAuthnError(
  error: unknown,
  operation: WebAuthnOperation,
  context?: { hadExcludeCredentials: boolean }
): CategorizedWebAuthnError {
  const name = (() => {
    if (error instanceof TypeError) {
      return 'TypeError';
    }

    // There is a special error message when authentication is not allowed due to the authenticator already being
    // registered.
    // macOS reports an already-registered cross-device passkey as UnknownError.
    if (
      error instanceof DOMException &&
      context?.hadExcludeCredentials === true &&
      (error.name === 'NotAllowedError' ||
        (error.name === 'UnknownError' && isMacOS()))
    ) {
      return 'AuthenticatorAlreadyRegistered';
    }

    // Otherise, just return the name of the name dom exception for look up.
    if (error instanceof DOMException) {
      return error.name;
    }

    return null;
  })();

  if (name !== null) {
    const entry = ERROR_MAP[name];
    if (entry) {
      const message = entry.message[operation];
      return {
        category: entry.category,
        errorType: entry.errorType,
        ...message,
        warning:
          entry.category === WebAuthnErrorCategory.UserAction ||
          !!message.warning,
        logToSentry: entry.logToSentry,
        gleanReason: entry.gleanReason,
      };
    }
  }

  return {
    category: WebAuthnErrorCategory.Unexpected,
    errorType: WebAuthnErrorType.Unknown,
    ...UNEXPECTED[operation],
    warning: false,
    logToSentry: true,
    gleanReason: 'unexpected',
  };
}

/** Categorizes and reports to Sentry when logToSentry is true. */
export function handleWebAuthnError(
  error: unknown,
  operation: WebAuthnOperation,
  captureException: (error: unknown) => void,
  context?: { hadExcludeCredentials: boolean }
): CategorizedWebAuthnError {
  const categorized = categorizeWebAuthnError(error, operation, context);
  if (categorized.logToSentry) {
    captureException(error);
  }
  return categorized;
}
