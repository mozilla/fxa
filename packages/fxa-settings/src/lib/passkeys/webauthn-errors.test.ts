/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import fs from 'fs';
import path from 'path';
import {
  categorizeWebAuthnError,
  ERROR_MAP,
  handleWebAuthnError,
  WebAuthnErrorCategory,
  WebAuthnErrorType,
  WebAuthnGleanReason,
  WebAuthnOperation,
} from './webauthn-errors';
import { MAC_FIREFOX_UA, WINDOWS_FIREFOX_UA } from '../test-utils';

function dom(name: string): DOMException {
  return new DOMException('test', name);
}

const OPERATIONS: WebAuthnOperation[] = ['registration', 'authentication'];

describe('categorizeWebAuthnError — user-action errors (no Sentry)', () => {
  const cases: [string, WebAuthnErrorType][] = [
    ['NotAllowedError', WebAuthnErrorType.NotAllowed],
    ['AbortError', WebAuthnErrorType.Abort],
    ['TimeoutError', WebAuthnErrorType.Timeout],
  ];

  describe.each(OPERATIONS)('operation: %s', (operation) => {
    test.each(cases)(
      '%s → UserAction, logToSentry false',
      (name, errorType) => {
        const result = categorizeWebAuthnError(dom(name), operation);
        expect(result.category).toBe(WebAuthnErrorCategory.UserAction);
        expect(result.errorType).toBe(errorType);
        expect(result.logToSentry).toBe(false);
        expect(result.ftlId).toContain(operation);
        expect(result.fallbackText).toMatch(/passkey/i);
      }
    );
  });

  it('returns distinct keys for registration vs authentication', () => {
    const reg = categorizeWebAuthnError(dom('NotAllowedError'), 'registration');
    const auth = categorizeWebAuthnError(
      dom('NotAllowedError'),
      'authentication'
    );
    expect(reg.ftlId).not.toBe(auth.ftlId);
    expect(reg.ftlId).toContain('registration');
    expect(auth.ftlId).toContain('authentication');
    expect(reg.fallbackText).not.toBe(auth.fallbackText);
  });
});

describe('categorizeWebAuthnError — device/platform errors', () => {
  const cases: [string, boolean, WebAuthnErrorType][] = [
    ['NotSupportedError', false, WebAuthnErrorType.NotSupported],
    ['SecurityError', false, WebAuthnErrorType.Security],
    ['InvalidStateError', false, WebAuthnErrorType.InvalidState],
    ['NotReadableError', false, WebAuthnErrorType.NotReadable],
  ];

  describe.each(OPERATIONS)('operation: %s', (operation) => {
    test.each(cases)(
      '%s → DevicePlatform, logToSentry %s',
      (name, logToSentry, errorType) => {
        const result = categorizeWebAuthnError(dom(name), operation);
        expect(result.category).toBe(WebAuthnErrorCategory.DevicePlatform);
        expect(result.errorType).toBe(errorType);
        expect(result.logToSentry).toBe(logToSentry);
        expect(result.fallbackText.length).toBeGreaterThan(0);
        expect(result.fallbackText).toMatch(
          /passkey|authenticator|secure site/i
        );
      }
    );
  });

  it('InvalidStateError has distinct registration key (credential already exists)', () => {
    const reg = categorizeWebAuthnError(
      dom('InvalidStateError'),
      'registration'
    );
    const auth = categorizeWebAuthnError(
      dom('InvalidStateError'),
      'authentication'
    );
    expect(reg.ftlId).toContain('registration');
    expect(auth.ftlId).toContain('authentication');
  });
});

describe('categorizeWebAuthnError — unexpected errors (Sentry enabled)', () => {
  const domCases: [string, WebAuthnErrorType][] = [
    ['ConstraintError', WebAuthnErrorType.Constraint],
    ['DataError', WebAuthnErrorType.Data],
    ['EncodingError', WebAuthnErrorType.Encoding],
    ['OperationError', WebAuthnErrorType.Operation],
    ['UnknownError', WebAuthnErrorType.Unknown],
  ];

  describe.each(OPERATIONS)('operation: %s', (operation) => {
    test.each(domCases)(
      '%s → Unexpected, logToSentry true',
      (name, errorType) => {
        const result = categorizeWebAuthnError(dom(name), operation);
        expect(result.category).toBe(WebAuthnErrorCategory.Unexpected);
        expect(result.errorType).toBe(errorType);
        expect(result.logToSentry).toBe(true);
      }
    );
  });

  test.each(OPERATIONS)('TypeError → Unexpected on %s', (operation) => {
    const result = categorizeWebAuthnError(
      new TypeError('bad options'),
      operation
    );
    expect(result.category).toBe(WebAuthnErrorCategory.Unexpected);
    expect(result.errorType).toBe(WebAuthnErrorType.Type);
    expect(result.logToSentry).toBe(true);
  });

  test.each(OPERATIONS)(
    'unrecognized DOMException → Unexpected on %s',
    (operation) => {
      const result = categorizeWebAuthnError(
        dom('SomeNewBrowserError'),
        operation
      );
      expect(result.category).toBe(WebAuthnErrorCategory.Unexpected);
      expect(result.errorType).toBe(WebAuthnErrorType.Unknown);
      expect(result.logToSentry).toBe(true);
      expect(result.ftlId).toContain(operation);
      expect(result.fallbackText).toMatch(/couldn’t/i);
    }
  );

  it('ConstraintError has distinct registration key', () => {
    const reg = categorizeWebAuthnError(dom('ConstraintError'), 'registration');
    const auth = categorizeWebAuthnError(
      dom('ConstraintError'),
      'authentication'
    );
    expect(reg.ftlId).toContain('registration');
    expect(reg.ftlId).toContain('constraint');
    expect(auth.ftlId).toBe('passkey-authentication-trouble-heading');
  });
});

