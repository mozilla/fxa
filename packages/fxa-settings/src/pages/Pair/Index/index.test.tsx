/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import {
  mockAppContext,
  mockSession,
  renderWithRouter,
} from '../../../models/mocks';
import userEvent from '@testing-library/user-event';
import { readPairingAttribution } from '../../../lib/pairing-attribution';
import { usePageViewEvent } from '../../../lib/metrics';
import { REACT_ENTRYPOINT } from '../../../constants';
import GleanMetrics from '../../../lib/glean';
import firefox, { type SignedInUser } from '../../../lib/channels/firefox';
import * as ReactUtils from 'fxa-react/lib/utils';
import { MOCK_ERROR } from './mocks';
import { MOCK_CMS_INFO } from '../../mocks';
import Pair, { viewName } from '.';
import { mockUseFxAStatus } from '../../../lib/hooks/useFxAStatus/mocks';
import type { FxAStatusState } from '../../../lib/hooks/useFxAStatus';
import { getDefault } from '../../../lib/config';
import { PAIR_GLEAN_REASONS } from '../../../lib/glean/pair-reasons';
import { Integration } from '../../../models';
import { parsePairingHash } from '../../../lib/pairing/pair-url';
import { Devices } from '../../../lib/utilities';
import {
  capturePairingChannelParams,
  resetPairingChannelParamsForTest,
} from '../../../lib/pairing-channel-params';
import { getBasicAccountData } from '../../../lib/account-storage';
import { pairingRequiresTotp } from '../../../lib/pairing/totp-gate';

jest.mock('../../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
}));

let mockLocationState: unknown = null;
let mockLocationSearch = '';
const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: () => ({
    pathname: '/pair',
    search: mockLocationSearch,
    // Startup strips the pairing fragment before the router ever sees it.
    hash: '',
    state: mockLocationState,
  }),
  useNavigate: () => mockNavigate,
}));

/**
 * Startup lifts the pairing fragment out of the URL so its channel key cannot
 * reach telemetry, and the page reads that capture rather than the live hash.
 * Tests therefore set the hash and then run the same capture production runs.
 */
function setPairingHash(hash: string) {
  window.location.hash = hash;
  resetPairingChannelParamsForTest();
  capturePairingChannelParams();
}

jest.mock('../../../lib/channels/firefox', () => ({
  __esModule: true,
  default: {
    send: jest.fn(),
    // No defaults here on purpose — `beforeEach` owns them; see the note there.
    requestSignedInUser: jest.fn(),
    fxaOAuthFlowBegin: jest.fn(),
  },
  buildSyncOAuthSearch: jest.requireActual('../../../lib/channels/firefox')
    .buildSyncOAuthSearch,
  canPairFromBrowser: jest.requireActual('../../../lib/channels/firefox')
    .canPairFromBrowser,
  FirefoxCommand: {
    PairPreferences: 'fxaccounts:pair_preferences',
  },
}));

// Most renders here pass no AppContext; the TOTP gate only needs a client.
const mockAuthClient = {};
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAuthClient: () => mockAuthClient,
}));

jest.mock('../../../lib/account-storage', () => ({
  ...jest.requireActual('../../../lib/account-storage'),
  getBasicAccountData: jest.fn(),
}));

jest.mock('../../../lib/pairing/totp-gate', () => ({
  pairingRequiresTotp: jest.fn(),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    isDone: () => Promise.resolve(),
    cadFireFox: {
      scanQrRedirect: jest.fn(),
      downloadFirefoxRedirect: jest.fn(),
      choiceView: jest.fn(),
      view: jest.fn(),
      choiceEngage: jest.fn(),
      choiceSubmit: jest.fn(),
      choiceNotnowSubmit: jest.fn(),
      notnowSubmit: jest.fn(),
      syncDeviceSubmit: jest.fn(),
    },
  },
}));

// Stub QRCode so the test can read the encoded URL without decoding an SVG; covered in its own test.
jest.mock('../../../components/QRCode', () => ({
  __esModule: true,
  default: ({
    value,
    localizedLabel,
  }: {
    value: string;
    localizedLabel: string;
  }) => <img alt={localizedLabel} data-testid="pair-qr" data-value={value} />,
}));

// Pair holds a spinner until the browser answers fxa_status, so every render
// needs a settled result.
const defaultProps: React.ComponentProps<typeof Pair> = {
  fxaStatusResult: mockUseFxAStatus(),
};

/** The signed-in browser every test starts from; see the `beforeEach` below. */
const MOCK_SYNC_SIGNED_IN_USER: SignedInUser = {
  uid: 'sync-uid',
  email: 'sync@example.com',
  sessionToken: 'token',
  verified: true,
};

/** The OAuth params Firefox hands back from fxaOAuthFlowBegin. */
const MOCK_OAUTH_PARAMS = {
  action: 'signin',
  response_type: 'code',
  access_type: 'offline',
  scope: 'profile https://identity.mozilla.com/apps/oldsync',
  client_id: 'cid-abc',
  state: 'state-xyz',
  code_challenge: 'cc',
  code_challenge_method: 'S256',
};

const sendTabIntegration = {
  data: { entrypoint: 'send-tab-toolbar-icon' },
} as unknown as React.ComponentProps<typeof Pair>['integration'];

const webIntegration = {
  data: { entrypoint: 'fxa_app_menu' },
} as unknown as React.ComponentProps<typeof Pair>['integration'];

/** What firefox.com/pair sends: a service and a client, no attribution. */
const noEntrypointIntegration = {
  data: { service: 'sync' },
} as unknown as React.ComponentProps<typeof Pair>['integration'];

