/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as Sentry from '@sentry/browser';
import ConnectThisDeviceContainer from './container';
import {
  MOCK_METADATA_WITH_DEVICE_NAME,
  MOCK_METADATA_WITH_LOCATION,
} from '../../../../components/DeviceInfoBlock/mocks';
import { MOCK_EMAIL } from '../../../mocks';
import {
  Integration,
  PairingSupplicantIntegration,
  SupplicantState,
} from '../../../../models';
import { navigateWithQuery } from '../../../../lib/utilities';
import { getDefault } from '../../../../lib/config';

// The channel credentials reach this page in router state rather than the URL,
// so the location is mocked instead of driving a real router entry.
let mockLocationState: unknown = {
  version: '2',
  channelId: 'chan-1',
  channelKey: 'key-1',
};
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useLocation: () => ({ state: mockLocationState }),
}));

jest.mock('../../../../lib/utilities', () => ({
  ...jest.requireActual('../../../../lib/utilities'),
  navigateWithQuery: jest.fn(),
}));

type MockSupplicantIntegration = PairingSupplicantIntegration & {
  openChannel: jest.Mock;
  supplicantApprove: jest.Mock;
  cancel: jest.Mock;
  /** Mirrors the real fail(): moves to Failed, then emits the state change. */
  mockFail: () => void;
};

/**
 * A `PairingSupplicantIntegration` with the channel surface stubbed. Built from
 * the real prototype because the container narrows on `instanceof` before it
 * touches any of it.
 */
function mockSupplicantIntegration({
  canceledByAuthority = false,
  remoteMetadata = MOCK_METADATA_WITH_DEVICE_NAME,
} = {}): MockSupplicantIntegration {
  const integration = Object.create(
    PairingSupplicantIntegration.prototype
  ) as MockSupplicantIntegration;

  let state = SupplicantState.WaitingForAuthorizations;

  // All four are getters on the prototype, so they cannot be assigned.
  Object.defineProperty(integration, 'state', { get: () => state });
  Object.defineProperty(integration, 'remoteMetadata', {
    get: () => remoteMetadata,
  });
  Object.defineProperty(integration, 'email', { get: () => MOCK_EMAIL });
  Object.defineProperty(integration, 'canceledByAuthority', {
    get: () => canceledByAuthority,
  });

  return Object.assign(integration, {
    openChannel: jest.fn().mockResolvedValue(undefined),
    supplicantApprove: jest.fn().mockResolvedValue(undefined),
    cancel: jest.fn().mockResolvedValue(undefined),
    onStateChange: null,
    mockFail: () => {
      state = SupplicantState.Failed;
      integration.onStateChange?.(SupplicantState.Failed);
    },
  });
}

const emitState = (
  integration: MockSupplicantIntegration,
  state: SupplicantState
) =>
  act(() => {
    (integration as PairingSupplicantIntegration).onStateChange?.(state);
  });

