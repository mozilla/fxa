/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import AppLocalizationProvider from 'fxa-react/lib/AppLocalizationProvider';
import { MemoryRouter } from 'react-router';
import * as Sentry from '@sentry/react';
import ScanQRContainer, { SIGNED_IN_POLL_MS } from './container';
import firefox from '../../../../lib/channels/firefox';
import {
  MOCK_NON_PAIRING_INTEGRATION,
  MOCK_PAIR_URL,
  MockAuthorityIntegration,
  emitState,
  mockAuthorityIntegration,
} from './mocks';
import { AuthorityState, Integration } from '../../../../models';
import { getDefault } from '../../../../lib/config';
import * as ReactUtils from 'fxa-react/lib/utils';
import { mockUseFxAStatus } from '../../../../lib/hooks/useFxAStatus/mocks';
import type { UseFxAStatusResult } from '../../../../lib/hooks';
import type { SignedInUser } from '../../../../lib/channels/firefox';

const MOCK_SESSION_TOKEN = 'a'.repeat(64);
const MOCK_SIGNED_IN_USER: SignedInUser = {
  uid: 'sync-uid',
  email: 'sync@example.com',
  sessionToken: MOCK_SESSION_TOKEN,
  verified: true,
};

/** What Firefox answers on fxa_status for the given account, if any. */
const signedInStatus = (
  signedInUser: SignedInUser | undefined
): UseFxAStatusResult => {
  const result = mockUseFxAStatus({ pairingVersion: 2 });
  return { ...result, fxaStatus: { ...result.fxaStatus, signedInUser } };
};

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const mockAccountProfile = jest.fn();
jest.mock('../../../../models', () => ({
  ...jest.requireActual('../../../../models'),
  useAuthClient: () => ({ accountProfile: mockAccountProfile }),
}));

jest.mock('../../../../lib/account-storage', () => ({
  getBasicAccountData: jest.fn(),
}));
const { getBasicAccountData: mockGetBasicAccountData } = jest.requireMock(
  '../../../../lib/account-storage'
);

const mockQrSkip = jest.fn();
jest.mock('../../../../lib/glean', () => ({
  __esModule: true,
  default: {
    dtmDesktop: {
      qrSkip: (...args: unknown[]) => mockQrSkip(...args),
    },
  },
}));

// Stub QRCode so the test can read the encoded value without decoding an SVG.
// The container's contract is the value it hands down; how that value is drawn
// is the page's concern, covered in index.test.tsx.
jest.mock('../../../../components/QRCode', () => ({
  __esModule: true,
  default: ({
    value,
    localizedLabel,
    loading,
  }: {
    value: string;
    localizedLabel: string;
    loading?: boolean;
  }) => (
    <img
      alt={localizedLabel}
      data-testid="scan-qr-code"
      data-value={value}
      data-loading={String(!!loading)}
    />
  ),
}));

