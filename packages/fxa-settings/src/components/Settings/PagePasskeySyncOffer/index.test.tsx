/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import PagePasskeySyncOffer, { PagePasskeySyncOfferProps } from '.';

const onSubmit = jest.fn();
const onNotNow = jest.fn();

const renderOffer = (props: Partial<PagePasskeySyncOfferProps> = {}) =>
  renderWithLocalizationProvider(
    <PagePasskeySyncOffer
      onSubmit={onSubmit}
      onNotNow={onNotNow}
      isSubmitting={false}
      needsPassword
      banner={{ type: 'success', heading: 'Passkey created' }}
      graphic="offer"
      {...props}
    />
  );

beforeEach(() => {
  jest.clearAllMocks();
});

describe('PagePasskeySyncOffer', () => {
  it('renders the offer with the password field and both actions', () => {
    renderOffer();

    expect(screen.getByText('Passkey created')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Use this passkey for sync too?' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Turn on' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Not now' })).toBeEnabled();
  });

  it.each([
    ['offer', 'graphic_passkey_sync_offer.svg'],
    ['confirm', 'graphic_passkey_sync_confirm.svg'],
    ['retry', 'graphic_passkey_sync_retry.svg'],
  ] as const)('shows the %s graphic', (graphic, file) => {
    renderOffer({ graphic });

    expect(screen.getByText(file)).toBeInTheDocument();
  });

  it('submits the typed password', async () => {
    const user = userEvent.setup();
    renderOffer();

    await user.type(screen.getByLabelText('Password'), 'hunter22');
    await user.click(screen.getByRole('button', { name: 'Turn on' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith('hunter22'));
  });

  it('shows a required error and does not submit an empty password', async () => {
    const user = userEvent.setup();
    renderOffer();

    await user.click(screen.getByRole('button', { name: 'Turn on' }));

    expect(await screen.findByText('Enter your password')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows the password error it was given', () => {
    renderOffer({ passwordError: 'Incorrect password' });

    expect(screen.getByText('Incorrect password')).toBeInTheDocument();
  });

  it('shows the required error over a stale server error when the field is empty', async () => {
    const user = userEvent.setup();
    renderOffer({ passwordError: 'Incorrect password' });

    await user.click(screen.getByRole('button', { name: 'Turn on' }));

    expect(await screen.findByText('Enter your password')).toBeInTheDocument();
    expect(screen.queryByText('Incorrect password')).not.toBeInTheDocument();
  });

  it('disables both actions while it submits', () => {
    renderOffer({ isSubmitting: true, graphic: 'confirm' });

    expect(
      screen.getByRole('button', { name: /Confirm with your passkey/ })
    ).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Not now' })).toBeDisabled();
  });

  it('submits with no password field when a sealed wrap waits for a retry', async () => {
    const user = userEvent.setup();
    renderOffer({ needsPassword: false });

    expect(screen.queryByLabelText('Password')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Turn on' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith(''));
  });

  it('exposes test ids for the functional tests', () => {
    renderOffer();

    expect(screen.getByTestId('passkey-sync-offer-password-input-field')).toBe(
      screen.getByLabelText('Password')
    );
    expect(screen.getByTestId('passkey-sync-offer-submit')).toBe(
      screen.getByRole('button', { name: 'Turn on' })
    );
    expect(screen.getByTestId('passkey-sync-offer-not-now')).toBe(
      screen.getByRole('button', { name: 'Not now' })
    );
  });

  it('declines on "Not now"', async () => {
    const user = userEvent.setup();
    renderOffer();

    await user.click(screen.getByRole('button', { name: 'Not now' }));

    expect(onNotNow).toHaveBeenCalledTimes(1);
  });

  it('shows the banner description', () => {
    renderOffer({
      banner: {
        type: 'warning',
        heading: 'Passkey confirmation didn’t finish',
        description: 'Try again.',
      },
    });

    expect(screen.getByText('Try again.')).toBeInTheDocument();
  });
});
