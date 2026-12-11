/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import PagePasskeySyncOfferContainer from './container';
import { PASSKEY_SYNC_OFFER_PATH } from './constants';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import GleanMetrics from '../../../lib/glean';
import type { WrapCreationOutcome } from '../../../lib/passkeys/wrap/use-passkey-wrap-creation';

const mockNavigateWithQuery = jest.fn();
jest.mock('../../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

const mockAlertBar = { success: jest.fn(), error: jest.fn() };
jest.mock('../../../models', () => ({
  ...jest.requireActual('../../../models'),
  useAlertBar: () => mockAlertBar,
}));

let mockOutcome: WrapCreationOutcome | undefined;
let mockHasPendingRetry: boolean;
const mockCreateFromPassword = jest.fn();
jest.mock('../../../lib/passkeys/wrap/use-passkey-wrap-creation', () => ({
  usePasskeyWrapCreation: () => ({
    isCreating: false,
    hasPendingRetry: mockHasPendingRetry,
    createFromPassword: (args: unknown, onStart?: () => void) => {
      mockCreateFromPassword(args);
      onStart?.();
      return Promise.resolve(mockOutcome);
    },
  }),
}));

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    passkey: {
      upgradePromptView: jest.fn(),
      upgradePromptSubmit: jest.fn(),
      upgradePromptSuccess: jest.fn(),
      upgradePromptNotnow: jest.fn(),
      upgradePromptFrontendError: jest.fn(),
    },
  },
}));

const MOCK_STATE = { credentialId: 'Y3JlZA', prfEval: { first: 'c2FsdA' } };
const SURFACE = { event: { reason: 'passkey_create' } };
const SETTINGS_SECURITY = ['/settings#security', { replace: true }];

const LocationState = () => (
  <output data-testid="location-state">
    {JSON.stringify(useLocation().state)}
  </output>
);

const renderContainer = (state: unknown = MOCK_STATE) =>
  renderWithLocalizationProvider(
    <MemoryRouter
      initialEntries={[{ pathname: PASSKEY_SYNC_OFFER_PATH, state }]}
    >
      <PagePasskeySyncOfferContainer />
      <LocationState />
    </MemoryRouter>
  );

const submit = async (password = 'hunter22') => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Password'), password);
  await user.click(screen.getByRole('button', { name: 'Turn on' }));
};

beforeEach(() => {
  jest.clearAllMocks();
  mockOutcome = { status: 'stored' };
  mockHasPendingRetry = false;
});