describe('Pair', () => {
  // jsdom's default UA lacks "Firefox", which would trip the mount-effect UA check and redirect to /pair/unsupported.
  const realUserAgent = navigator.userAgent;
  beforeAll(() => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:124.0) ' +
        'Gecko/20100101 Firefox/124.0',
      configurable: true,
    });
  });
  afterAll(() => {
    Object.defineProperty(navigator, 'userAgent', {
      value: realUserAgent,
      configurable: true,
    });
  });

  beforeEach(() => {
    localStorage.clear();
    // `jest.clearAllMocks()` clears calls but neither implementations nor queued
    // `mockResolvedValueOnce` values, and this package sets neither `clearMocks`
    // nor `resetMocks` — so WebChannel overrides would otherwise leak into later
    // tests. Reset fully, then re-establish the defaults here; this hook is the
    // single source of truth for them, so the module factory declares none.
    jest.mocked(firefox.requestSignedInUser).mockReset();
    jest.mocked(firefox.fxaOAuthFlowBegin).mockReset();
    jest
      .mocked(firefox.requestSignedInUser)
      .mockResolvedValue(MOCK_SYNC_SIGNED_IN_USER);
    jest.mocked(firefox.fxaOAuthFlowBegin).mockResolvedValue(null);
    jest.mocked(getBasicAccountData).mockReset().mockReturnValue(null);
    jest.mocked(pairingRequiresTotp).mockReset().mockResolvedValue(false);
  });

  afterEach(() => {
    jest.clearAllMocks();
    mockLocationState = null;
    mockLocationSearch = '';
    setPairingHash('');
  });

  // Render Pair and wait for the bootstrap spinner to clear before asserting.
  async function renderPair(
    props: Partial<React.ComponentProps<typeof Pair>> = {}
  ): Promise<void> {
    renderWithRouter(
      <Pair {...defaultProps} {...props} />,
      {},
      mockAppContext()
    );
    await screen.findByLabelText(/I already have Firefox for mobile/);
  }

  describe('choice screen', () => {
    it('renders the choice screen by default', async () => {
      await renderPair();
      expect(
        screen.getByText('Sync your Firefox experience')
      ).toBeInTheDocument();
      expect(
        screen.getByText('Select an option to continue:')
      ).toBeInTheDocument();
      expect(
        screen.getByLabelText(/I already have Firefox for mobile/)
      ).toBeInTheDocument();
      expect(
        screen.getByLabelText(/I don’t have Firefox for mobile/)
      ).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();
      expect(
        screen.getByTestId('pair-choice-icon-has-mobile')
      ).toBeInTheDocument();
      expect(
        screen.getByTestId('pair-choice-icon-needs-mobile')
      ).toBeInTheDocument();
    });

    // Helper reads the reason actually handed to Glean rather than pinning the
    // whole call shape, so a behaviour-preserving change to how the argument is
    // built doesn't break these.
    const recordedReason = () =>
      (GleanMetrics.cadFireFox.choiceView as jest.Mock).mock.calls[0]?.[0]
        ?.event?.reason;

    it('fires choiceView with no reason when there is no pairReason', async () => {
      await renderPair();
      expect(GleanMetrics.cadFireFox.choiceView).toHaveBeenCalledTimes(1);
      expect(recordedReason()).toBeUndefined();
    });

    it.each(PAIR_GLEAN_REASONS)(
      'fires choiceView with reason %s from location state',
      async (pairReason) => {
        mockLocationState = { pairReason };
        await renderPair();
        expect(recordedReason()).toBe(pairReason);
      }
    );

    // Flows that stop at /signup_confirmed_sync or /inline_recovery_key_setup
    // reach /pair by hard navigation, so the reason arrives as a query param.
    it.each(PAIR_GLEAN_REASONS)(
      'fires choiceView with reason %s from the query param',
      async (pairReason) => {
        mockLocationSearch = `?pairReason=${pairReason}`;
        await renderPair();
        expect(recordedReason()).toBe(pairReason);
      }
    );

    it('prefers location state over the query param', async () => {
      mockLocationState = { pairReason: 'otp_login' };
      mockLocationSearch = '?pairReason=password_login';
      await renderPair();
      expect(recordedReason()).toBe('otp_login');
    });

    it.each(['not-a-real-flow', '<script>alert(1)</script>', ' otp_login'])(
      'ignores the unrecognized query param %j',
      async (pairReason) => {
        mockLocationSearch = `?pairReason=${encodeURIComponent(pairReason)}`;
        await renderPair();
        expect(recordedReason()).toBeUndefined();
      }
    );

    it('ignores an unrecognized value in location state', async () => {
      mockLocationState = { pairReason: 'not-a-real-flow' };
      await renderPair();
      expect(recordedReason()).toBeUndefined();
    });

    it('enables Continue button after selecting a radio', async () => {
      await renderPair();
      fireEvent.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      expect(
        screen.getByRole('button', { name: 'Continue' })
      ).not.toBeDisabled();
    });

    it('fires choiceEngage with "has mobile" reason', async () => {
      await renderPair();
      fireEvent.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      expect(GleanMetrics.cadFireFox.choiceEngage).toHaveBeenCalledWith({
        event: { reason: 'has mobile' },
      });
    });

    it('fires choiceEngage with "does not have mobile" reason', async () => {
      await renderPair();
      fireEvent.click(screen.getByLabelText(/I don’t have Firefox for mobile/));
      expect(GleanMetrics.cadFireFox.choiceEngage).toHaveBeenCalledWith({
        event: { reason: 'does not have mobile' },
      });
    });

    it('sends pair_preferences when "has mobile" is selected and Continue is clicked', async () => {
      await renderPair();
      fireEvent.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
      expect(GleanMetrics.cadFireFox.choiceSubmit).toHaveBeenCalledWith({
        event: { reason: 'has mobile' },
      });
      await waitFor(() =>
        expect(firefox.send).toHaveBeenCalledWith(
          'fxaccounts:pair_preferences',
          {}
        )
      );
    });

    it('transitions to download screen when "needs mobile" is selected and Continue is clicked', async () => {
      await renderPair();
      fireEvent.click(screen.getByLabelText(/I don’t have Firefox for mobile/));
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
      expect(GleanMetrics.cadFireFox.choiceSubmit).toHaveBeenCalledWith({
        event: { reason: 'does not have mobile' },
      });
      expect(
        screen.getByText('Download Firefox for mobile')
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Continue to sync' })
      ).toBeInTheDocument();
    });

    it('fires choiceNotnowSubmit when "Not now" is clicked on choice screen', async () => {
      await renderPair();
      fireEvent.click(screen.getByText('Not now'));
      expect(GleanMetrics.cadFireFox.choiceNotnowSubmit).toHaveBeenCalled();
    });
  });

  describe('download screen', () => {
    async function renderAndNavigateToDownload(
      props: Partial<React.ComponentProps<typeof Pair>> = {}
    ): Promise<void> {
      await renderPair(props);
      fireEvent.click(screen.getByLabelText(/I don’t have Firefox for mobile/));
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    }

    it('renders download screen with QR code and instructions', async () => {
      await renderAndNavigateToDownload();
      expect(
        screen.getByText('Download Firefox for mobile')
      ).toBeInTheDocument();
      expect(
        screen.getByText(/To sync Firefox on your phone or tablet/)
      ).toBeInTheDocument();
      expect(screen.getByRole('img', { name: 'QR code' })).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Continue to sync' })
      ).toBeInTheDocument();
    });

    it('encodes the send-tab Mozilla download link in the QR for a send-tab entrypoint', async () => {
      await renderAndNavigateToDownload({ integration: sendTabIntegration });
      expect(screen.getByTestId('pair-qr').getAttribute('data-value')).toBe(
        'https://mzl.la/4vr1mWU'
      );
    });

    it('encodes the generic Mozilla download link for a non-send-tab entrypoint', async () => {
      await renderAndNavigateToDownload({ integration: webIntegration });
      expect(screen.getByTestId('pair-qr').getAttribute('data-value')).toBe(
        'https://mzl.la/4vbFJda'
      );
    });

    it('fires view Glean event when download screen renders', async () => {
      await renderAndNavigateToDownload();
      expect(GleanMetrics.cadFireFox.view).toHaveBeenCalled();
    });

    it('sends pair_preferences on "Continue to sync"', async () => {
      await renderAndNavigateToDownload();
      fireEvent.click(screen.getByRole('button', { name: 'Continue to sync' }));
      expect(GleanMetrics.cadFireFox.syncDeviceSubmit).toHaveBeenCalled();
      await waitFor(() =>
        expect(firefox.send).toHaveBeenCalledWith(
          'fxaccounts:pair_preferences',
          {}
        )
      );
    });

    it('fires notnowSubmit when "Not now" is clicked on download screen', async () => {
      await renderAndNavigateToDownload();
      fireEvent.click(screen.getByText('Not now'));
      expect(GleanMetrics.cadFireFox.notnowSubmit).toHaveBeenCalled();
    });

    it('navigates back to choice screen on back button', async () => {
      await renderAndNavigateToDownload();
      const backButton = screen.getByTitle('Back');
      fireEvent.click(backButton);
      await waitFor(() => {
        expect(
          screen.getByText('Select an option to continue:')
        ).toBeInTheDocument();
      });
    });
  });

  describe('TOTP gate before pairing', () => {
    const TOTP_VERIFIED_AT = 1_700_000_000_000;
    const TOTP_ROUTE_CALL = [
      '/pair/auth/totp',
      { state: { returnToPair: true } },
    ] as const;

    beforeEach(() => {
      jest.mocked(getBasicAccountData).mockReturnValue({
        uid: 'sync-uid',
        email: 'sync@example.com',
        metricsEnabled: true,
        verified: true,
        sessionToken: 'session-token',
        sessionVerified: true,
        totpVerifiedAt: TOTP_VERIFIED_AT,
      });
    });

    async function goToDownloadScreen() {
      const user = userEvent.setup();
      await renderPair();
      await user.click(
        screen.getByLabelText(/I don’t have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await screen.findByText('Download Firefox for mobile');
      return user;
    }

    it('sends a 2FA account to /pair/auth/totp on Continue instead of pairing', async () => {
      jest.mocked(pairingRequiresTotp).mockResolvedValue(true);
      const user = userEvent.setup();
      await renderPair();
      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
      );
      expect(pairingRequiresTotp).toHaveBeenCalledWith(
        mockAuthClient,
        MOCK_SYNC_SIGNED_IN_USER.sessionToken,
        {
          verifiedAt: TOTP_VERIFIED_AT,
          maxAgeMs: getDefault().pairing.totpMaxAgeMinutes * 60 * 1000,
        }
      );
      expect(firefox.send).not.toHaveBeenCalled();
    });

    it('passes its origin to /pair/auth/totp', async () => {
      jest.mocked(pairingRequiresTotp).mockResolvedValue(true);
      mockLocationState = { origin: 'signin' };
      const user = userEvent.setup();
      await renderPair();
      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/auth/totp', {
          state: { returnToPair: true, origin: 'signin' },
        })
      );
    });

    it('sends a 2FA account to /pair/auth/totp on "Continue to sync"', async () => {
      jest.mocked(pairingRequiresTotp).mockResolvedValue(true);
      const user = await goToDownloadScreen();
      await user.click(
        screen.getByRole('button', { name: 'Continue to sync' })
      );
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
      );
      expect(firefox.send).not.toHaveBeenCalled();
    });

    it('sends pair_preferences at once when no code is required', async () => {
      const user = userEvent.setup();
      await renderPair();
      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() =>
        expect(firefox.send).toHaveBeenCalledWith(
          'fxaccounts:pair_preferences',
          {}
        )
      );
      expect(pairingRequiresTotp).toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalledWith(...TOTP_ROUTE_CALL);
    });

    describe('with the real gate', () => {
      const { pairingRequiresTotp: actualGate } = jest.requireActual(
        '../../../lib/pairing/totp-gate'
      );
      const accountProfile = jest.fn();

      beforeEach(() => {
        accountProfile.mockReset();
        jest
          .mocked(pairingRequiresTotp)
          .mockImplementation((_authClient, sessionToken, recentCode) =>
            actualGate({ accountProfile }, sessionToken, recentCode)
          );
      });

      async function clickContinue() {
        const user = userEvent.setup();
        await renderPair();
        await user.click(
          screen.getByLabelText(/I already have Firefox for mobile/)
        );
        await user.click(screen.getByRole('button', { name: 'Continue' }));
      }

      it('sends an account with no session token to /pair/auth/totp', async () => {
        jest.mocked(getBasicAccountData).mockReturnValue(null);
        jest.mocked(firefox.requestSignedInUser).mockResolvedValue(undefined);
        await clickContinue();
        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
        );
        expect(accountProfile).not.toHaveBeenCalled();
        expect(firefox.send).not.toHaveBeenCalled();
      });

      it('sends the user to /pair/auth/totp when the profile lookup fails', async () => {
        accountProfile.mockRejectedValue(new Error('Backend service failure'));
        await clickContinue();
        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
        );
        expect(accountProfile).toHaveBeenCalledWith(
          MOCK_SYNC_SIGNED_IN_USER.sessionToken
        );
        expect(firefox.send).not.toHaveBeenCalled();
      });
    });

    it('checks the Firefox Sync account, not the current local account', async () => {
      jest.mocked(getBasicAccountData).mockImplementation((uid?: string) =>
        uid === 'sync-uid'
          ? null
          : {
              uid: 'local-uid',
              email: 'local@example.com',
              metricsEnabled: true,
              verified: true,
              sessionToken: 'local-token',
              sessionVerified: true,
            }
      );
      jest.mocked(pairingRequiresTotp).mockResolvedValue(true);
      const user = userEvent.setup();
      await renderPair({
        fxaStatusResult: mockUseFxAStatus({
          signedInUser: MOCK_SYNC_SIGNED_IN_USER,
        }),
      });
      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
      );
      expect(pairingRequiresTotp).toHaveBeenCalledWith(
        mockAuthClient,
        'token',
        expect.objectContaining({ verifiedAt: undefined })
      );
    });

    it('checks the Sync user Firefox named at bootstrap when fxa_status had none', async () => {
      jest.mocked(getBasicAccountData).mockImplementation((uid?: string) =>
        uid === 'sync-uid'
          ? null
          : {
              uid: 'local-uid',
              email: 'local@example.com',
              metricsEnabled: true,
              verified: true,
              sessionToken: 'local-token',
              sessionVerified: true,
            }
      );
      jest.mocked(pairingRequiresTotp).mockResolvedValue(true);
      const user = userEvent.setup();
      await renderPair();
      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
      );
      expect(pairingRequiresTotp).toHaveBeenCalledWith(
        mockAuthClient,
        'token',
        expect.objectContaining({ verifiedAt: undefined })
      );
    });

    it('does not call the gate for "needs mobile" or its "Not now"', async () => {
      const user = await goToDownloadScreen();
      await user.click(screen.getByText('Not now'));
      expect(GleanMetrics.cadFireFox.notnowSubmit).toHaveBeenCalled();
      expect(pairingRequiresTotp).not.toHaveBeenCalled();
      expect(firefox.send).not.toHaveBeenCalled();
    });

    it('does not call the gate for "Not now" on the choice screen', async () => {
      const user = userEvent.setup();
      await renderPair();
      await user.click(screen.getByText('Not now'));
      expect(GleanMetrics.cadFireFox.choiceNotnowSubmit).toHaveBeenCalled();
      expect(pairingRequiresTotp).not.toHaveBeenCalled();
      expect(firefox.send).not.toHaveBeenCalled();
    });

    it('resumes pairing once, with no click, on return from /pair/auth/totp', async () => {
      // A stale gate answer must not bounce the user back to the code page.
      jest.mocked(pairingRequiresTotp).mockResolvedValue(true);
      mockLocationState = { totpComplete: true };
      await renderPair();
      await waitFor(() =>
        expect(firefox.send).toHaveBeenCalledWith(
          'fxaccounts:pair_preferences',
          {}
        )
      );
      expect(mockNavigate).toHaveBeenCalledWith('/pair', { replace: true });
      expect(mockNavigate).not.toHaveBeenCalledWith(...TOTP_ROUTE_CALL);
      // A later Continue goes through the gate; the resume does not run again.
      await userEvent.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(...TOTP_ROUTE_CALL)
      );
      expect(firefox.send).toHaveBeenCalledTimes(1);
    });

    it('does not resume pairing without totpComplete', async () => {
      await renderPair();
      expect(pairingRequiresTotp).not.toHaveBeenCalled();
      expect(firefox.send).not.toHaveBeenCalled();
    });
  });

  describe('general', () => {
    it('renders any arising errors on choice screen', async () => {
      await renderPair({ error: MOCK_ERROR });
      expect(await screen.findByText(MOCK_ERROR)).toBeInTheDocument();
    });

    it('emits expected page view metric on render', async () => {
      await renderPair();
      expect(usePageViewEvent).toHaveBeenCalledWith(viewName, REACT_ENTRYPOINT);
    });
  });

  describe('sync bootstrap on mount', () => {
    const requestSignedInUserMock = jest.mocked(firefox.requestSignedInUser);
    const fxaOAuthFlowBeginMock = jest.mocked(firefox.fxaOAuthFlowBegin);

    it('sends a browser with a locked Primary Password to /pair/failure', async () => {
      renderWithRouter(
        <Pair
          fxaStatusResult={mockUseFxAStatus({
            signedInUser: {
              ...MOCK_SYNC_SIGNED_IN_USER,
              hasSyncKey: false,
              primaryPasswordLocked: true,
            },
          })}
        />,
        {},
        mockAppContext()
      );
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/failure', {
          replace: true,
          state: { primaryPasswordLocked: true },
        })
      );
      expect(requestSignedInUserMock).not.toHaveBeenCalled();
      expect(fxaOAuthFlowBeginMock).not.toHaveBeenCalled();
    });

    it('sends a lock reported by the bootstrap reply to /pair/failure', async () => {
      requestSignedInUserMock.mockResolvedValue({
        ...MOCK_SYNC_SIGNED_IN_USER,
        hasSyncKey: false,
        primaryPasswordLocked: true,
      });
      renderWithRouter(<Pair {...defaultProps} />, {}, mockAppContext());
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/failure', {
          replace: true,
          state: { primaryPasswordLocked: true },
        })
      );
      expect(fxaOAuthFlowBeginMock).not.toHaveBeenCalled();
    });

    it('keeps a locked bootstrap reply when a retry would reject', async () => {
      requestSignedInUserMock
        .mockResolvedValueOnce({
          ...MOCK_SYNC_SIGNED_IN_USER,
          hasSyncKey: false,
          primaryPasswordLocked: true,
        })
        .mockRejectedValueOnce(new Error('boom'));
      renderWithRouter(<Pair {...defaultProps} />, {}, mockAppContext());
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/failure', {
          replace: true,
          state: { primaryPasswordLocked: true },
        })
      );
      expect(requestSignedInUserMock).toHaveBeenCalledTimes(1);
      expect(fxaOAuthFlowBeginMock).not.toHaveBeenCalled();
    });

    it.each([false, undefined])(
      'keeps the current flow when primaryPasswordLocked is %s',
      async (primaryPasswordLocked) => {
        await renderPair({
          fxaStatusResult: mockUseFxAStatus({
            signedInUser: {
              ...MOCK_SYNC_SIGNED_IN_USER,
              primaryPasswordLocked,
            },
          }),
        });
        expect(mockNavigate.mock.calls.map(([to]) => to)).not.toContain(
          '/pair/failure'
        );
      }
    );

    it('renders the choice screen when Firefox has a verified Sync user', async () => {
      await renderPair();
      expect(requestSignedInUserMock).toHaveBeenCalledWith(
        'oauth',
        true,
        'sync'
      );
      expect(fxaOAuthFlowBeginMock).not.toHaveBeenCalled();
    });

    it.each([
      ['no SignedInUser', undefined],
      [
        'SignedInUser missing sessionToken',
        {
          uid: 'sync-uid',
          email: 'sync@example.com',
          sessionToken: undefined,
          verified: true,
        },
      ],
      [
        'SignedInUser is unverified',
        {
          uid: 'sync-uid',
          email: 'sync@example.com',
          sessionToken: 'token',
          verified: false,
        },
      ],
      [
        'SignedInUser without the Sync key',
        { ...MOCK_SYNC_SIGNED_IN_USER, hasSyncKey: false },
      ],
    ])(
      'starts an OAuth flow when fxa_status returns %s on every attempt',
      async (_, response) => {
        requestSignedInUserMock.mockResolvedValue(response);
        renderWithRouter(<Pair {...defaultProps} />, {}, mockAppContext());
        await waitFor(() =>
          expect(fxaOAuthFlowBeginMock).toHaveBeenCalledWith([
            'profile',
            'https://identity.mozilla.com/apps/oldsync',
          ])
        );
      }
    );

    it('starts an OAuth flow when the browser session is no longer valid on the server', async () => {
      const session = mockSession();
      jest.mocked(session.isValid).mockResolvedValue(false);
      renderWithRouter(
        <Pair {...defaultProps} />,
        {},
        mockAppContext({ session })
      );
      await waitFor(() => expect(fxaOAuthFlowBeginMock).toHaveBeenCalled());
      expect(session.isValid).toHaveBeenCalledWith(
        MOCK_SYNC_SIGNED_IN_USER.sessionToken
      );
    });

    // Arriving from sign-in with Firefox still reporting no key: another
    // sign-in cannot help, so the choice screen shows and no OAuth flow starts.
    it('does not start another sign-in when Firefox still reports no key right after one', async () => {
      mockLocationState = { origin: 'signin' };
      requestSignedInUserMock.mockResolvedValue({
        ...MOCK_SYNC_SIGNED_IN_USER,
        hasSyncKey: false,
      });
      await renderPair();
      expect(fxaOAuthFlowBeginMock).not.toHaveBeenCalled();
    });

    it('retries fxa_status once when the first reply is empty, then reveals on success', async () => {
      requestSignedInUserMock
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce({
          uid: 'sync-uid',
          email: 'sync@example.com',
          sessionToken: 'token',
          verified: true,
        });
      await renderPair();
      expect(requestSignedInUserMock).toHaveBeenCalledTimes(2);
      expect(fxaOAuthFlowBeginMock).not.toHaveBeenCalled();
    });

    it('caps fxa_status at two asks before falling through to OAuth', async () => {
      requestSignedInUserMock.mockResolvedValue(undefined);
      renderWithRouter(<Pair {...defaultProps} />, {}, mockAppContext());
      await waitFor(() => expect(fxaOAuthFlowBeginMock).toHaveBeenCalled());
      expect(requestSignedInUserMock).toHaveBeenCalledTimes(2);
    });

    it('hard-navigates a browser signed in without the Sync key to set_password', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        requestSignedInUserMock.mockResolvedValue({
          ...MOCK_SYNC_SIGNED_IN_USER,
          hasSyncKey: false,
        });
        fxaOAuthFlowBeginMock.mockResolvedValueOnce(MOCK_OAUTH_PARAMS);
        renderWithRouter(<Pair {...defaultProps} />, {}, mockAppContext());
        await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
        const [target] = hardNavigateSpy.mock.calls[0];
        expect(new URL(target, 'http://localhost').pathname).toBe(
          '/post_verify/set_password'
        );
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it('hard-navigates a signed-out browser to / with the OAuth params Firefox returned', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        requestSignedInUserMock.mockResolvedValue(undefined);
        fxaOAuthFlowBeginMock.mockResolvedValueOnce({
          action: 'signin',
          response_type: 'code',
          access_type: 'offline',
          scope: 'profile https://identity.mozilla.com/apps/oldsync',
          client_id: 'cid-abc',
          state: 'state-xyz',
          code_challenge: 'cc',
          code_challenge_method: 'S256',
        });
        renderWithRouter(<Pair {...defaultProps} />, {}, mockAppContext());
        await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
        const [target] = hardNavigateSpy.mock.calls[0];
        const url = new URL(target, 'http://localhost');
        expect(url.pathname).toBe('/');
        expect(Object.fromEntries(url.searchParams)).toEqual({
          context: 'oauth_webchannel_v1',
          service: 'sync',
          client_id: 'cid-abc',
          state: 'state-xyz',
          scope: 'profile https://identity.mozilla.com/apps/oldsync',
          access_type: 'offline',
          response_type: 'code',
          action: 'signin',
          code_challenge: 'cc',
          code_challenge_method: 'S256',
          entrypoint: 'user',
        });
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it.each([
      {
        source: 'the URL',
        search: '?entrypoint=fxa_app_menu',
        integration: undefined,
        expected: 'fxa_app_menu',
      },
      {
        source: 'the integration',
        search: '',
        integration: webIntegration,
        expected: 'fxa_app_menu',
      },
      {
        source: 'a capital-P URL param',
        search: '?entryPoint=fx-view',
        integration: noEntrypointIntegration,
        expected: 'fx-view',
      },
    ])(
      'keeps the entrypoint $source carries',
      async ({ search, integration, expected }) => {
        const hardNavigateSpy = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementation(() => {});
        try {
          mockLocationSearch = search;
          requestSignedInUserMock.mockResolvedValue(undefined);
          fxaOAuthFlowBeginMock.mockResolvedValueOnce({
            action: 'signin',
            response_type: 'code',
            access_type: 'offline',
            scope: 'profile https://identity.mozilla.com/apps/oldsync',
            client_id: 'cid-abc',
            state: 'state-xyz',
          });
          renderWithRouter(
            <Pair {...defaultProps} integration={integration} />
          );
          await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
          const url = new URL(
            hardNavigateSpy.mock.calls[0][0],
            'http://localhost'
          );
          expect(url.searchParams.get('entrypoint')).toBe(expected);
        } finally {
          hardNavigateSpy.mockRestore();
        }
      }
    );

    it('starts the OAuth flow once when the parent re-renders', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        requestSignedInUserMock.mockResolvedValue(undefined);
        fxaOAuthFlowBeginMock.mockResolvedValue(MOCK_OAUTH_PARAMS);

        // App hands Pair a fresh fxaStatusResult object on every render, so the
        // parent here does the same. The app context keeps `config` stable, so
        // the object identity is the only thing that changes.
        let rerenderParent = () => {};
        const PairParent = () => {
          const [, setTick] = React.useState(0);
          React.useEffect(() => {
            rerenderParent = () => setTick((tick) => tick + 1);
          }, []);
          return <Pair fxaStatusResult={mockUseFxAStatus()} />;
        };

        renderWithRouter(<PairParent />, {}, mockAppContext());
        await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
        await act(async () => {
          rerenderParent();
        });

        expect(fxaOAuthFlowBeginMock).toHaveBeenCalledTimes(1);
        expect(hardNavigateSpy).toHaveBeenCalledTimes(1);
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it('starts the OAuth flow once when fxa_status answers late', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        requestSignedInUserMock.mockResolvedValue(undefined);
        fxaOAuthFlowBeginMock.mockResolvedValue(MOCK_OAUTH_PARAMS);

        // A reply that lands after the pairing timeout takes fxaStatusState
        // from 'unanswered' to 'answered' once the bootstrap has navigated.
        let answerLate = () => {};
        const PairAwaitingReply = () => {
          const [fxaStatusState, setFxaStatusState] =
            React.useState<FxAStatusState>('unanswered');
          React.useEffect(() => {
            answerLate = () => setFxaStatusState('answered');
          }, []);
          return (
            <Pair fxaStatusResult={mockUseFxAStatus({ fxaStatusState })} />
          );
        };

        renderWithRouter(<PairAwaitingReply />);
        await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
        await act(async () => {
          answerLate();
        });

        expect(fxaOAuthFlowBeginMock).toHaveBeenCalledTimes(1);
        expect(hardNavigateSpy).toHaveBeenCalledTimes(1);
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it('reveals the choice screen when WebChannel never replies', async () => {
      // The bootstrap asks twice (initial + one retry), so both replies must be
      // empty to reach the OAuth branch this test is about.
      requestSignedInUserMock.mockResolvedValue(undefined);
      fxaOAuthFlowBeginMock.mockResolvedValue(null);
      await renderPair();
      expect(
        screen.getByLabelText(/I already have Firefox for mobile/)
      ).toBeInTheDocument();
    });

    it('reveals the choice screen when fxa_status throws and OAuth never replies', async () => {
      requestSignedInUserMock.mockRejectedValue(new Error('boom'));
      fxaOAuthFlowBeginMock.mockResolvedValue(null);
      await renderPair();
      expect(
        screen.getByLabelText(/I already have Firefox for mobile/)
      ).toBeInTheDocument();
    });

    // A Firefox that never answered fxa_status has no WebChannel to this page,
    // so the choice screen's pair_preferences could not reach it either.
    it('sends a Firefox that never answered fxa_status to sign in', async () => {
      requestSignedInUserMock.mockResolvedValue(undefined);
      fxaOAuthFlowBeginMock.mockResolvedValue(null);
      renderWithRouter(
        <Pair
          fxaStatusResult={mockUseFxAStatus({ fxaStatusState: 'unanswered' })}
        />
      );

      await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
      expect(
        screen.queryByLabelText(/I already have Firefox for mobile/)
      ).not.toBeInTheDocument();
    });

    it('reveals the choice screen when fxa_status is answered late, after the OAuth request failed', async () => {
      requestSignedInUserMock.mockResolvedValue(undefined);
      let answerLate: () => void = () => {};
      fxaOAuthFlowBeginMock.mockImplementation(async () => {
        // Flushed through act so the answer is rendered before the bootstrap
        // reads it, as a real reply is long before the OAuth timeout.
        await act(async () => answerLate());
        return null;
      });
      const PairAnsweredLate = () => {
        const [fxaStatusState, setFxaStatusState] =
          React.useState<FxAStatusState>('unanswered');
        React.useEffect(() => {
          answerLate = () => setFxaStatusState('answered');
        }, []);
        return <Pair fxaStatusResult={mockUseFxAStatus({ fxaStatusState })} />;
      };
      renderWithRouter(<PairAnsweredLate />);

      expect(
        await screen.findByLabelText(/I already have Firefox for mobile/)
      ).toBeInTheDocument();
      expect(mockNavigate).not.toHaveBeenCalledWith('/');
    });
  });

  describe('success banner from location state', () => {
    it('renders the signed-in banner for origin=signin', async () => {
      mockLocationState = { origin: 'signin' };
      await renderPair();
      expect(
        await screen.findByText('Signed in successfully!')
      ).toBeInTheDocument();
    });

    it('renders the signup banner for origin=signup', async () => {
      mockLocationState = { origin: 'signup' };
      await renderPair();
      expect(
        await screen.findByText('Account created. You’re now syncing.')
      ).toBeInTheDocument();
    });

    it('renders the password-created banner for origin=post-verify-set-password', async () => {
      mockLocationState = { origin: 'post-verify-set-password' };
      await renderPair();
      expect(
        await screen.findByText('Password created. You’re now syncing.')
      ).toBeInTheDocument();
    });

    it('does not render a banner when origin is absent', async () => {
      mockLocationState = null;
      await renderPair();
      expect(
        screen.queryByText('Signed in successfully!')
      ).not.toBeInTheDocument();
    });

    it('does not render the banner on the download screen', async () => {
      mockLocationState = { origin: 'signin' };
      await renderPair();
      fireEvent.click(screen.getByLabelText(/I don’t have Firefox for mobile/));
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
      expect(
        screen.queryByText('Signed in successfully!')
      ).not.toBeInTheDocument();
    });
  });

  describe('Send Tab variant', () => {
    const sendTabIntegration = {
      data: { entrypoint: 'send-tab-toolbar-icon' },
    } as unknown as Integration;

    it('renders the send-tab heading without the grey "Connect another device" text', async () => {
      await renderPair({ integration: sendTabIntegration });
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /Download or open Firefox on the device where you want to send tabs/,
        })
      ).toBeInTheDocument();
      expect(
        screen.queryByText('Connect another device')
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText('Sync your Firefox experience')
      ).not.toBeInTheDocument();
    });

    it('omits the "View your saved passwords…" description', async () => {
      await renderPair({ integration: sendTabIntegration });
      expect(
        screen.queryByText(/View your saved passwords/)
      ).not.toBeInTheDocument();
    });
  });

  // FXA-14132: Firefox opens the pairing-authority approval page as a fresh
  // navigation carrying none of this page's attribution params, so they are
  // stashed here at the moment control passes to the browser.
  describe('pairing attribution hand-off', () => {
    const attributionIntegration = {
      data: {
        entrypoint: 'send-tab-toolbar-icon',
        utmSource: 'firefox-browser',
      },
    } as unknown as React.ComponentProps<typeof Pair>['integration'];

    it('stashes the integration attribution when Continue is clicked with "has mobile"', async () => {
      const user = userEvent.setup();
      await renderPair({ integration: attributionIntegration });

      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      expect(readPairingAttribution()).toEqual({
        entrypoint: 'send-tab-toolbar-icon',
        utm_source: 'firefox-browser',
      });
    });

    it('stashes the integration attribution when "Continue to sync" is clicked', async () => {
      const user = userEvent.setup();
      await renderPair({ integration: attributionIntegration });

      await user.click(
        screen.getByLabelText(/I don’t have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));
      await user.click(
        screen.getByRole('button', { name: 'Continue to sync' })
      );

      expect(readPairingAttribution()).toEqual({
        entrypoint: 'send-tab-toolbar-icon',
        utm_source: 'firefox-browser',
      });
    });

    it('falls back to the URL when no integration is supplied', async () => {
      const user = userEvent.setup();
      mockLocationSearch = '?entrypoint=fxa_app_menu';
      await renderPair();

      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      expect(readPairingAttribution()).toEqual({
        entrypoint: 'fxa_app_menu',
      });
    });

    it('stashes the user entrypoint for a direct visit with no query', async () => {
      const user = userEvent.setup();
      await renderPair();

      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      expect(readPairingAttribution()).toEqual({ entrypoint: 'user' });
    });

    // The firefox.com/pair redirect sends only `service` and `client_id`.
    it('stashes the fxa_pairflow entrypoint for a visit with a query but no entrypoint', async () => {
      const user = userEvent.setup();
      mockLocationSearch = '?service=sync';
      await renderPair();

      await user.click(
        screen.getByLabelText(/I already have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      expect(readPairingAttribution()).toEqual({ entrypoint: 'fxa_pairflow' });
    });

    it('stashes nothing when the user only advances to the download screen', async () => {
      const user = userEvent.setup();
      await renderPair({ integration: attributionIntegration });

      await user.click(
        screen.getByLabelText(/I don’t have Firefox for mobile/)
      );
      await user.click(screen.getByRole('button', { name: 'Continue' }));

      expect(readPairingAttribution()).toEqual({});
    });

    it('carries the attribution into the sync OAuth handoff URL', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        jest.mocked(firefox.requestSignedInUser).mockResolvedValue(undefined);
        jest.mocked(firefox.fxaOAuthFlowBegin).mockResolvedValueOnce({
          action: 'signin',
          response_type: 'code',
          access_type: 'offline',
          scope: 'profile https://identity.mozilla.com/apps/oldsync',
          client_id: 'cid-abc',
          state: 'state-xyz',
          code_challenge: 'cc',
          code_challenge_method: 'S256',
        });
        renderWithRouter(
          <Pair {...defaultProps} integration={attributionIntegration} />
        );

        await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
        const url = new URL(
          hardNavigateSpy.mock.calls[0][0],
          'http://localhost'
        );
        expect(url.searchParams.get('entrypoint')).toBe(
          'send-tab-toolbar-icon'
        );
        expect(url.searchParams.get('utm_source')).toBe('firefox-browser');
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });
  });

  describe('CMS theming', () => {
    it('renders the choice screen Continue button with CMS button color', async () => {
      await renderPair({ cmsInfo: MOCK_CMS_INFO });
      const continueBtn = screen.getByRole('button', { name: 'Continue' });
      expect(continueBtn).toHaveClass('cta-primary-cms');
      // CmsButtonWithFallback sets --cta-bg as an inline CSS variable.
      expect(continueBtn.style.getPropertyValue('--cta-bg')).toBe(
        MOCK_CMS_INFO.shared.buttonColor
      );
    });

    it('renders the download screen Continue to sync button with CMS button color', async () => {
      await renderPair({ cmsInfo: MOCK_CMS_INFO });
      // Navigate from choice → download by selecting "needs mobile" + Continue
      fireEvent.click(screen.getByLabelText(/I don’t have Firefox for mobile/));
      fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
      const continueToSyncBtn = screen.getByRole('button', {
        name: 'Continue to sync',
      });
      expect(continueToSyncBtn).toHaveClass('cta-primary-cms');
      expect(continueToSyncBtn.style.getPropertyValue('--cta-bg')).toBe(
        MOCK_CMS_INFO.shared.buttonColor
      );
    });

    it('renders the CMS header logo from cmsInfo.shared.headerLogoUrl', async () => {
      await renderPair({ cmsInfo: MOCK_CMS_INFO });
      const logo = screen.getByAltText(MOCK_CMS_INFO.shared.headerLogoAltText);
      expect(logo).toHaveAttribute('src', MOCK_CMS_INFO.shared.headerLogoUrl);
    });

    it('falls back to the default Continue button when no cmsInfo is provided', async () => {
      await renderPair();
      const continueBtn = screen.getByRole('button', { name: 'Continue' });
      expect(continueBtn).toHaveClass('cta-primary');
      expect(continueBtn).not.toHaveClass('cta-primary-cms');
      expect(continueBtn.style.getPropertyValue('--cta-bg')).toBe('');
    });
  });

  // A supplicant that scanned the authority's QR lands on /pair with the
  // channel in the hash, and belongs in the v2 supplicant flow rather than on
  // this desktop-only choice screen.
  describe('pairing v2 supplicant hand-off', () => {
    const V2_HASH = '#channel_id=chan-1&channel_key=key-1&v=2';
    const v2Props = {
      fxaStatusResult: mockUseFxAStatus({
        pairingEnabled: true,
        pairingVersion: 2,
      }),
    };
    // What Firefox answers for a signed-in account: fxa_status carries the user.
    const withSignedInUser = (result: ReturnType<typeof mockUseFxAStatus>) => ({
      ...result,
      fxaStatus: {
        ...result.fxaStatus,
        signedInUser: MOCK_SYNC_SIGNED_IN_USER,
      },
    });
    // v2 routing is gated on the deployment config as well as the browser, so
    // the suite has to opt in on both sides.
    const v2AppContext = () => {
      const config = getDefault();
      config.pairing.version = 2;
      return mockAppContext({ config } as Parameters<typeof mockAppContext>[0]);
    };

    it('hands the channel to the supplicant flow, dropping the hash', async () => {
      setPairingHash(V2_HASH);
      renderWithRouter(<Pair {...v2Props} />, {}, v2AppContext());

      await waitFor(() =>
        // No hash on the destination: the channel key is the pairing PSK, and
        // it travels in router state instead.
        expect(mockNavigate).toHaveBeenCalledWith(
          '/pair/supplicant/connect_this_device',
          { state: { channelId: 'chan-1', channelKey: 'key-1', version: '2' } }
        )
      );
    });

    // Pairing signs a device in to Sync. A browser that already holds a
    // verified account has nothing to pair, so it is told to sign out first
    // rather than shown a Connect card.
    describe('when the supplicant browser is already signed in', () => {
      it('sends it to the dead-end screen instead of opening the channel', async () => {
        setPairingHash(V2_HASH);
        renderWithRouter(
          <Pair fxaStatusResult={withSignedInUser(v2Props.fxaStatusResult)} />,
          {},
          v2AppContext()
        );

        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(
            '/pair/supplicant/timeout_and_cancel',
            { replace: true, state: { reason: 'signed_in' } }
          )
        );
        expect(mockNavigate.mock.calls.map(([to]) => to)).not.toContain(
          '/pair/supplicant/connect_this_device'
        );
      });

      // An unverified or token-less user is an abandoned sign-in, not an
      // account the browser is using, so pairing can still proceed.
      it.each([
        {
          label: 'is unverified',
          user: { ...MOCK_SYNC_SIGNED_IN_USER, verified: false },
        },
        {
          label: 'has no session token',
          user: { ...MOCK_SYNC_SIGNED_IN_USER, sessionToken: undefined },
        },
      ])('still hands off when the reported user $label', async ({ user }) => {
        setPairingHash(V2_HASH);
        renderWithRouter(
          <Pair
            fxaStatusResult={{
              ...v2Props.fxaStatusResult,
              fxaStatus: {
                ...v2Props.fxaStatusResult.fxaStatus!,
                signedInUser: user,
              },
            }}
          />,
          {},
          v2AppContext()
        );

        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(
            '/pair/supplicant/connect_this_device',
            {
              state: { channelId: 'chan-1', channelKey: 'key-1', version: '2' },
            }
          )
        );
      });
    });

    // Firefox for Android reloads the supplicant's original URL after the OAuth
    // login, by which point the channel server has consumed the channel.
    describe('on a reload after the pairing completed', () => {
      beforeEach(() => {
        setPairingHash(V2_HASH);
        sessionStorage.setItem('fxa.pair.complete.chan-1', '1');
      });

      afterEach(() => {
        sessionStorage.removeItem('fxa.pair.complete.chan-1');
      });

      it('goes to the success screen instead of reopening the channel', async () => {
        renderWithRouter(<Pair {...v2Props} />, {}, v2AppContext());

        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(
            '/pair/supplicant/sync_success',
            { replace: true }
          )
        );
        expect(mockNavigate.mock.calls.map(([to]) => to)).not.toContain(
          '/pair/supplicant/connect_this_device'
        );
      });

      // The marker alone proves the flow finished here, so a browser that never
      // answers fxa_status is not handed off to the Firefox app again.
      it('does not wait for fxa_status', async () => {
        renderWithRouter(
          <Pair
            {...v2Props}
            fxaStatusResult={mockUseFxAStatus({ fxaStatusState: 'unanswered' })}
          />,
          {},
          v2AppContext()
        );

        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(
            '/pair/supplicant/sync_success',
            { replace: true }
          )
        );
        expect(mockNavigate.mock.calls.map(([to]) => to)).not.toContain(
          '/pair/supplicant/download_firefox'
        );
      });
    });

    it('does not send the browser to /pair/unsupported while handing off', async () => {
      setPairingHash(V2_HASH);
      renderWithRouter(<Pair {...v2Props} />, {}, v2AppContext());

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/unsupported',
        expect.anything()
      );
      expect(mockNavigate).not.toHaveBeenCalledWith('/pair/unsupported');
    });

    // Only desktop can be the authority, and it reaches /pair without a
    // channel because it is the side that mints one.
    it('reloads into the QR scanner when the hash carries no pairing channel', async () => {
      // A hard navigate rather than a router hop: `useIntegration` is not keyed
      // on location, so the authority integration only exists after a reload.
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      renderWithRouter(<Pair {...v2Props} />, {}, v2AppContext());

      await waitFor(() =>
        expect(hardNavigateSpy).toHaveBeenCalledWith(
          '/pair/authority/scan_qr',
          {},
          true
        )
      );
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/connect_this_device',
        expect.anything()
      );
      expect(GleanMetrics.cadFireFox.scanQrRedirect).toHaveBeenCalledWith({
        event: { reason: undefined },
      });
      hardNavigateSpy.mockRestore();
    });

    it('records the pair reason before it reloads into the QR scanner', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      mockLocationSearch = '?pairReason=otp_login';
      renderWithRouter(<Pair {...v2Props} />, {}, v2AppContext());

      await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
      expect(GleanMetrics.cadFireFox.scanQrRedirect).toHaveBeenCalledWith({
        event: { reason: 'otp_login' },
      });
      expect(GleanMetrics.cadFireFox.choiceView).not.toHaveBeenCalled();
      hardNavigateSpy.mockRestore();
    });

    it('reloads into the QR scanner without a second ask when fxa_status carries the user', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        renderWithRouter(
          <Pair fxaStatusResult={withSignedInUser(v2Props.fxaStatusResult)} />,
          {},
          v2AppContext()
        );

        await waitFor(() =>
          expect(hardNavigateSpy).toHaveBeenCalledWith(
            '/pair/authority/scan_qr',
            {},
            true
          )
        );
        expect(firefox.requestSignedInUser).not.toHaveBeenCalled();
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    // The fast path jumps to the scanner on the fxa_status user alone; without
    // the key it must fall through to the bootstrap, which asks Firefox itself.
    it('skips the scanner fast path when the fxa_status user lacks the Sync key', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        const result = withSignedInUser(v2Props.fxaStatusResult);
        result.fxaStatus.signedInUser = {
          ...MOCK_SYNC_SIGNED_IN_USER,
          hasSyncKey: false,
        };
        renderWithRouter(<Pair fxaStatusResult={result} />, {}, v2AppContext());

        // The bootstrap's own ask (default mock: a user with the key) is what
        // reaches the scanner, not the fxa_status user.
        await waitFor(() =>
          expect(hardNavigateSpy).toHaveBeenCalledWith(
            '/pair/authority/scan_qr',
            {},
            true
          )
        );
        expect(firefox.requestSignedInUser).toHaveBeenCalled();
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it('sends a signed-out desktop to sign-in instead of the QR scanner', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        jest.mocked(firefox.requestSignedInUser).mockResolvedValue(undefined);
        jest
          .mocked(firefox.fxaOAuthFlowBegin)
          .mockResolvedValue(MOCK_OAUTH_PARAMS);
        renderWithRouter(<Pair {...v2Props} />, {}, v2AppContext());

        await waitFor(() =>
          expect(hardNavigateSpy).toHaveBeenCalledWith(
            expect.stringMatching(/^\/\?.*client_id=cid-abc/)
          )
        );
        expect(hardNavigateSpy).not.toHaveBeenCalledWith(
          '/pair/authority/scan_qr',
          {},
          true
        );
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it('stands the bootstrap down when a late v2 answer reaches the scanner', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        // Hold the WebChannel reply open so the late answer lands while the
        // bootstrap is still in flight.
        let releaseSignedInUser = () => {};
        jest.mocked(firefox.requestSignedInUser).mockReturnValue(
          new Promise((resolve) => {
            releaseSignedInUser = () => resolve(undefined);
          })
        );
        jest
          .mocked(firefox.fxaOAuthFlowBegin)
          .mockResolvedValue(MOCK_OAUTH_PARAMS);

        let answerV2 = () => {};
        const PairAwaitingV2 = () => {
          const [answered, setAnswered] = React.useState(false);
          React.useEffect(() => {
            answerV2 = () => setAnswered(true);
          }, []);
          return (
            <Pair
              fxaStatusResult={
                answered
                  ? withSignedInUser(mockUseFxAStatus({ pairingVersion: 2 }))
                  : mockUseFxAStatus({
                      pairingVersion: 1,
                      fxaStatusState: 'unanswered',
                    })
              }
            />
          );
        };

        renderWithRouter(<PairAwaitingV2 />, {}, v2AppContext());
        await waitFor(() =>
          expect(firefox.requestSignedInUser).toHaveBeenCalled()
        );
        await act(async () => {
          answerV2();
        });
        await act(async () => {
          releaseSignedInUser();
        });

        expect(hardNavigateSpy).toHaveBeenCalledTimes(1);
        expect(hardNavigateSpy).toHaveBeenCalledWith(
          '/pair/authority/scan_qr',
          {},
          true
        );
        expect(firefox.fxaOAuthFlowBegin).not.toHaveBeenCalled();
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    it('reloads into the QR scanner when the bootstrap settles signed in after a late v2 answer', async () => {
      const hardNavigateSpy = jest
        .spyOn(ReactUtils, 'hardNavigate')
        .mockImplementation(() => {});
      try {
        let releaseSignedInUser = () => {};
        jest.mocked(firefox.requestSignedInUser).mockReturnValue(
          new Promise((resolve) => {
            releaseSignedInUser = () => resolve(MOCK_SYNC_SIGNED_IN_USER);
          })
        );

        let answerV2 = () => {};
        const PairAwaitingV2 = () => {
          const [answered, setAnswered] = React.useState(false);
          React.useEffect(() => {
            answerV2 = () => setAnswered(true);
          }, []);
          return (
            <Pair
              fxaStatusResult={mockUseFxAStatus(
                answered
                  ? { pairingVersion: 2 }
                  : { pairingVersion: 1, fxaStatusState: 'unanswered' }
              )}
            />
          );
        };

        renderWithRouter(<PairAwaitingV2 />, {}, v2AppContext());
        await waitFor(() =>
          expect(firefox.requestSignedInUser).toHaveBeenCalled()
        );
        await act(async () => {
          answerV2();
        });
        await act(async () => {
          releaseSignedInUser();
        });

        expect(hardNavigateSpy).toHaveBeenCalledWith(
          '/pair/authority/scan_qr',
          {},
          true
        );
        expect(firefox.fxaOAuthFlowBegin).not.toHaveBeenCalled();
      } finally {
        hardNavigateSpy.mockRestore();
      }
    });

    // A scanned QR outranks the desktop user agent this suite stubs: whatever
    // arrives with one is a supplicant, never the start of an authority flow.
    it('sends a desktop user agent that scanned a QR but reports v1 to the connect hint', async () => {
      const status = { pairingEnabled: true, pairingVersion: 1 };
      setPairingHash(V2_HASH);
      renderWithRouter(
        <Pair fxaStatusResult={mockUseFxAStatus(status)} />,
        {},
        v2AppContext()
      );

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          '/pair/supplicant/connect_hint'
        )
      );
      expect(firefox.requestSignedInUser).not.toHaveBeenCalled();
    });

    // Firefox for Android with "Desktop site" on: a desktop user agent, v2,
    // and no pairing capability. The suite's UA is Firefox 124.
    it('holds a desktop user agent that scanned a QR to the Android minimum', async () => {
      const config = getDefault();
      config.pairing.version = 2;
      config.pairing.v2MinVersion = { desktop: 125, android: 124 };
      setPairingHash(V2_HASH);
      renderWithRouter(
        <Pair
          fxaStatusResult={mockUseFxAStatus({
            pairingEnabled: 'absent',
            pairingVersion: 2,
          })}
        />,
        {},
        mockAppContext({ config } as Parameters<typeof mockAppContext>[0])
      );

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          '/pair/supplicant/connect_this_device',
          { state: { channelId: 'chan-1', channelKey: 'key-1', version: '2' } }
        )
      );
    });

    // With a desktop minimum configured, the browser has to report v2 in
    // fxa_status and its own version has to meet the minimum. The suite's UA is
    // Firefox 124.
    describe('with a v2 minimum version for desktop', () => {
      const minVersionAppContext = (desktop: number) => {
        const config = getDefault();
        config.pairing.version = 2;
        config.pairing.v2MinVersion = { desktop };
        return mockAppContext({ config } as Parameters<
          typeof mockAppContext
        >[0]);
      };

      it('reloads into the QR scanner when the browser meets the minimum and reports v2', async () => {
        const hardNavigateSpy = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementation(() => {});
        renderWithRouter(
          <Pair fxaStatusResult={withSignedInUser(v2Props.fxaStatusResult)} />,
          {},
          minVersionAppContext(124)
        );

        await waitFor(() =>
          expect(hardNavigateSpy).toHaveBeenCalledWith(
            '/pair/authority/scan_qr',
            {},
            true
          )
        );
        hardNavigateSpy.mockRestore();
      });

      it('stays on the v1 choice screen when the browser meets the minimum but reports v1', async () => {
        const hardNavigateSpy = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementation(() => {});
        renderWithRouter(
          <Pair fxaStatusResult={mockUseFxAStatus({ pairingVersion: 1 })} />,
          {},
          minVersionAppContext(124)
        );

        await screen.findByLabelText(
          /I already have Firefox for mobile/,
          undefined,
          { timeout: 4000 }
        );
        expect(hardNavigateSpy).not.toHaveBeenCalledWith(
          '/pair/authority/scan_qr',
          {},
          true
        );
        hardNavigateSpy.mockRestore();
      });

      it('stays on the v1 choice screen when the browser is below the minimum but reports v2', async () => {
        const hardNavigateSpy = jest
          .spyOn(ReactUtils, 'hardNavigate')
          .mockImplementation(() => {});
        renderWithRouter(<Pair {...v2Props} />, {}, minVersionAppContext(125));

        await screen.findByLabelText(
          /I already have Firefox for mobile/,
          undefined,
          { timeout: 4000 }
        );
        expect(hardNavigateSpy).not.toHaveBeenCalledWith(
          '/pair/authority/scan_qr',
          {},
          true
        );
        hardNavigateSpy.mockRestore();
      });

      // Firefox for Android with "Desktop site" on sends a desktop user agent,
      // but answers fxa_status as a phone: version 2 and no pairing key.
      describe('when a desktop user agent answers fxa_status as a phone', () => {
        const phoneAnswer = withSignedInUser(
          mockUseFxAStatus({ pairingEnabled: 'absent', pairingVersion: 2 })
        );
        let hardNavigateSpy: jest.SpyInstance;

        beforeEach(() => {
          hardNavigateSpy = jest
            .spyOn(ReactUtils, 'hardNavigate')
            .mockImplementation(() => {});
        });
        afterEach(() => {
          hardNavigateSpy.mockRestore();
        });

        it.each([
          { floor: 'at the desktop minimum', desktop: 124 },
          { floor: 'below the desktop minimum', desktop: 125 },
        ])(
          'sends it to ready_to_scan without starting an authority flow $floor',
          async ({ desktop }) => {
            renderWithRouter(
              <Pair fxaStatusResult={phoneAnswer} />,
              {},
              minVersionAppContext(desktop)
            );

            await waitFor(() =>
              expect(mockNavigate).toHaveBeenCalledWith(
                '/pair/supplicant/ready_to_scan',
                { replace: true }
              )
            );
            expect(hardNavigateSpy).not.toHaveBeenCalled();
            expect(firefox.requestSignedInUser).not.toHaveBeenCalled();
          }
        );
      });

      // Neither is a phone's answer: a v1 answer is an older desktop, and the
      // defaults that stand in for a silent Firefox report version 1 too.
      it.each([
        {
          browser: 'a desktop that reports pairing v1 without the capability',
          status: mockUseFxAStatus({
            pairingEnabled: false,
            pairingVersion: 1,
          }),
        },
        {
          browser: 'a browser that never answered fxa_status',
          status: mockUseFxAStatus({
            pairingEnabled: false,
            fxaStatusState: 'unanswered',
          }),
        },
      ])('keeps $browser on the v1 choice screen', async ({ status }) => {
        renderWithRouter(
          <Pair fxaStatusResult={status} />,
          {},
          minVersionAppContext(124)
        );

        expect(
          await screen.findByLabelText(/I already have Firefox for mobile/)
        ).toBeInTheDocument();
        expect(mockNavigate).not.toHaveBeenCalledWith(
          '/pair/supplicant/ready_to_scan',
          { replace: true }
        );
      });
    });
  });
});