// This container owns the supplicant's end of the channel: it opens one from
// the credentials the QR carried, then waits for the authority's metadata
// before it can ask the user to connect.
describe('Pair2/Supplicant/ConnectThisDevice container', () => {
  let integration: MockSupplicantIntegration;
  let captureException: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    mockLocationState = {
      version: '2',
      channelId: 'chan-1',
      channelKey: 'key-1',
    };
    integration = mockSupplicantIntegration();
    captureException = jest
      .spyOn(Sentry, 'captureException')
      .mockImplementation(() => '');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const renderContainer = (i: Integration = integration) =>
    renderWithLocalizationProvider(
      <ConnectThisDeviceContainer integration={i} />
    );

  // The credentials come off the scanned QR, so the channel this page opens has
  // to be the one the authority minted.
  it('opens the channel the QR pointed at', async () => {
    renderContainer();

    await waitFor(() =>
      expect(integration.openChannel).toHaveBeenCalledWith(
        expect.anything(),
        'chan-1',
        'key-1',
        2
      )
    );
  });

  // A bare spinner has no layout of its own, so the browser parked it in the
  // top-left corner while the channel opened. Rendering it through the same
  // layout the connect prompt uses keeps it centered on the page.
  it('renders the spinner inside the page layout while the channel opens', async () => {
    // Leave the channel pending so the loading state is the rendered output.
    integration.openChannel.mockReturnValue(new Promise<void>(() => {}));

    renderContainer();

    const spinner = await screen.findByRole('img', { name: 'Loading…' });
    expect(screen.getByRole('main')).toContainElement(spinner);
  });

  it('renders the device details once the authority metadata arrives', async () => {
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, SupplicantState.WaitingForAuthorizations);

    expect(
      await screen.findByRole('heading', { level: 1 })
    ).toBeInTheDocument();
    screen.getByText(MOCK_EMAIL);
    screen.getByText('Firefox on Ultron');
  });

  it('names the operating system when no device name was sent', async () => {
    integration = mockSupplicantIntegration({
      remoteMetadata: MOCK_METADATA_WITH_LOCATION,
    });
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, SupplicantState.WaitingForAuthorizations);

    expect(await screen.findByText('Firefox on macOS')).toBeInTheDocument();
  });

  it('navigates to the approve-sign-in screen once the supplicant is approved', async () => {
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, SupplicantState.WaitingForAuthority);

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/approve_signin',
      { replace: true }
    );
  });

  it('reports an unknown reason when pairing fails on its own', async () => {
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, SupplicantState.Failed);

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'unknown' } },
      true
    );
  });

  // The desktop user cancelling is not a wait this user ever made, so the
  // dead-end screen has to name the cancel instead of a timeout.
  it('names the cancel when the authority cancelled', async () => {
    integration = mockSupplicantIntegration({ canceledByAuthority: true });
    renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    emitState(integration, SupplicantState.Failed);

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'canceled' } },
      true
    );
  });

  // A channel that never opens leaves the user on a spinner forever, so the
  // failure has to route rather than disappear into an unhandled rejection.
  // The integration fails itself before rejecting, and that state change is
  // the one navigation; the rejection handler must not add a second.
  it('reports and leaves the screen once when the channel cannot be opened', async () => {
    const err = new Error('channel server unreachable');
    integration.openChannel.mockImplementation(async () => {
      integration.mockFail();
      throw err;
    });

    renderContainer();

    await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'unknown' } },
      true
    );
    expect(navigateWithQuery).toHaveBeenCalledTimes(1);
  });

  describe('once the user can act', () => {
    const renderReady = async () => {
      const result = renderContainer();
      await waitFor(() => expect(integration.onStateChange).toBeTruthy());
      emitState(integration, SupplicantState.WaitingForAuthorizations);
      await screen.findByRole('button', { name: 'Connect' });
      return result;
    };

    // The integration emits WaitingForAuthority once the approval is sent, so
    // that state change is the one navigation. A second one from the connect
    // handler pushed a duplicate history entry without the query string.
    it('navigates to approve_signin exactly once when the user connects', async () => {
      const user = userEvent.setup();
      integration.supplicantApprove.mockImplementation(async () => {
        emitState(integration, SupplicantState.WaitingForAuthority);
      });
      await renderReady();

      await user.click(screen.getByRole('button', { name: 'Connect' }));

      expect(integration.supplicantApprove).toHaveBeenCalledTimes(1);
      await waitFor(() =>
        expect(navigateWithQuery).toHaveBeenCalledWith(
          '/pair/supplicant/approve_signin',
          { replace: true }
        )
      );
      expect(navigateWithQuery).toHaveBeenCalledTimes(1);
    });

    // Sending the approval fails the integration before it rejects, so the
    // Failed state change already routed; the handler must not route again.
    it('leaves for the timeout screen once when the approval cannot be sent', async () => {
      const user = userEvent.setup();
      const err = new Error('channel server unreachable');
      integration.supplicantApprove.mockImplementation(async () => {
        integration.mockFail();
        throw err;
      });
      await renderReady();

      await user.click(screen.getByRole('button', { name: 'Connect' }));

      await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/pair/supplicant/timeout_and_cancel',
        { state: { reason: 'unknown' } },
        true
      );
      expect(navigateWithQuery).toHaveBeenCalledTimes(1);
    });

    // A rejection that bypasses fail(), such as the channel having been torn
    // down, emits no state change, so the handler is the only way off the page.
    it('leaves for the timeout screen when the approval rejects without failing the channel', async () => {
      const user = userEvent.setup();
      const err = new Error('Missing channel!');
      integration.supplicantApprove.mockRejectedValue(err);
      await renderReady();

      await user.click(screen.getByRole('button', { name: 'Connect' }));

      await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/pair/supplicant/timeout_and_cancel',
        { replace: true, state: { reason: 'unknown', cause: 'error' } }
      );
      expect(navigateWithQuery).toHaveBeenCalledTimes(1);
    });

    // The authority is left waiting on this channel, so it has to be told the
    // pairing is over rather than left to infer it from the channel closing.
    // The reason travels with the navigation for the same reason: without it
    // this dead-end screen blames a timeout for a pairing the user stopped.
    it('cancels the pairing before leaving for the cancel screen', async () => {
      const user = userEvent.setup();
      await renderReady();

      await user.click(screen.getByRole('button', { name: 'Cancel' }));

      await waitFor(() => expect(integration.cancel).toHaveBeenCalled());
      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/pair/supplicant/timeout_and_cancel',
        { state: { reason: 'canceled' } },
        true
      );
    });

    // The user asked to stop, so a channel that will not close cleanly cannot
    // keep them on a screen that is waiting on a pairing they cancelled.
    it('still leaves for the cancel screen when the channel cannot be closed', async () => {
      const user = userEvent.setup();
      const err = new Error('channel server unreachable');
      integration.cancel.mockRejectedValue(err);
      await renderReady();

      await user.click(screen.getByRole('button', { name: 'Cancel' }));

      await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/pair/supplicant/timeout_and_cancel',
        { state: { reason: 'canceled' } },
        true
      );
    });
  });

  // The channel outlives this page: the supplicant moves on to approve_signin
  // while the authority is still approving, so tearing it down on unmount would
  // drop the socket mid-flow.
  it('leaves the channel open on unmount', async () => {
    const { unmount } = renderContainer();
    await waitFor(() => expect(integration.openChannel).toHaveBeenCalled());

    unmount();

    expect(integration.cancel).not.toHaveBeenCalled();
  });

  // The flip side: the handler must not outlive the page. The integration lasts
  // the whole session, so a state change arriving after the user has left
  // pairing would otherwise pull them back into the flow.
  it('stops routing state changes once unmounted', async () => {
    const { unmount } = renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    unmount();

    expect(integration.onStateChange).toBeNull();
    emitState(integration, SupplicantState.WaitingForAuthority);
    expect(navigateWithQuery).not.toHaveBeenCalled();
  });

  it('throws when handed an integration that is not the pairing supplicant', () => {
    expect(() => renderContainer({} as Integration)).toThrow(
      'Invalid integration. Expecting instance of PairingSupplicantIntegration'
    );
  });

  // Only pairing v2 routes through this page; a v1 channel would be driven by
  // the legacy supplicant screens instead.
  it('throws when the router state is not a v2 pairing', () => {
    mockLocationState = { version: '1' };

    expect(() => renderContainer()).toThrow(
      'Invalid location state. Expecting version of 2.'
    );
  });

  // Neither device can tell an expired channel from a closed one, so a page
  // that idles is the only timeout either side can report as one.
  it('leaves for the timeout screen after idling for the pairing timeout', async () => {
    jest.useFakeTimers();
    jest.spyOn(integration, 'destroy').mockResolvedValue(undefined);
    renderContainer();

    await act(() =>
      jest.advanceTimersByTimeAsync(
        getDefault().pairing.qrTimeoutMinutes * 60 * 1000
      )
    );
    jest.useRealTimers();

    expect(integration.destroy).toHaveBeenCalled();
    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'timeout' } },
      true
    );
  });
});
