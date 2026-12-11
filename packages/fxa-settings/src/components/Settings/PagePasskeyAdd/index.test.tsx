/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router';

import { MfaGuardPagePasskeyAdd, PagePasskeyAdd } from '.';
import { Account, AppContext } from '../../../models';
import { mockAppContext, mockSettingsContext } from '../../../models/mocks';
import { SettingsContext } from '../../../models/contexts/SettingsContext';
import { AlertBarInfo } from '../../../models/AlertBarInfo';
import { MfaContext } from '../../../lib/hooks';
import { createCredential } from '../../../lib/passkeys/webauthn';
import {
  WebAuthnErrorCategory,
  WebAuthnErrorType,
} from '../../../lib/passkeys/webauthn-errors';
import GleanMetrics from '../../../lib/glean';
import { bytesToBase64url } from '../../../lib/base64url';
import { sessionToken } from '../../../lib/cache';
import { getDefault } from '../../../lib/config';

// Mock navigate
const mockNavigateWithQuery = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

// Mock LoadingSpinner
jest.mock('fxa-react/components/LoadingSpinner', () => () => (
  <div data-testid="loading-spinner">Loading…</div>
));

// Mock the alert helpers so the dispatcher tests can assert which one was invoked.
jest.mock('../../../lib/passkeys/unsupported-message', () => ({
  unsupportedPasskeyMessage: () => 'mock-unsupported-message',
  passkeyCanceledOrTimedOutMessage: () => 'mock-canceled-or-timed-out-message',
  passkeyCouldNotCompleteMessage: () => 'mock-could-not-complete-message',
}));

// Mock Sentry
const mockCaptureException = jest.fn();
jest.mock('@sentry/browser', () => ({
  captureException: (...args: unknown[]) => mockCaptureException(...args),
}));

const mockCreateCredential = jest.fn() as jest.MockedFunction<
  typeof createCredential
>;
const mockIsWebAuthnSupported = jest.fn(() => true);
jest.mock('../../../lib/passkeys/webauthn', () => ({
  createCredential: (
    ...args: Parameters<typeof createCredential>
  ): ReturnType<typeof createCredential> => mockCreateCredential(...args),
  isWebAuthnSupported: () => mockIsWebAuthnSupported(),
  // Real value (5 min); the PRF fallback reads it to bound the retry budget.
  DEFAULT_TIMEOUT_MS: 300_000,
}));

const mockHandleWebAuthnError = jest.fn();
jest.mock('../../../lib/passkeys/webauthn-errors', () => ({
  ...jest.requireActual('../../../lib/passkeys/webauthn-errors'),
  handleWebAuthnError: (...args: unknown[]) => mockHandleWebAuthnError(...args),
}));

// Mock Glean
jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    accountPref: {
      passkeyCreateView: jest.fn(),
      passkeyCreateSuccessView: jest.fn(),
      passkeyCreateSubmitFrontendError: jest.fn(),
      passkeyCreateRetryWithoutPrfRequest: jest.fn(),
    },
  },
}));

// Mock cache
jest.mock('../../../lib/cache', () => ({
  ...jest.requireActual('../../../lib/cache'),
  JwtTokenCache: {
    hasToken: jest.fn(() => true),
    getToken: jest.fn(() => 'mock-jwt'),
    subscribe: jest.fn(() => () => {}),
    getSnapshot: jest.fn(() => ({})),
    getKey: jest.fn(() => 'key'),
  },
  sessionToken: jest.fn(() => 'session-123'),
}));

// Mock auth client methods
const mockBeginPasskeyRegistration = jest.fn();
const mockCompletePasskeyRegistration = jest.fn();

let alertBarInfo: AlertBarInfo;
let mockAlertSuccess: jest.SpyInstance;
let mockAlertError: jest.SpyInstance;

const mockCreationOptions = {
  rp: { name: 'Mozilla', id: 'accounts.firefox.com' },
  user: { id: 'dXNlcg', name: 'test@example.com', displayName: 'Test' },
  challenge: 'Y2hhbGxlbmdl',
  pubKeyCredParams: [{ alg: -7, type: 'public-key' as const }],
};