describe('parseV2PairingHash', () => {
  it('reads the channel out of an authority QR hash', () => {
    expect(
      parsePairingHash('#channel_id=chan-1&channel_key=key-1&v=2')
    ).toEqual({ channelId: 'chan-1', channelKey: 'key-1', version: '2' });
  });

  it('accepts a hash without the leading #', () => {
    expect(parsePairingHash('channel_id=chan-1&channel_key=key-1&v=2')).toEqual(
      { channelId: 'chan-1', channelKey: 'key-1', version: '2' }
    );
  });

  it.each([
    ['an empty hash', ''],
    ['an absent hash', undefined],
    ['no version', '#channel_id=chan-1&channel_key=key-1'],
    ['version 1', '#channel_id=chan-1&channel_key=key-1&v=1'],
    // Half a channel cannot be opened, so it is no hand-off rather than a
    // broken one.
    ['no channel_key', '#channel_id=chan-1&v=2'],
    ['no channel_id', '#channel_key=key-1&v=2'],
    ['an empty channel_key', '#channel_id=chan-1&channel_key=&v=2'],
  ])('returns undefined for %s', (_label, hash) => {
    expect(parsePairingHash(hash)).toBeUndefined();
  });

  // A phone that scans the pairing QR with its system camera opens this page in
  // its default browser, which is often not Firefox. Those browsers never answer
  // fxa_status, so the page hands the pairing URL to the Firefox app instead of
  // dead-ending on /pair/unsupported.
  describe('hand-off when the browser never answers fxa_status', () => {
    const V2_HASH = '#channel_id=chan-1&channel_key=key-1&v=2';
    const IOS_SAFARI =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 ' +
      '(KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
    const ANDROID_CHROME =
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/124.0.0.0 Mobile Safari/537.36';
    const DESKTOP_CHROME =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
      '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
    const FIREFOX_ANDROID =
      'Mozilla/5.0 (Android 14; Mobile; rv:124.0) Gecko/124.0 Firefox/124.0';

    const setUserAgent = (value: string) =>
      Object.defineProperty(navigator, 'userAgent', {
        value,
        configurable: true,
      });

    const unansweredProps = {
      fxaStatusResult: mockUseFxAStatus({ fxaStatusState: 'unanswered' }),
    };

    // The iOS hand-off follows the iOS v2 rollout: any configured minimum
    // turns it on.
    const v2AppContext = ({ iosRolledOut = false } = {}) => {
      const config = getDefault();
      config.pairing.version = 2;
      config.pairing.v2MinVersion = iosRolledOut ? { ios: 0 } : {};
      return mockAppContext({ config } as Parameters<typeof mockAppContext>[0]);
    };

    beforeEach(() => {
      // This describe sits outside the `Pair` block that owns the shared
      // reset, so navigation calls would otherwise accumulate across cases.
      jest.clearAllMocks();
      setPairingHash(V2_HASH);
    });

    // This describe sits outside the one that clears between tests, so a
    // navigation recorded here would otherwise be seen by the next test.
    afterEach(() => {
      setPairingHash('');
      jest.clearAllMocks();
    });

    // iOS only reaches the download screen once the deployment has rolled v2
    // out to Firefox iOS; the case where it has not is covered below.
    it.each([
      ['iOS Safari', IOS_SAFARI, true],
      ['Android Chrome', ANDROID_CHROME, false],
    ])(
      'routes to the download screen on %s',
      async (_label, ua, iosRolledOut) => {
        setUserAgent(ua);
        renderWithRouter(
          <Pair {...unansweredProps} />,
          {},
          v2AppContext({ iosRolledOut })
        );

        await waitFor(() =>
          expect(mockNavigate).toHaveBeenCalledWith(
            '/pair/supplicant/download_firefox',
            {
              state: { channelId: 'chan-1', channelKey: 'key-1', version: '2' },
            }
          )
        );
        // The browser is not Firefox, so no Firefox version can be read.
        expect(
          GleanMetrics.cadFireFox.downloadFirefoxRedirect
        ).toHaveBeenCalledWith({
          event: {
            reason: 'not_firefox',
            firefox_version: 'unknown',
          },
        });
      }
    );

    // Before the rollout Firefox iOS cannot finish a pairing that started in
    // another browser, but the download screen can still open Firefox on the
    // page that says to scan again from inside it — so the hand-off stands.
    it('routes an iOS browser to the download screen while iOS is not in the rollout', async () => {
      setUserAgent(IOS_SAFARI);
      renderWithRouter(<Pair {...unansweredProps} />, {}, v2AppContext());

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          '/pair/supplicant/download_firefox',
          {
            state: { channelId: 'chan-1', channelKey: 'key-1', version: '2' },
          }
        )
      );
      expect(mockNavigate).not.toHaveBeenCalledWith('/pair/unsupported');
    });

    // The channel key is the pairing PSK, and the download screen is handed it
    // as router state — so unlike /pair/unsupported below, the hash it arrived
    // in must not follow it into the next URL. The deep link the destination
    // builds from that state is covered in its own container test.
    it('does not carry the channel key into the destination URL', async () => {
      setUserAgent(IOS_SAFARI);
      renderWithRouter(
        <Pair {...unansweredProps} />,
        {},
        v2AppContext({ iosRolledOut: true })
      );

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      const [path] = mockNavigate.mock.calls[0];
      expect(path).toBe('/pair/supplicant/download_firefox');
      expect(path).not.toContain('channel_key');
    });

    // There is no Firefox app to hand off to on desktop.
    it('sends a non-Firefox desktop browser to /pair/unsupported', async () => {
      setUserAgent(DESKTOP_CHROME);
      renderWithRouter(<Pair {...unansweredProps} />, {}, v2AppContext());

      // No hash: /pair/unsupported recognises a system-camera scan from the
      // captured channel, and the key must stay out of the URL.
      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/unsupported')
      );
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/download_firefox',
        expect.anything()
      );
    });

    // firefox:// inside Firefox is a no-op, so a hand-off here would strand the
    // user rather than help them. A Firefox that did not take the v2 flow can
    // still pair by scanning from inside the app, which is what the hint says.
    it('sends Firefox for Android to the connect hint instead of the hand-off', async () => {
      setUserAgent(FIREFOX_ANDROID);
      renderWithRouter(<Pair {...unansweredProps} />, {}, v2AppContext());

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          '/pair/supplicant/connect_hint'
        )
      );
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/download_firefox',
        expect.anything()
      );
      expect(mockNavigate).not.toHaveBeenCalledWith('/pair/unsupported');
    });

    // The hint page needs no channel, and the key must stay out of the URL.
    it('does not carry the channel into the connect hint URL', async () => {
      setUserAgent(FIREFOX_ANDROID);
      renderWithRouter(<Pair {...unansweredProps} />, {}, v2AppContext());

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      const [path, options] = mockNavigate.mock.calls[0];
      expect(path).toBe('/pair/supplicant/connect_hint');
      expect(options).toBeUndefined();
    });

    it('sends a Firefox iOS below the rollout minimum to the connect hint', async () => {
      setUserAgent(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 ' +
          '(KHTML, like Gecko) FxiOS/124.0 Mobile/15E148 Safari/605.1.15'
      );
      const config = getDefault();
      config.pairing.version = 2;
      config.pairing.v2MinVersion = { ios: 125 };
      renderWithRouter(
        <Pair {...unansweredProps} />,
        {},
        mockAppContext({ config } as Parameters<typeof mockAppContext>[0])
      );

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(
          '/pair/supplicant/connect_hint'
        )
      );
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/connect_this_device',
        expect.anything()
      );
    });

    // Without a scanned channel there is nothing to rescan, so the hint would
    // be wrong; the unsupported page explains pairing from the computer.
    it('sends Firefox for Android with no pairing channel to /pair/unsupported', async () => {
      setPairingHash('');
      setUserAgent(FIREFOX_ANDROID);
      renderWithRouter(<Pair {...unansweredProps} />, {}, v2AppContext());

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith('/pair/unsupported')
      );
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/connect_hint'
      );
    });

    it('does not offer the hand-off when the URL carries no pairing channel', async () => {
      setPairingHash('');
      setUserAgent(IOS_SAFARI);
      renderWithRouter(<Pair {...unansweredProps} />, {}, v2AppContext());

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/download_firefox',
        expect.anything()
      );
    });

    // A browser that answered is telling us something; only silence means the
    // WebChannel is absent.
    it('does not offer the hand-off when the browser answered with v1', async () => {
      setUserAgent(IOS_SAFARI);
      renderWithRouter(
        <Pair fxaStatusResult={mockUseFxAStatus({ pairingVersion: 1 })} />,
        {},
        v2AppContext()
      );

      await waitFor(() => expect(mockNavigate).toHaveBeenCalled());
      expect(mockNavigate).not.toHaveBeenCalledWith(
        '/pair/supplicant/download_firefox',
        expect.anything()
      );
    });
  });
});