describe('PagePasskeySyncOfferContainer', () => {
  it('goes to Settings and renders no offer when the location has no state', async () => {
    renderContainer(null);

    await waitFor(() =>
      expect(mockNavigateWithQuery).toHaveBeenCalledWith(...SETTINGS_SECURITY)
    );
    expect(screen.queryByRole('button', { name: 'Turn on' })).toBeNull();
    expect(mockAlertBar.error).not.toHaveBeenCalled();
    expect(GleanMetrics.passkey.upgradePromptView).not.toHaveBeenCalled();
  });

  it('drops its location state, so a reload does not show the offer again', async () => {
    renderContainer();

    await waitFor(() =>
      expect(screen.getByTestId('location-state')).toHaveTextContent('{}')
    );
    expect(screen.getByRole('button', { name: 'Turn on' })).toBeInTheDocument();
  });

  // ScrollToTop writes its marker back when it is gone, which would loop.
  it('keeps the location state that other components own', async () => {
    renderContainer({ ...MOCK_STATE, scrolled: true });

    await waitFor(() =>
      expect(screen.getByTestId('location-state')).toHaveTextContent(
        '{"scrolled":true}'
      )
    );
  });

  it('records one view with the surface', () => {
    renderContainer();

    expect(GleanMetrics.passkey.upgradePromptView).toHaveBeenCalledTimes(1);
    expect(GleanMetrics.passkey.upgradePromptView).toHaveBeenCalledWith(
      SURFACE
    );
  });

  it('passes the passkey, the salt, and the password to the hook', async () => {
    renderContainer();
    await submit();

    await waitFor(() =>
      expect(mockCreateFromPassword).toHaveBeenCalledWith({
        ...MOCK_STATE,
        password: 'hunter22',
      })
    );
    expect(GleanMetrics.passkey.upgradePromptSubmit).toHaveBeenCalledWith(
      SURFACE
    );
  });

  it('shows the success alert and goes to Settings when the wrap is stored', async () => {
    renderContainer();
    await submit();

    await waitFor(() =>
      expect(mockAlertBar.success).toHaveBeenCalledWith(
        'Passkey created and enabled for sync sign-in'
      )
    );
    expect(GleanMetrics.passkey.upgradePromptSuccess).toHaveBeenCalledWith(
      SURFACE
    );
    expect(mockNavigateWithQuery).toHaveBeenCalledWith(...SETTINGS_SECURITY);
  });

  it('shows the password error and stays on a wrong password', async () => {
    mockOutcome = { status: 'wrong_password' };
    renderContainer();
    await submit('wrong');

    expect(await screen.findByText('Incorrect password')).toBeInTheDocument();
    expect(mockNavigateWithQuery).not.toHaveBeenCalled();
  });

  it('shows a warning, the retry graphic, and an empty field when the prompt is dismissed', async () => {
    mockOutcome = { status: 'prompt_dismissed' };
    renderContainer();
    await submit();

    expect(
      await screen.findByText('Passkey confirmation didn’t finish')
    ).toBeInTheDocument();
    expect(
      screen.getByText('graphic_passkey_sync_retry.svg')
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toHaveValue('');
    expect(mockNavigateWithQuery).not.toHaveBeenCalled();
    expect(
      GleanMetrics.passkey.upgradePromptFrontendError
    ).toHaveBeenCalledWith({ event: { reason: 'passkey_create_cancelled' } });
  });

  it('shows the server message and stays when a sealed wrap can be sent again', async () => {
    mockOutcome = { status: 'retryable', error: AuthUiErrors.THROTTLED };
    renderContainer();
    await submit();

    expect(
      await screen.findByText(/tried too many times/i)
    ).toBeInTheDocument();
    expect(mockNavigateWithQuery).not.toHaveBeenCalled();
  });

  it('hides the password field while a sealed wrap waits for a retry', () => {
    mockHasPendingRetry = true;
    renderContainer();

    expect(screen.queryByLabelText('Password')).toBeNull();
  });

  it('shows the failure alert and goes to Settings when the wrap fails', async () => {
    mockOutcome = { status: 'failed' };
    renderContainer();
    await submit();

    await waitFor(() =>
      expect(mockAlertBar.error).toHaveBeenCalledWith(
        'Passkey created, but we couldn’t enable it for sync sign-in. You’ll need your password next time.'
      )
    );
    expect(
      GleanMetrics.passkey.upgradePromptFrontendError
    ).toHaveBeenCalledWith({ event: { reason: 'passkey_create_unexpected' } });
    expect(mockNavigateWithQuery).toHaveBeenCalledWith(...SETTINGS_SECURITY);
  });

  it('says the result is unconfirmed when the wrap fails with no server errno', async () => {
    mockOutcome = { status: 'failed', error: AuthUiErrors.UNEXPECTED_ERROR };
    renderContainer();
    await submit();

    await waitFor(() =>
      expect(mockAlertBar.error).toHaveBeenCalledWith(
        'Passkey created, but we couldn’t confirm it’s enabled for sync sign-in. You might need your password next time.'
      )
    );
    expect(mockNavigateWithQuery).toHaveBeenCalledWith(...SETTINGS_SECURITY);
  });

  it('does nothing when the hook reports no outcome', async () => {
    mockOutcome = undefined;
    renderContainer();
    await submit();

    await waitFor(() => expect(mockCreateFromPassword).toHaveBeenCalled());
    expect(mockNavigateWithQuery).not.toHaveBeenCalled();
    expect(mockAlertBar.success).not.toHaveBeenCalled();
    expect(mockAlertBar.error).not.toHaveBeenCalled();
  });

  it('shows "Passkey created" and goes to Settings on "Not now"', async () => {
    const user = userEvent.setup();
    renderContainer();

    await user.click(screen.getByRole('button', { name: 'Not now' }));

    expect(mockAlertBar.success).toHaveBeenCalledWith('Passkey created');
    expect(GleanMetrics.passkey.upgradePromptNotnow).toHaveBeenCalledWith(
      SURFACE
    );
    expect(mockNavigateWithQuery).toHaveBeenCalledWith(...SETTINGS_SECURITY);
  });
});