const encodeClientData = (challenge: string) =>
  bytesToBase64url(
    new TextEncoder().encode(
      JSON.stringify({ type: 'webauthn.create', challenge })
    )
  );

const mockCredential = {
  id: 'Y3JlZA',
  rawId: 'Y3JlZA',
  type: 'public-key' as const,
  response: {
    clientDataJSON: encodeClientData(mockCreationOptions.challenge),
    attestationObject: 'bzJO',
  },
  clientExtensionResults: {},
};

const SYNC_OFFER_FLAGS = {
  passkeysEnabled: true,
  passkeyAuthenticationEnabled: true,
  passkeyPasswordlessSyncEnabled: true,
  passkeyCreateSyncOfferEnabled: true,
};
const MOCK_PRF_EVAL = { first: 'c2FsdA' };
const prfCreationOptions = {
  ...mockCreationOptions,
  extensions: { prf: { eval: MOCK_PRF_EVAL } },
};
const prfCredential = {
  ...mockCredential,
  clientExtensionResults: { prf: { enabled: true } },
};

function renderPage({
  featureFlags = {},
  hasPassword = true,
}: { featureFlags?: Record<string, boolean>; hasPassword?: boolean } = {}) {
  const account = {
    hasPassword,
    getCachedJwtByScope: jest.fn(() => 'mock-jwt'),
    refresh: jest.fn(),
  } as unknown as Account;

  const authClient = {
    beginPasskeyRegistration: mockBeginPasskeyRegistration,
    completePasskeyRegistration: mockCompletePasskeyRegistration,
  };

  return render(
    <AppContext.Provider
      value={mockAppContext({
        account,
        authClient: authClient as any,
        config: {
          ...getDefault(),
          featureFlags: { ...getDefault().featureFlags, ...featureFlags },
        },
      })}
    >
      <SettingsContext.Provider value={mockSettingsContext({ alertBarInfo })}>
        <MfaContext.Provider value="passkey">
          <PagePasskeyAdd />
        </MfaContext.Provider>
      </SettingsContext.Provider>
    </AppContext.Provider>
  );
}