describe('categorizeWebAuthnError — non-DOMException inputs default to unexpected', () => {
  const inputs: unknown[] = [
    null,
    undefined,
    0,
    '',
    {},
    [],
    new Error('plain error'),
  ];

  test.each(inputs.map((v) => [String(v), v]))(
    '%s → Unexpected, logToSentry true',
    (_, input) => {
      expect(() =>
        categorizeWebAuthnError(input, 'authentication')
      ).not.toThrow();
      const result = categorizeWebAuthnError(input, 'authentication');
      expect(result.category).toBe(WebAuthnErrorCategory.Unexpected);
      expect(result.logToSentry).toBe(true);
    }
  );
});

describe('fallbackText matches FTL strings', () => {
  const ftlPath = path.resolve(__dirname, 'en.ftl');
  const ftlContent = fs.readFileSync(ftlPath, 'utf-8');

  const ftlMessages = new Map<string, string>();
  for (const line of ftlContent.split('\n')) {
    const match = line.match(
      /^(passkey-(?:registration|authentication)-\S+)\s*=\s*(.+)$/
    );
    if (match) {
      ftlMessages.set(match[1], match[2].trim());
    }
  }

  const entries = Object.entries(ERROR_MAP);

  describe.each(OPERATIONS)('operation: %s', (operation) => {
    test.each(entries)('%s fallbackText matches FTL', (_, entry) => {
      const { ftlId, fallbackText } = entry.message[operation];
      const ftlValue = ftlMessages.get(ftlId);
      expect(ftlValue).toBeDefined();
      expect(fallbackText).toBe(ftlValue);
    });
  });
});

describe('categorizeWebAuthnError — learnMore link', () => {
  const cases: [string, WebAuthnOperation, boolean][] = [
    ['NotAllowedError', 'registration', true],
    ['AbortError', 'registration', false],
    ['TimeoutError', 'registration', false],
    ['NotSupportedError', 'registration', true],
    ['InvalidStateError', 'registration', true],
    ['ConstraintError', 'registration', true],
    ['NotReadableError', 'registration', false],
    ['SecurityError', 'registration', true],
    ['DataError', 'registration', true],
    ['NotSupportedError', 'authentication', true],
    ['NotReadableError', 'authentication', true],
    ['UnknownError', 'authentication', true],
    ['InvalidStateError', 'authentication', true],
    ['SecurityError', 'authentication', true],
    ['DataError', 'authentication', true],
    ['TimeoutError', 'authentication', false],
  ];

  it.each(cases)('%s on %s → learnMore %s', (name, operation, expected) => {
    expect(categorizeWebAuthnError(dom(name), operation).learnMore).toBe(
      expected
    );
  });

  it('links the duplicate-aware registration message', () => {
    const result = categorizeWebAuthnError(
      dom('NotAllowedError'),
      'registration',
      { hadExcludeCredentials: true }
    );
    expect(result.learnMore).toBe(true);
  });
});

describe('categorizeWebAuthnError — warning', () => {
  const cases: [string, boolean][] = [
    ['NotAllowedError', true],
    ['AbortError', true],
    ['TimeoutError', true],
    ['InvalidStateError', true],
    ['NotSupportedError', false],
    ['NotReadableError', false],
    ['SecurityError', false],
    ['UnknownError', false],
  ];

  it.each(cases)('%s on registration → warning %s', (name, expected) => {
    expect(categorizeWebAuthnError(dom(name), 'registration').warning).toBe(
      expected
    );
  });

  it('warns on the duplicate-aware registration message', () => {
    const result = categorizeWebAuthnError(
      dom('NotAllowedError'),
      'registration',
      { hadExcludeCredentials: true }
    );
    expect(result.warning).toBe(true);
  });

  it('does not warn for unrecognized errors', () => {
    expect(
      categorizeWebAuthnError(new Error('boom'), 'registration').warning
    ).toBe(false);
  });
});