// The container owns the pairing channel: it mints one on mount so the QR
// always scans to a channel that exists on the channel server, routes the
// integration's state changes, and closes the channel on the way out.
describe('Pair2/Authority/ScanQR container', () => {
  let integration: MockAuthorityIntegration;
  let captureException: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    integration = mockAuthorityIntegration();
    // Default to an account without 2FA so the channel opens straight away.
    mockGetBasicAccountData.mockReturnValue({
      sessionToken: MOCK_SESSION_TOKEN,
    });
    mockAccountProfile.mockResolvedValue({
      authenticationMethods: ['pwd', 'email'],
    });
    captureException = jest
      .spyOn(Sentry, 'captureException')
      .mockImplementation(() => '');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const renderContainer = (
    i: Integration = integration,
    fxaStatusResult: UseFxAStatusResult = signedInStatus(MOCK_SIGNED_IN_USER),
    locationState?: Record<string, unknown>
  ) =>
    renderWithLocalizationProvider(
      <MemoryRouter
        initialEntries={[
          { pathname: '/pair/authority/scan_qr', state: locationState },
        ]}
      >
        <ScanQRContainer integration={i} {...{ fxaStatusResult }} />
      </MemoryRouter>
    );

  // The QR is only useful while the browser can approve the sign-in it leads
  // to, so the channel is gated on fxa_status.
  describe('browser sign-in status', () => {
    let hardNavigate: jest.SpyInstance;

    beforeEach(() => {
      hardNavigate = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
    });

    it('waits for fxa_status before opening a channel', () => {
      renderContainer(
        integration,
        mockUseFxAStatus({ fxaStatusState: 'pending' })
      );

      expect(integration.createChannel).not.toHaveBeenCalled();
      expect(hardNavigate).not.toHaveBeenCalled();
      expect(mockAccountProfile).not.toHaveBeenCalled();
    });

    it.each([
      ['no signed-in user', undefined],
      ['an unverified user', { ...MOCK_SIGNED_IN_USER, verified: false }],
      [
        'a disconnected user',
        { ...MOCK_SIGNED_IN_USER, sessionToken: undefined },
      ],
    ])(
      'sends the browser back to /pair without a channel when it reports %s',
      (_, signedInUser) => {
        renderContainer(integration, signedInStatus(signedInUser));

        expect(hardNavigate).toHaveBeenCalledWith('/pair', {}, true);
        expect(integration.createChannel).not.toHaveBeenCalled();
        expect(mockAccountProfile).not.toHaveBeenCalled();
      }
    );

    it('sends a browser that did not answer back to /pair', () => {
      renderContainer(
        integration,
        mockUseFxAStatus({ fxaStatusState: 'unanswered' })
      );

      expect(hardNavigate).toHaveBeenCalledWith('/pair', {}, true);
      expect(integration.createChannel).not.toHaveBeenCalled();
      expect(mockAccountProfile).not.toHaveBeenCalled();
    });

    // Firefox for Android asking for the desktop site sends a desktop user
    // agent, but answers fxa_status without `pairing` and rejects
    // fxaccounts:pair_oauth_finish, so a QR shown there can never be approved.
    it('sends a signed-in browser that cannot approve a pairing to /pair/unsupported without a channel', async () => {
      renderContainer(integration, {
        ...mockUseFxAStatus({ pairingEnabled: false, pairingVersion: 2 }),
        fxaStatus: {
          ...mockUseFxAStatus({ pairingEnabled: false, pairingVersion: 2 })
            .fxaStatus,
          signedInUser: MOCK_SIGNED_IN_USER,
        },
      });

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/unsupported', {
          replace: true,
        })
      );
      expect(integration.createChannel).not.toHaveBeenCalled();
      expect(mockAccountProfile).not.toHaveBeenCalled();
      expect(hardNavigate).not.toHaveBeenCalled();
    });

    it('reports a browser that reached the page without the pairing capability to Sentry', async () => {
      const captureMessage = jest
        .spyOn(Sentry, 'captureMessage')
        .mockImplementation(() => '');
      renderContainer(integration, {
        ...mockUseFxAStatus({ pairingEnabled: false, pairingVersion: 2 }),
        fxaStatus: {
          ...mockUseFxAStatus({ pairingEnabled: false, pairingVersion: 2 })
            .fxaStatus,
          signedInUser: MOCK_SIGNED_IN_USER,
        },
      });

      await waitFor(() =>
        expect(captureMessage).toHaveBeenCalledWith(
          'Pairing scan_qr reached without capability',
          {
            extra: {
              userAgent: navigator.userAgent,
              platform: navigator.platform,
              maxTouchPoints: navigator.maxTouchPoints,
              pointerCoarse: undefined,
              hoverNone: undefined,
              hasOrientation: false,
              pairingVersion: 2,
              fxaStatusState: 'answered',
            },
          }
        )
      );
    });

    describe('while the QR is on screen', () => {
      let fxaStatus: jest.SpyInstance;

      beforeEach(() => {
        jest.useFakeTimers();
        fxaStatus = jest.spyOn(firefox, 'fxaStatus');
      });

      afterEach(() => {
        jest.useRealTimers();
      });

      const poll = () =>
        act(() => jest.advanceTimersByTimeAsync(SIGNED_IN_POLL_MS));

      it('asks the browser again and stays while it is signed in', async () => {
        fxaStatus.mockResolvedValue({ signedInUser: MOCK_SIGNED_IN_USER });
        renderContainer();

        await poll();
        await poll();

        expect(fxaStatus).toHaveBeenCalledTimes(2);
        expect(hardNavigate).not.toHaveBeenCalled();
        expect(integration.destroy).not.toHaveBeenCalled();
      });

      it('closes the channel and sends a browser that signed out back to /pair', async () => {
        fxaStatus.mockResolvedValue({ signedInUser: undefined });
        renderContainer();

        await poll();

        expect(integration.destroy).toHaveBeenCalled();
        expect(hardNavigate).toHaveBeenCalledWith('/pair', {}, true);
      });

      it('sends a browser that stopped answering back to /pair', async () => {
        fxaStatus.mockResolvedValue(undefined);
        renderContainer();

        await poll();

        expect(integration.destroy).toHaveBeenCalled();
        expect(hardNavigate).toHaveBeenCalledWith('/pair', {}, true);
      });

      it('stops asking once the page unmounts', async () => {
        fxaStatus.mockResolvedValue({ signedInUser: MOCK_SIGNED_IN_USER });
        const { unmount } = renderContainer();
        unmount();

        await poll();

        expect(fxaStatus).not.toHaveBeenCalled();
      });
    });
  });

  it('renders the ScanQR page', async () => {
    renderContainer();

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'Scan to connect your mobile device'
    );
  });

  it('creates a channel and encodes its pair URL in the QR', async () => {
    renderContainer();

    await waitFor(() => expect(integration.createChannel).toHaveBeenCalled());
    expect(integration.getPairUrl).toHaveBeenCalledWith('2');
    expect(await screen.findByTestId('scan-qr-code')).toHaveAttribute(
      'data-value',
      MOCK_PAIR_URL
    );
  });

  it('shows the QR as loading until the channel is created', async () => {
    let channelCreated = () => {};
    integration.createChannel.mockReturnValue(
      new Promise<void>((resolve) => {
        channelCreated = resolve;
      })
    );
    renderContainer();

    expect(await screen.findByTestId('scan-qr-code')).toHaveAttribute(
      'data-loading',
      'true'
    );
    channelCreated();
    await waitFor(() =>
      expect(screen.getByTestId('scan-qr-code')).toHaveAttribute(
        'data-loading',
        'false'
      )
    );
  });

  // Storing the pair URL re-renders the container. If the effect were keyed on
  // anything that changes per render, that re-render would tear the channel
  // down and mint a second one the supplicant's QR no longer points at.
  it('creates the channel once, not again on the re-render its own state causes', async () => {
    renderContainer();

    await waitFor(() =>
      expect(screen.getByTestId('scan-qr-code')).toHaveAttribute(
        'data-value',
        MOCK_PAIR_URL
      )
    );
    expect(integration.createChannel).toHaveBeenCalledTimes(1);
    expect(integration.destroy).not.toHaveBeenCalled();
  });

  // A failed create must not leave a QR encoding a channel the supplicant
  // cannot join.
  it('leaves the QR unset and reports to Sentry when the channel cannot be created', async () => {
    const err = new Error('channel server unreachable');
    integration.createChannel.mockRejectedValue(err);

    renderContainer();

    await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
    expect(screen.getByTestId('scan-qr-code')).toHaveAttribute(
      'data-value',
      ''
    );
    expect(integration.getPairUrl).not.toHaveBeenCalled();

    // Nothing downstream can use a half-created channel, so this is the one
    // path that does tear it down.
    expect(integration.destroy).toHaveBeenCalled();
  });

  // The channel exists but its URL cannot be built — same user-visible outcome
  // as a failed create, and it must not escape as an unhandled rejection.
  it('leaves the QR unset and reports to Sentry when the pair URL cannot be built', async () => {
    const err = new Error('missing channel key');
    integration.getPairUrl.mockImplementation(() => {
      throw err;
    });

    renderContainer();

    await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
    expect(screen.getByTestId('scan-qr-code')).toHaveAttribute(
      'data-value',
      ''
    );
  });

  // The handler is assigned before the channel is awaited, so a state change
  // arriving mid-creation still routes.
  it('routes a state change that arrives before the channel is created', async () => {
    integration.createChannel.mockReturnValue(new Promise(() => {}));
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, AuthorityState.WaitingForAuthorizations);

    expect(mockNavigate).toHaveBeenCalledWith(
      '/pair/authority/continue_on_mobile'
    );
  });

  it('navigates to the continue-on-mobile screen once the supplicant joins', async () => {
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, AuthorityState.WaitingForAuthorizations);

    expect(mockNavigate).toHaveBeenCalledWith(
      '/pair/authority/continue_on_mobile'
    );
  });

  it('navigates to the cancel screen when pairing fails', async () => {
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, AuthorityState.Failed);

    // The channel is closed before leaving, so the navigation trails it.
    await waitFor(() => expect(integration.destroy).toHaveBeenCalled());
    expect(mockNavigate).toHaveBeenCalledWith(
      '/pair/authority/timeout_and_cancel',
      { state: { reason: 'unknown' } }
    );
  });

  it.each([AuthorityState.Connecting, AuthorityState.WaitingForMetadata])(
    'stays on the page in the %s state, which resolves here',
    async (state) => {
      renderContainer();
      await waitFor(() => expect(integration.onStateChange).toBeTruthy());

      emitState(integration, state);

      expect(mockNavigate).not.toHaveBeenCalled();
    }
  );

  // The channel outlives this page: the authority moves on to the next pairing
  // screen while the supplicant is still joining, so tearing it down on unmount
  // would drop the socket mid-flow.
  it('leaves the channel open on unmount', async () => {
    const { unmount } = renderContainer();
    await waitFor(() => expect(integration.createChannel).toHaveBeenCalled());

    unmount();

    expect(integration.destroy).not.toHaveBeenCalled();
  });

  // The channel outlives this page, but the handler must not. The integration
  // lasts the whole session, so a state change arriving after the user has
  // left pairing would otherwise pull them back into the flow.
  it('stops routing state changes once unmounted', async () => {
    const { unmount } = renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    unmount();

    expect(integration.onStateChange).toBeNull();
    emitState(integration, AuthorityState.WaitingForAuthorizations);
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  // The resumable socket outlives a dropped connection, so a QR nobody scans
  // only ends by this page's own timer.
  describe('QR timeout', () => {
    const QR_TIMEOUT_MS = getDefault().pairing.qrTimeoutMinutes * 60 * 1000;

    beforeEach(() => {
      jest.useFakeTimers();
      const fxaStatus: jest.SpyInstance = jest.spyOn(firefox, 'fxaStatus');
      fxaStatus.mockResolvedValue({ signedInUser: MOCK_SIGNED_IN_USER });
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    const advance = (ms: number) =>
      act(() => jest.advanceTimersByTimeAsync(ms));

    // The timer starts once the QR is on screen, after the async setup.
    const showQr = async () => {
      const result = renderContainer();
      await waitFor(() =>
        expect(screen.getByTestId('scan-qr-code')).toHaveAttribute(
          'data-value',
          MOCK_PAIR_URL
        )
      );
      return result;
    };

    it('closes the channel and navigates to the timeout screen when nobody scans', async () => {
      await showQr();

      await advance(QR_TIMEOUT_MS);

      expect(integration.destroy).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith(
        '/pair/authority/timeout_and_cancel',
        { state: { reason: 'timeout' } }
      );
    });

    it('stays on the page until the timeout', async () => {
      await showQr();

      await advance(QR_TIMEOUT_MS - 1);

      expect(integration.destroy).not.toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('does not fire after a scan moves the page on', async () => {
      const { unmount } = await showQr();
      emitState(integration, AuthorityState.WaitingForAuthorizations);
      unmount();

      await advance(QR_TIMEOUT_MS);

      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith(
        '/pair/authority/continue_on_mobile'
      );
      expect(integration.destroy).not.toHaveBeenCalled();
    });

    it('does not start when the page unmounts before the channel is created', async () => {
      integration.createChannel.mockReturnValue(
        new Promise((resolve) => setTimeout(resolve, 1000))
      );
      const { unmount } = renderContainer();
      await advance(0);
      unmount();

      await advance(QR_TIMEOUT_MS * 2);

      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('does not start when the channel cannot be created', async () => {
      integration.createChannel.mockRejectedValue(new Error('unreachable'));
      renderContainer();

      await advance(QR_TIMEOUT_MS);

      expect(integration.destroy).toHaveBeenCalledTimes(1);
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe('skip', () => {
    // Waits for the QR to render so the channel is fully set up before the
    // user leaves, as it would be in the browser.
    const skip = async () => {
      const user = userEvent.setup();
      renderContainer();
      await waitFor(() =>
        expect(screen.getByTestId('scan-qr-code')).toHaveAttribute(
          'data-value',
          MOCK_PAIR_URL
        )
      );

      await user.click(screen.getByRole('button', { name: 'Skip for now' }));
    };

    it('records the qr_skip Glean event', async () => {
      await skip();

      expect(mockQrSkip).toHaveBeenCalledTimes(1);
    });

    // Skipping ends the flow, so unlike the other exits from this page the
    // channel does not outlive it.
    it('closes the channel', async () => {
      await skip();

      expect(integration.destroy).toHaveBeenCalledTimes(1);
    });

    // Every pairing promo exits to settings. The pairing query parameters stay
    // behind: nothing in settings reads them.
    it('navigates to settings without the pairing query', async () => {
      await skip();

      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith('/settings');
    });

    // Leaving must not wait on the channel: one that will not close is the
    // integration's problem to report, not a reason to hold the user here.
    it('still navigates and reports to Sentry when the channel will not close', async () => {
      const err = new Error('socket already gone');
      integration.destroy.mockRejectedValue(err);

      await skip();

      expect(mockNavigate).toHaveBeenCalledWith('/settings');
      await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
    });
  });

  // The code is asked for before the channel exists, so switching apps to read
  // it cannot kill a live pairing.
  describe('two-step authentication', () => {
    it('sends a 2FA account to the TOTP screen without opening a channel', async () => {
      mockAccountProfile.mockResolvedValue({
        authenticationMethods: ['pwd', 'email', 'otp'],
      });

      renderContainer();

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/authority/totp', {
          replace: true,
        })
      );
      expect(mockAccountProfile).toHaveBeenCalledWith(MOCK_SESSION_TOKEN);
      expect(integration.createChannel).not.toHaveBeenCalled();
    });

    it('sends a 2FA account to the TOTP screen when the location state has totpComplete but no code was verified', async () => {
      mockAccountProfile.mockResolvedValue({
        authenticationMethods: ['pwd', 'email', 'otp'],
      });

      renderContainer(integration, signedInStatus(MOCK_SIGNED_IN_USER), {
        totpComplete: true,
      });

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/authority/totp', {
          replace: true,
        })
      );
      expect(mockAccountProfile).toHaveBeenCalledWith(MOCK_SESSION_TOKEN);
      expect(integration.createChannel).not.toHaveBeenCalled();
    });

    it('opens the channel without a profile lookup when this browser verified a code just now', async () => {
      mockGetBasicAccountData.mockReturnValue({
        sessionToken: MOCK_SESSION_TOKEN,
        totpVerifiedAt: Date.now(),
      });

      renderContainer();

      await waitFor(() => expect(integration.createChannel).toHaveBeenCalled());
      expect(mockAccountProfile).not.toHaveBeenCalled();
    });

    it('opens the channel for an account without 2FA', async () => {
      renderContainer();

      await waitFor(() => expect(integration.createChannel).toHaveBeenCalled());
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('checks the Sync account when no local account is stored', async () => {
      mockGetBasicAccountData.mockReturnValue(null);

      renderContainer();

      await waitFor(() => expect(integration.createChannel).toHaveBeenCalled());
      expect(mockAccountProfile).toHaveBeenCalledWith(MOCK_SESSION_TOKEN);
    });

    it('asks for the Sync account code when the current local account has no 2FA', async () => {
      mockGetBasicAccountData.mockImplementation((uid?: string) =>
        uid ? null : { uid: 'local-uid', sessionToken: 'local-token' }
      );
      mockAccountProfile.mockImplementation(async (token: string) => ({
        authenticationMethods:
          token === MOCK_SESSION_TOKEN ? ['pwd', 'otp'] : ['pwd'],
      }));

      renderContainer();

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/authority/totp', {
          replace: true,
        })
      );
      expect(mockAccountProfile).toHaveBeenCalledWith(MOCK_SESSION_TOKEN);
      expect(integration.createChannel).not.toHaveBeenCalled();
    });

    it('sends the user to the TOTP screen when the profile lookup fails', async () => {
      mockAccountProfile.mockRejectedValue(
        new Error('Backend service failure')
      );

      renderContainer();

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/authority/totp', {
          replace: true,
        })
      );
      expect(integration.createChannel).not.toHaveBeenCalled();
    });

    it('shows a spinner, not the QR card, while the check is pending', () => {
      mockAccountProfile.mockReturnValue(new Promise(() => {}));

      renderContainer();

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
      expect(screen.queryByTestId('scan-qr-code')).not.toBeInTheDocument();
      expect(integration.createChannel).not.toHaveBeenCalled();
    });
  });

  // Back after Skip re-enters the page client-side with the integration that
  // was built for /settings.
  describe('an integration that is not the pairing authority', () => {
    let hardNavigate: jest.SpyInstance;

    beforeEach(() => {
      hardNavigate = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
    });

    it('reloads the page in place, keeping the query', () => {
      renderContainer(MOCK_NON_PAIRING_INTEGRATION);

      expect(hardNavigate).toHaveBeenCalledWith(
        '/pair/authority/scan_qr',
        {},
        true,
        true
      );
    });

    it('shows a spinner, not the QR card, while it reloads', () => {
      renderContainer(MOCK_NON_PAIRING_INTEGRATION);

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
      expect(screen.queryByTestId('scan-qr-code')).not.toBeInTheDocument();
    });

    it('does not open a channel when the pairing integration arrives before the reload', () => {
      const { rerender } = renderContainer(MOCK_NON_PAIRING_INTEGRATION);

      // Same tree as renderContainer, so the container updates in place.
      rerender(
        <AppLocalizationProvider
          messages={{ en: ['testo: lol'] }}
          reportError={() => {}}
        >
          <MemoryRouter initialEntries={['/pair/authority/scan_qr']}>
            <ScanQRContainer
              integration={integration}
              fxaStatusResult={signedInStatus(MOCK_SIGNED_IN_USER)}
            />
          </MemoryRouter>
        </AppLocalizationProvider>
      );

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();

      expect(integration.createChannel).not.toHaveBeenCalled();
      expect(mockAccountProfile).not.toHaveBeenCalled();
    });
  });

  // The authority is the already-signed-in desktop browser; a phone cannot
  // display a QR for another phone to scan.
  it('throws when the authority is a Firefox mobile client', () => {
    integration.isFirefoxMobileClient.mockReturnValue(true);

    expect(() => renderContainer()).toThrow('Mobile to desktop not supported!');
  });

  it('never opens a channel for a rejected integration', () => {
    integration.isFirefoxMobileClient.mockReturnValue(true);

    expect(() => renderContainer()).toThrow();
    expect(integration.createChannel).not.toHaveBeenCalled();
  });
});