describe('PagePasskeyAdd', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    alertBarInfo = new AlertBarInfo();
    mockAlertSuccess = jest.spyOn(alertBarInfo, 'success');
    mockAlertError = jest.spyOn(alertBarInfo, 'error');
    mockBeginPasskeyRegistration.mockResolvedValue(mockCreationOptions);
    mockCreateCredential.mockResolvedValue(mockCredential);
    mockCompletePasskeyRegistration.mockResolvedValue({
      credentialId: 'cred-1',
      name: 'Test Passkey',
      createdAt: Date.now(),
      lastUsedAt: null,
      transports: ['internal'],
      aaguid: 'aaguid-1',
      backupEligible: true,
      backupState: false,
      prfEnabled: false,
    });
  });

  it('shows loading modal on mount', () => {
    // Make the ceremony hang so we can see the modal
    mockBeginPasskeyRegistration.mockReturnValue(new Promise(() => {}));
    renderPage();
    expect(screen.getByTestId('page-passkey-add')).toBeInTheDocument();
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    expect(screen.getByText('Creating passkey…')).toBeInTheDocument();
    expect(
      screen.getByText('Follow the prompts on your device.')
    ).toBeInTheDocument();
    expect(screen.getByTestId('passkey-add-cancel')).toBeInTheDocument();
  });

  it('describes the Cancel button by the page heading', () => {
    mockBeginPasskeyRegistration.mockReturnValue(new Promise(() => {}));
    renderPage();
    expect(
      screen.getByRole('button', { name: 'Cancel' })
    ).toHaveAccessibleDescription('Creating passkey…');
  });

  it('completes ceremony and shows success alert', async () => {
    renderPage();
    await waitFor(() => {
      expect(mockAlertSuccess).toHaveBeenCalledWith('Passkey created');
    });
    expect(GleanMetrics.accountPref.passkeyCreateView).toHaveBeenCalled();
    expect(
      GleanMetrics.accountPref.passkeyCreateSuccessView
    ).toHaveBeenCalled();
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
    expect(mockBeginPasskeyRegistration).toHaveBeenCalledWith('mock-jwt');
    expect(mockCreateCredential).toHaveBeenCalledWith(
      mockCreationOptions,
      undefined,
      expect.any(AbortSignal)
    );
    expect(mockCompletePasskeyRegistration).toHaveBeenCalledWith(
      'mock-jwt',
      mockCredential,
      'Y2hhbGxlbmdl'
    );
  });

  describe('passwordless sync offer', () => {
    beforeEach(() => {
      mockBeginPasskeyRegistration.mockResolvedValue(prfCreationOptions);
      mockCreateCredential.mockResolvedValue(prfCredential);
    });

    const expectTodaysExit = async () => {
      await waitFor(() => {
        expect(mockAlertSuccess).toHaveBeenCalledWith('Passkey created');
      });
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
        replace: true,
      });
    };

    it('goes to the offer with the passkey id and the PRF salt, and shows no alert', async () => {
      renderPage({ featureFlags: SYNC_OFFER_FLAGS });

      await waitFor(() => {
        expect(mockNavigateWithQuery).toHaveBeenCalledWith(
          '/settings/passkeys/sync_offer',
          {
            replace: true,
            state: { credentialId: 'Y3JlZA', prfEval: MOCK_PRF_EVAL },
          }
        );
      });
      expect(mockAlertSuccess).not.toHaveBeenCalled();
      expect(
        GleanMetrics.accountPref.passkeyCreateSuccessView
      ).toHaveBeenCalled();
    });

    it('keeps the Settings exit when the offer flag is off', async () => {
      renderPage({
        featureFlags: {
          ...SYNC_OFFER_FLAGS,
          passkeyCreateSyncOfferEnabled: false,
        },
      });

      await expectTodaysExit();
    });

    it('keeps the Settings exit when the passkey has no PRF', async () => {
      mockCreateCredential.mockResolvedValue(mockCredential);
      renderPage({ featureFlags: SYNC_OFFER_FLAGS });

      await expectTodaysExit();
    });

    it('keeps the Settings exit when the account has no password', async () => {
      renderPage({ featureFlags: SYNC_OFFER_FLAGS, hasPassword: false });

      await expectTodaysExit();
    });
  });

  it('sends prf.enabled but not the PRF results to completePasskeyRegistration', async () => {
    mockCreateCredential.mockResolvedValue({
      ...mockCredential,
      clientExtensionResults: {
        prf: { enabled: true, results: { first: new ArrayBuffer(32) } },
      },
    });
    renderPage();
    await waitFor(() => {
      expect(mockCompletePasskeyRegistration).toHaveBeenCalledWith(
        'mock-jwt',
        {
          ...mockCredential,
          clientExtensionResults: { prf: { enabled: true } },
        },
        'Y2hhbGxlbmdl'
      );
    });
  });

  it('silently retries without PRF and succeeds when the first attempt fails with an unexpected error', async () => {
    // Windows Hello rejects a PRF eval with UnknownError (FXA-13991); the
    // ceremony should transparently retry without PRF and still succeed.
    const optionsWithPrf = {
      ...mockCreationOptions,
      extensions: { prf: { eval: { first: 'dGVzdC1wcmYtc2FsdA' } } },
    };
    mockBeginPasskeyRegistration.mockResolvedValue(optionsWithPrf);
    mockCreateCredential
      .mockRejectedValueOnce(new DOMException('transient', 'UnknownError'))
      .mockResolvedValueOnce(mockCredential);

    renderPage();

    await waitFor(() => {
      expect(mockAlertSuccess).toHaveBeenCalledWith('Passkey created');
    });
    expect(mockCreateCredential).toHaveBeenCalledTimes(2);
    // The retry drops the PRF extension.
    expect(
      mockCreateCredential.mock.calls[1][0].extensions?.prf
    ).toBeUndefined();
    // No error surfaced and no frontend-error metric emitted.
    expect(mockAlertError).not.toHaveBeenCalled();
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).not.toHaveBeenCalled();
    expect(mockCompletePasskeyRegistration).toHaveBeenCalledTimes(1);
    // The retry is tracked so we can measure how often PRF must be dropped and
    // decide when the retry can be removed.
    expect(
      GleanMetrics.accountPref.passkeyCreateRetryWithoutPrfRequest
    ).toHaveBeenCalledWith({
      event: { reason: 'UnknownError', outcome: 'success' },
    });
  });

  it('shows the generic categorizer fallback and navigates to settings on NotAllowedError', async () => {
    // NotAllowedError is the WebAuthn anti-fingerprinting catch-all: cancel,
    // UV failure, no-suitable-authenticator, and other denials are all
    // indistinguishable behind it. We deliberately do NOT route it through
    // the cancel/timeout banner — see PagePasskeyAdd dispatcher comment.
    const cancelError = new DOMException('User cancelled', 'NotAllowedError');
    mockCreateCredential.mockRejectedValue(cancelError);
    mockHandleWebAuthnError.mockReturnValue({
      category: WebAuthnErrorCategory.UserAction,
      errorType: WebAuthnErrorType.NotAllowed,
      ftlId: 'passkey-registration-error-not-allowed',
      fallbackText:
        'Passkey setup failed or is unavailable. Try again or choose another method.',
      logToSentry: false,
      gleanReason: 'not_allowed',
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        'Passkey setup failed or is unavailable. Try again or choose another method.'
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'not_allowed' },
    });
    expect(mockHandleWebAuthnError).toHaveBeenCalledWith(
      cancelError,
      'registration',
      expect.any(Function),
      { hadExcludeCredentials: false }
    );
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('forwards hadExcludeCredentials=true when the server-sent options listed existing passkeys', async () => {
    mockBeginPasskeyRegistration.mockResolvedValue({
      ...mockCreationOptions,
      excludeCredentials: [
        { id: 'Y3JlZDE', type: 'public-key', transports: ['internal'] },
      ],
    });
    const cancelError = new DOMException('not allowed', 'NotAllowedError');
    mockCreateCredential.mockRejectedValue(cancelError);
    mockHandleWebAuthnError.mockReturnValue({
      category: WebAuthnErrorCategory.UserAction,
      errorType: WebAuthnErrorType.NotAllowed,
      userMessageKey: 'passkey-registration-error-not-allowed-existing',
      logToSentry: false,
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalled();
    });
    expect(mockHandleWebAuthnError).toHaveBeenCalledWith(
      cancelError,
      'registration',
      expect.any(Function),
      { hadExcludeCredentials: true }
    );
  });

  it('shows the could-not-complete banner and navigates to settings on NotSupportedError from the ceremony', async () => {
    const notSupportedError = new DOMException(
      'not supported',
      'NotSupportedError'
    );
    mockCreateCredential.mockRejectedValue(notSupportedError);
    mockHandleWebAuthnError.mockReturnValue({
      category: WebAuthnErrorCategory.DevicePlatform,
      errorType: WebAuthnErrorType.NotSupported,
      ftlId: 'passkey-registration-error-not-supported-v2',
      fallbackText: 'Your browser or device doesn’t support passkeys.',
      logToSentry: false,
      gleanReason: 'not_supported',
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        'mock-could-not-complete-message',
        undefined,
        'account_pref_passkey_create_failed'
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'not_supported' },
    });
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('shows the cancel/timeout banner and navigates to settings on TimeoutError', async () => {
    const timeoutError = new DOMException('Timeout', 'TimeoutError');
    mockCreateCredential.mockRejectedValue(timeoutError);
    mockHandleWebAuthnError.mockReturnValue({
      category: WebAuthnErrorCategory.UserAction,
      errorType: WebAuthnErrorType.Timeout,
      ftlId: 'passkey-registration-error-timeout',
      fallbackText: 'Passkey setup was canceled. Try again.',
      logToSentry: false,
      gleanReason: 'timeout',
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        'mock-canceled-or-timed-out-message',
        undefined,
        'account_pref_passkey_create_canceled'
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'timeout' },
    });
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it.each([
    ['signs a different challenge', encodeClientData('b3RoZXI')],
    ['has unreadable clientDataJSON', 'ZXlK'],
  ])(
    'skips completePasskeyRegistration and shows the system error when the credential %s',
    async (_label, clientDataJSON) => {
      mockCreateCredential.mockResolvedValue({
        ...mockCredential,
        response: { ...mockCredential.response, clientDataJSON },
      });
      renderPage();
      await waitFor(() => {
        expect(mockAlertError).toHaveBeenCalledWith(
          'There was a problem creating your passkey. Try again later.'
        );
      });
      expect(mockCompletePasskeyRegistration).not.toHaveBeenCalled();
      expect(
        GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
      ).toHaveBeenCalledWith({ event: { reason: 'challenge_mismatch' } });
      expect(mockCaptureException).not.toHaveBeenCalled();
      expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
        replace: true,
      });
    }
  );

  describe('with the real WebAuthn categorizer', () => {
    beforeEach(() => {
      mockHandleWebAuthnError.mockImplementation(
        jest.requireActual('../../../lib/passkeys/webauthn-errors')
          .handleWebAuthnError
      );
    });

    afterEach(() => {
      mockHandleWebAuthnError.mockReset();
    });

    it('reports the shared gleanReason for a WebAuthn error', async () => {
      mockCreateCredential.mockRejectedValue(
        new DOMException('not readable', 'NotReadableError')
      );

      renderPage();
      await waitFor(() => {
        expect(
          GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
        ).toHaveBeenCalledWith({ event: { reason: 'not_readable' } });
      });
    });

    it('reports not_allowed when the ceremony fails with existing passkeys', async () => {
      mockBeginPasskeyRegistration.mockResolvedValueOnce({
        ...mockCreationOptions,
        excludeCredentials: [
          { id: 'Y3JlZDE', type: 'public-key', transports: ['internal'] },
        ],
      });
      mockCreateCredential.mockRejectedValue(
        new DOMException('not allowed', 'NotAllowedError')
      );

      renderPage();
      await waitFor(() => {
        expect(
          GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
        ).toHaveBeenCalledWith({ event: { reason: 'not_allowed' } });
      });
    });
  });

  it('handles server error on beginPasskeyRegistration', async () => {
    const serverError = new Error('Server error');
    mockBeginPasskeyRegistration.mockRejectedValue(serverError);

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        'There was a problem creating your passkey. Try again later.'
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'server_error' },
    });
    expect(mockCaptureException).toHaveBeenCalledWith(serverError);
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it.each([
    {
      call: 'beginPasskeyRegistration',
      kind: 'a network TypeError',
      mock: mockBeginPasskeyRegistration,
      error: new TypeError('Failed to fetch'),
    },
    {
      call: 'completePasskeyRegistration',
      kind: 'a timeout AbortError',
      mock: mockCompletePasskeyRegistration,
      error: new DOMException('The operation was aborted.', 'AbortError'),
    },
  ])(
    'reports network_error without Sentry when $call fails with $kind',
    async ({ mock, error }) => {
      mock.mockRejectedValue(error);

      renderPage();
      await waitFor(() => {
        expect(
          GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
        ).toHaveBeenCalledWith({
          event: { reason: 'network_error' },
        });
      });
      expect(mockHandleWebAuthnError).not.toHaveBeenCalled();
      expect(mockCaptureException).not.toHaveBeenCalled();
    }
  );

  it('reports server_error to Sentry for a TypeError that is not a network failure', async () => {
    const bug = new TypeError(
      "Cannot read properties of undefined (reading 'challenge')"
    );
    mockBeginPasskeyRegistration.mockRejectedValue(bug);

    renderPage();
    await waitFor(() => {
      expect(
        GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
      ).toHaveBeenCalledWith({
        event: { reason: 'server_error' },
      });
    });
    expect(mockCaptureException).toHaveBeenCalledWith(bug);
  });

  it('handles server error on completePasskeyRegistration', async () => {
    const serverError = new Error('Completion failed');
    mockCompletePasskeyRegistration.mockRejectedValue(serverError);

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        'There was a problem creating your passkey. Try again later.'
      );
    });
    expect(mockCaptureException).toHaveBeenCalledWith(serverError);
  });

  it('shows "Passkey limit reached" when completePasskeyRegistration returns errno 226', async () => {
    const limitError = {
      errno: 226,
      message: 'Maximum number of passkeys reached',
      code: 400,
    };
    mockCompletePasskeyRegistration.mockRejectedValue(limitError);

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith('Passkey limit reached');
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'passkey_limit_reached' },
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('shows the user-verification-required message when completePasskeyRegistration returns errno 233', async () => {
    const uvError = {
      errno: 233,
      message: 'Passkey requires user verification (PIN or biometric)',
      code: 422,
    };
    mockCompletePasskeyRegistration.mockRejectedValue(uvError);

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        'To create a passkey, set up a screen lock, PIN, fingerprint, or face recognition on your device or security key. Then try again.'
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'user_verification_required' },
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('reports server_error when completePasskeyRegistration returns errno 110 and the MFA handler skips it', async () => {
    // With a session token, the MFA handler treats errno 110 as a stale JWT and returns first.
    (sessionToken as jest.Mock).mockReturnValueOnce(undefined);
    mockCompletePasskeyRegistration.mockRejectedValue({
      errno: 110,
      message: 'Invalid token',
      code: 401,
    });

    renderPage();
    await waitFor(() => {
      expect(
        GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
      ).toHaveBeenCalledWith({
        event: { reason: 'server_error' },
      });
    });
    expect(mockAlertError).toHaveBeenCalledWith(
      expect.stringMatching(/Invalid token/)
    );
    expect(mockCaptureException).not.toHaveBeenCalled();
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('shows "Passkey limit reached" when beginPasskeyRegistration returns errno 226', async () => {
    const limitError = {
      errno: 226,
      message: 'Maximum number of passkeys reached',
      code: 400,
    };
    mockBeginPasskeyRegistration.mockRejectedValue(limitError);

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith('Passkey limit reached');
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'passkey_limit_reached' },
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('shows rate-limit message when beginPasskeyRegistration returns 429 with retryAfterLocalized', async () => {
    mockBeginPasskeyRegistration.mockRejectedValue({
      errno: 114,
      code: 429,
      message: 'Client has sent too many requests',
      retryAfter: 60,
      retryAfterLocalized: 'in 1 minute',
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        expect.stringMatching(/Please try again in 1 minute/)
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'throttled' },
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('shows rate-limit message when beginPasskeyRegistration returns 429 without retryAfterLocalized', async () => {
    mockBeginPasskeyRegistration.mockRejectedValue({
      errno: 114,
      code: 429,
      message: 'Client has sent too many requests',
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        expect.stringMatching(/Please try again later/)
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'throttled' },
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
  });

  it('reports request_blocked without Sentry when beginPasskeyRegistration is blocked', async () => {
    mockBeginPasskeyRegistration.mockRejectedValue({
      errno: 125,
      code: 400,
      message: 'The request was blocked for security reasons',
    });

    renderPage();
    await waitFor(() => {
      expect(
        GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
      ).toHaveBeenCalledWith({
        event: { reason: 'request_blocked' },
      });
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
  });

  it('shows localized message for a known non-throttle auth error', async () => {
    mockBeginPasskeyRegistration.mockRejectedValue({
      errno: 238,
      message: 'Passkey challenge expired',
    });

    renderPage();
    await waitFor(() => {
      expect(mockAlertError).toHaveBeenCalledWith(
        expect.stringMatching(/Passkey challenge failed/)
      );
    });
    expect(
      GleanMetrics.accountPref.passkeyCreateSubmitFrontendError
    ).toHaveBeenCalledWith({
      event: { reason: 'challenge_expired' },
    });
    expect(mockCaptureException).not.toHaveBeenCalled();
    expect(mockAlertError).not.toHaveBeenCalledWith(
      'System not available. Try again later.'
    );
  });

  it('cancel button shows cancellation banner and navigates back to settings', () => {
    mockBeginPasskeyRegistration.mockReturnValue(new Promise(() => {}));
    renderPage();
    fireEvent.click(screen.getByTestId('passkey-add-cancel'));
    expect(mockAlertError).toHaveBeenCalledWith(
      'mock-canceled-or-timed-out-message',
      undefined,
      'account_pref_passkey_create_canceled'
    );
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
  });

  it('cancel button aborts the in-flight WebAuthn ceremony', async () => {
    let capturedSignal: AbortSignal | undefined;
    mockCreateCredential.mockImplementation((_opts, _timeoutMs, signal) => {
      capturedSignal = signal;
      return new Promise(() => {});
    });
    renderPage();
    await waitFor(() => expect(capturedSignal).toBeDefined());
    expect(capturedSignal!.aborted).toBe(false);
    fireEvent.click(screen.getByTestId('passkey-add-cancel'));
    expect(capturedSignal!.aborted).toBe(true);
  });

  it('cancel between createCredential and completePasskeyRegistration skips the server completion call', async () => {
    let resolveCreate: (value: typeof mockCredential) => void = () => {};
    mockCreateCredential.mockImplementation(
      () =>
        new Promise<typeof mockCredential>((resolve) => {
          resolveCreate = resolve;
        })
    );
    renderPage();
    await waitFor(() => expect(mockCreateCredential).toHaveBeenCalled());
    fireEvent.click(screen.getByTestId('passkey-add-cancel'));
    await waitFor(() => resolveCreate(mockCredential));
    expect(mockCompletePasskeyRegistration).not.toHaveBeenCalled();
    expect(mockAlertSuccess).not.toHaveBeenCalled();
    expect(mockAlertError).toHaveBeenCalledWith(
      'mock-canceled-or-timed-out-message',
      undefined,
      'account_pref_passkey_create_canceled'
    );
  });

  it('cancel does not double-fire alerts when the AbortError surfaces in the catch block', async () => {
    mockCreateCredential.mockImplementation(
      (_opts, _timeoutMs, signal) =>
        new Promise<typeof mockCredential>((_resolve, reject) => {
          signal?.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        })
    );
    renderPage();
    await waitFor(() => expect(mockCreateCredential).toHaveBeenCalled());
    fireEvent.click(screen.getByTestId('passkey-add-cancel'));
    await Promise.resolve();
    await Promise.resolve();
    // Only the cancel banner — the catch block must not fire its own banner.
    expect(mockAlertError).toHaveBeenCalledTimes(1);
    expect(mockAlertError).toHaveBeenCalledWith(
      'mock-canceled-or-timed-out-message',
      undefined,
      'account_pref_passkey_create_canceled'
    );
    expect(mockHandleWebAuthnError).not.toHaveBeenCalled();
  });
});

describe('MfaGuardPagePasskeyAdd pre-check', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    alertBarInfo = new AlertBarInfo();
    mockAlertSuccess = jest.spyOn(alertBarInfo, 'success');
    mockAlertError = jest.spyOn(alertBarInfo, 'error');
    mockIsWebAuthnSupported.mockReturnValue(true);
  });

  function renderWrapper() {
    return render(
      <MemoryRouter>
        <AppContext.Provider value={mockAppContext()}>
          <SettingsContext.Provider
            value={mockSettingsContext({ alertBarInfo })}
          >
            <MfaContext.Provider value="passkey">
              <MfaGuardPagePasskeyAdd />
            </MfaContext.Provider>
          </SettingsContext.Provider>
        </AppContext.Provider>
      </MemoryRouter>
    );
  }

  it('pushes the unsupported alert and redirects to settings before MFA fires when WebAuthn is unsupported', () => {
    mockIsWebAuthnSupported.mockReturnValue(false);
    const { container } = renderWrapper();
    expect(mockAlertError).toHaveBeenCalledTimes(1);
    expect(mockAlertError).toHaveBeenCalledWith(
      'mock-unsupported-message',
      undefined,
      'account_pref_passkey_unsupported'
    );
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/settings#security', {
      replace: true,
    });
    // PagePasskeyAdd never mounts when unsupported.
    expect(container).toBeEmptyDOMElement();
    // MFA ceremony is skipped entirely.
    expect(mockBeginPasskeyRegistration).not.toHaveBeenCalled();
  });
});