describe('handleWebAuthnError', () => {
  it('calls captureException for unexpected errors', () => {
    const captureException = jest.fn();
    handleWebAuthnError(new TypeError('bad'), 'registration', captureException);
    expect(captureException).toHaveBeenCalledWith(expect.any(TypeError));
  });

  it('does not call captureException for user-action errors', () => {
    const captureException = jest.fn();
    handleWebAuthnError(
      dom('NotAllowedError'),
      'authentication',
      captureException
    );
    expect(captureException).not.toHaveBeenCalled();
  });

  it('does not call captureException for device/platform errors', () => {
    const captureException = jest.fn();
    handleWebAuthnError(
      dom('NotSupportedError'),
      'registration',
      captureException
    );
    expect(captureException).not.toHaveBeenCalled();
  });

  it('passes the original error to captureException, not the categorized result', () => {
    const captureException = jest.fn();
    const error = dom('ConstraintError');
    handleWebAuthnError(error, 'registration', captureException);
    expect(captureException).toHaveBeenCalledWith(error);
  });

  it('forwards ceremony context to categorization (duplicate-authenticator message)', () => {
    const captureException = jest.fn();
    const result = handleWebAuthnError(
      dom('NotAllowedError'),
      'registration',
      captureException,
      { hadExcludeCredentials: true }
    );
    expect(result.ftlId).toBe(
      'passkey-registration-error-not-allowed-existing-v2'
    );
    // NotSupported would route PagePasskeyAdd to its could-not-complete banner.
    expect(result.errorType).toBe(WebAuthnErrorType.NotAllowed);
  });
});

describe('categorizeWebAuthnError — UnknownError with existing passkeys', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows the already-registered message on macOS', () => {
    jest.spyOn(navigator, 'userAgent', 'get').mockReturnValue(MAC_FIREFOX_UA);
    const result = categorizeWebAuthnError(
      dom('UnknownError'),
      'registration',
      { hadExcludeCredentials: true }
    );
    expect(result.ftlId).toBe(
      'passkey-registration-error-not-allowed-existing-v2'
    );
  });

  it('stays unexpected on Windows, where UnknownError is the PRF failure', () => {
    jest
      .spyOn(navigator, 'userAgent', 'get')
      .mockReturnValue(WINDOWS_FIREFOX_UA);
    const result = categorizeWebAuthnError(
      dom('UnknownError'),
      'registration',
      { hadExcludeCredentials: true }
    );
    expect(result.ftlId).toBe('passkey-registration-error-try-again');
  });
});

describe('categorizeWebAuthnError — gleanReason taxonomy', () => {
  // Locks the Glean reason values documented on the passkey
  // *_submit_frontend_error events in fxa-ui-metrics.yaml.
  const cases: [string, WebAuthnGleanReason][] = [
    ['NotAllowedError', 'not_allowed'],
    ['AbortError', 'not_allowed'],
    ['TimeoutError', 'timeout'],
    ['NotSupportedError', 'not_supported'],
    ['SecurityError', 'security'],
    ['InvalidStateError', 'not_allowed'],
    ['NotReadableError', 'not_readable'],
    ['DataError', 'unexpected'],
    ['EncodingError', 'unexpected'],
    ['ConstraintError', 'unexpected'],
    ['OperationError', 'unexpected'],
    ['UnknownError', 'unexpected'],
  ];

  it.each(cases)('%s maps to gleanReason=%s', (name, expected) => {
    const result = categorizeWebAuthnError(dom(name), 'authentication');
    expect(result.gleanReason).toBe(expected);
  });

  it('logs every entry reporting gleanReason=unexpected to Sentry', () => {
    const notLogged = Object.entries(ERROR_MAP)
      .filter(([, e]) => e.gleanReason === 'unexpected' && !e.logToSentry)
      .map(([name]) => name);
    expect(notLogged).toEqual([]);
  });

  it('TypeError maps to gleanReason=unexpected', () => {
    const result = categorizeWebAuthnError(
      new TypeError('boom'),
      'authentication'
    );
    expect(result.gleanReason).toBe('unexpected');
  });

  it('AuthenticatorAlreadyRegistered reports not_allowed, hiding that the account has passkeys', () => {
    const result = categorizeWebAuthnError(
      dom('NotAllowedError'),
      'registration',
      { hadExcludeCredentials: true }
    );
    expect(result.gleanReason).toBe('not_allowed');
  });

  it('does not log AuthenticatorAlreadyRegistered to Sentry', () => {
    const result = categorizeWebAuthnError(
      dom('NotAllowedError'),
      'registration',
      { hadExcludeCredentials: true }
    );
    expect(result.logToSentry).toBe(false);
  });

  it('falls back to gleanReason=unexpected for unrecognized errors', () => {
    const result = categorizeWebAuthnError(
      new Error('not a DOMException'),
      'authentication'
    );
    expect(result.gleanReason).toBe('unexpected');
  });
});
