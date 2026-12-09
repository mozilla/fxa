/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, configure, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { MemoryRouter } from 'react-router';
import * as Sentry from '@sentry/browser';
import ApproveSignInContainer from './container';
import { MOCK_METADATA_WITH_DEVICE_NAME } from '../../../../components/DeviceInfoBlock/mocks';
import { RemoteMetadata } from '../../../../lib/types';
import {
  Integration,
  PairingSupplicantIntegration,
  SupplicantState,
} from '../../../../models';
import { navigateWithQuery } from '../../../../lib/utilities';
import { getDefault } from '../../../../lib/config';

jest.mock('../../../../lib/utilities', () => ({
  ...jest.requireActual('../../../../lib/utilities'),
  navigateWithQuery: jest.fn(),
}));

type MockSupplicantIntegration = PairingSupplicantIntegration & {
  cancel: jest.Mock;
};

/**
 * A `PairingSupplicantIntegration` with the cancel surface stubbed. Built from
 * the real prototype because the container narrows on `instanceof` before it
 * touches any of it.
 */
function mockSupplicantIntegration({
  remoteMetadata = MOCK_METADATA_WITH_DEVICE_NAME as RemoteMetadata | null,
  canceledByAuthority = false,
  state = SupplicantState.WaitingForAuthority,
} = {}): MockSupplicantIntegration {
  const integration = Object.create(
    PairingSupplicantIntegration.prototype
  ) as MockSupplicantIntegration;

  // These are getters on the prototype, so they cannot be assigned.
  Object.defineProperty(integration, 'remoteMetadata', {
    get: () => remoteMetadata,
  });
  Object.defineProperty(integration, 'canceledByAuthority', {
    get: () => canceledByAuthority,
  });
  Object.defineProperty(integration, 'state', { get: () => state });

  return Object.assign(integration, {
    cancel: jest.fn().mockResolvedValue(undefined),
    onStateChange: null,
  });
}

const emitState = (
  integration: MockSupplicantIntegration,
  state: SupplicantState
) => (integration as PairingSupplicantIntegration).onStateChange?.(state);

// The supplicant waits here while the authority approves on the other device,
// so everything this container does is a reaction to the channel's state or to
// Cancel.
describe('Pair2/Supplicant/ApproveSignIn container', () => {
  let integration: MockSupplicantIntegration;
  let captureException: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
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
      <MemoryRouter>
        <ApproveSignInContainer integration={i} />
      </MemoryRouter>
    );

  it('navigates to the success screen once pairing completes', () => {
    renderContainer();

    emitState(integration, SupplicantState.Complete);

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/sync_success',
      {},
      true
    );
  });

  it('reports an unknown reason when the flow fails on its own', () => {
    renderContainer();

    emitState(integration, SupplicantState.Failed);

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'unknown' } },
      true
    );
  });

  // The desktop user cancelling is not a wait this user ever made, so the
  // dead-end screen has to name the cancel instead of a timeout.
  it('names the cancel when the authority cancelled', () => {
    integration = mockSupplicantIntegration({ canceledByAuthority: true });
    renderContainer();

    emitState(integration, SupplicantState.Failed);

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'canceled' } },
      true
    );
  });

  it('closes the channel once pairing completes', () => {
    jest.spyOn(integration, 'destroy').mockResolvedValue(undefined);
    renderContainer();

    emitState(integration, SupplicantState.Complete);

    expect(integration.destroy).toHaveBeenCalledTimes(1);
  });

  // In v2 the authority can approve before this page subscribes.
  it('navigates to the success screen when pairing completed before it mounted', () => {
    integration = mockSupplicantIntegration({
      state: SupplicantState.Complete,
    });
    renderContainer();

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/sync_success',
      {},
      true
    );
  });

  it('leaves for the timeout screen when pairing failed before it mounted', () => {
    integration = mockSupplicantIntegration({ state: SupplicantState.Failed });
    renderContainer();

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'unknown' } },
      true
    );
  });

  it('names the cancel when the authority cancelled before it mounted', () => {
    integration = mockSupplicantIntegration({
      state: SupplicantState.Failed,
      canceledByAuthority: true,
    });
    renderContainer();

    expect(navigateWithQuery).toHaveBeenCalledWith(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'canceled' } },
      true
    );
  });

  // The app root is StrictMode, which runs the mount effect twice in development.
  it('navigates once under StrictMode when pairing completed before it mounted', () => {
    integration = mockSupplicantIntegration({
      state: SupplicantState.Complete,
    });
    configure({ reactStrictMode: true });
    try {
      renderContainer();
    } finally {
      configure({ reactStrictMode: false });
    }

    expect(navigateWithQuery).toHaveBeenCalledTimes(1);
  });

  it('waits for the authority when it has not approved yet', () => {
    renderContainer();

    expect(navigateWithQuery).not.toHaveBeenCalled();
  });

  describe('cancel', () => {
    const clickCancel = async () => {
      const user = userEvent.setup();
      await user.click(screen.getByRole('button', { name: 'Cancel' }));
    };

    // The authority is left waiting on this channel, so it has to be told the
    // pairing is over rather than left to infer it from the channel closing.
    it('cancels the pairing before leaving for the cancel screen', async () => {
      renderContainer();

      await clickCancel();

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
      const err = new Error('channel server unreachable');
      integration.cancel.mockRejectedValue(err);
      renderContainer();

      await clickCancel();

      await waitFor(() => expect(captureException).toHaveBeenCalledWith(err));
      expect(navigateWithQuery).toHaveBeenCalledWith(
        '/pair/supplicant/timeout_and_cancel',
        { state: { reason: 'canceled' } },
        true
      );
    });
  });

  // The channel outlives this page, but the handler must not. The integration
  // lasts the whole session, so a state change arriving after the user has
  // left pairing would otherwise pull them back into the flow.
  it('stops routing state changes once unmounted', async () => {
    const { unmount } = renderContainer();
    await waitFor(() => expect(integration.onStateChange).toBeTruthy());

    unmount();

    expect(integration.onStateChange).toBeNull();
    emitState(integration, SupplicantState.Complete);
    expect(navigateWithQuery).not.toHaveBeenCalled();
  });

  it('throws when handed an integration that is not the pairing supplicant', () => {
    expect(() => renderContainer({} as Integration)).toThrow(
      'Invalid integration. Expecting instance of PairingSupplicantIntegration'
    );
  });

  // Without the metadata there is no device for the user to recognise, so the
  // screen cannot ask them to approve anything.
  it('throws before the authority metadata has arrived', () => {
    integration = mockSupplicantIntegration({ remoteMetadata: null });

    expect(() => renderContainer()).toThrow(
      'Invalid integration state. Remote meta data should be populated.'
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