// The `device` prop is how a caller reaches the pairing screens without a
// Firefox desktop user agent. This describe sits outside the `Pair` block so
// that block's Firefox override does not apply.
describe('device prop', () => {
  const DESKTOP_CHROME =
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
  const realUserAgent = navigator.userAgent;

  // This describe sits outside the `Pair` block that owns the shared reset, so
  // a pairing hash or search left by an earlier test would otherwise route
  // these renders away from the choice screen.
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    mockLocationState = null;
    mockLocationSearch = '';
    setPairingHash('');
    Object.defineProperty(navigator, 'userAgent', {
      value: DESKTOP_CHROME,
      configurable: true,
    });
    jest.mocked(firefox.requestSignedInUser).mockReset();
    jest
      .mocked(firefox.requestSignedInUser)
      .mockResolvedValue(MOCK_SYNC_SIGNED_IN_USER);
    jest.mocked(firefox.fxaOAuthFlowBegin).mockReset();
    jest.mocked(firefox.fxaOAuthFlowBegin).mockResolvedValue(null);
  });

  afterEach(() => {
    Object.defineProperty(navigator, 'userAgent', {
      value: realUserAgent,
      configurable: true,
    });
  });

  it('reaches the choice screen when a supported device is supplied', async () => {
    renderWithRouter(
      <Pair {...defaultProps} device={Devices.FIREFOX_DESKTOP} />,
      {},
      mockAppContext()
    );

    expect(
      await screen.findByLabelText(/I already have Firefox for mobile/)
    ).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalledWith('/pair/unsupported');
  });

  it('falls back to the user agent when no device is supplied', async () => {
    renderWithRouter(<Pair {...defaultProps} />);

    await waitFor(() =>
      expect(mockNavigate).toHaveBeenCalledWith('/pair/unsupported')
    );
  });
});
