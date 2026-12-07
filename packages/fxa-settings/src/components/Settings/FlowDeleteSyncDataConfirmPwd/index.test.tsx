/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AuthClient from 'fxa-auth-client/browser';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { AppContext } from '../../../models';
import { mockAppContext, renderWithRouter } from '../../../models/mocks';
import { FlowDeleteSyncDataConfirmPwd } from '.';

jest.mock('../../../lib/cache', () => ({
  ...jest.requireActual('../../../lib/cache'),
  sessionToken: () => 'session-token',
}));

const mockAuthClient = {
  accountEmails: jest.fn().mockResolvedValue({
    primary: 'user@example.com',
    original: 'user@example.com',
  }),
  sessionReauth: jest.fn(),
};

const renderStep = (
  props: Partial<React.ComponentProps<typeof FlowDeleteSyncDataConfirmPwd>> = {}
) => {
  const navigateForward = jest.fn();
  renderWithRouter(
    <AppContext.Provider
      value={mockAppContext({
        authClient: mockAuthClient as unknown as AuthClient,
      })}
    >
      <FlowDeleteSyncDataConfirmPwd
        localizedBackButtonTitle="Back to settings"
        localizedPageTitle="Delete synced data"
        navigateBackward={jest.fn()}
        {...{ navigateForward }}
        {...props}
      />
    </AppContext.Provider>
  );
  return { navigateForward, user: userEvent.setup() };
};

const submitPassword = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText('Enter your password'), 'hunter22');
  await user.click(screen.getByRole('button', { name: 'Continue' }));
};

describe('FlowDeleteSyncDataConfirmPwd', () => {
  beforeEach(() => jest.clearAllMocks());

  it('focuses the step heading', () => {
    renderStep();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Re-enter your password for security',
      })
    ).toHaveFocus();
  });

  it('reauthenticates the session and continues', async () => {
    mockAuthClient.sessionReauth.mockResolvedValue({});
    const { navigateForward, user } = renderStep();

    await submitPassword(user);

    await waitFor(() => expect(navigateForward).toHaveBeenCalled());
    expect(mockAuthClient.sessionReauth).toHaveBeenCalledWith(
      'session-token',
      { primary: 'user@example.com', original: 'user@example.com' },
      'hunter22',
      { reason: 'sync_data' }
    );
  });

  it('shows an incorrect password inline and stays on the step', async () => {
    mockAuthClient.sessionReauth.mockRejectedValue(
      AuthUiErrors.INCORRECT_PASSWORD
    );
    const { navigateForward, user } = renderStep();

    await submitPassword(user);

    await screen.findByText('Incorrect password');
    expect(navigateForward).not.toHaveBeenCalled();
  });

  it('shows other errors in a banner', async () => {
    mockAuthClient.sessionReauth.mockRejectedValue(
      AuthUiErrors.UNEXPECTED_ERROR
    );
    const { navigateForward, user } = renderStep();

    await submitPassword(user);

    await screen.findByText('Unexpected error');
    expect(navigateForward).not.toHaveBeenCalled();
  });

  describe('with a reauth prop', () => {
    it('calls it with the password in place of the default reauthentication', async () => {
      const reauth = jest.fn().mockResolvedValue(undefined);
      const { navigateForward, user } = renderStep({ reauth });

      await submitPassword(user);

      await waitFor(() => expect(navigateForward).toHaveBeenCalled());
      expect(reauth).toHaveBeenCalledWith('hunter22');
      expect(mockAuthClient.sessionReauth).not.toHaveBeenCalled();
    });

    it('shows its rejection as the step error and stays on the step', async () => {
      const reauth = jest
        .fn()
        .mockRejectedValue(AuthUiErrors.INCORRECT_PASSWORD);
      const { navigateForward, user } = renderStep({ reauth });

      await submitPassword(user);

      await screen.findByText('Incorrect password');
      expect(navigateForward).not.toHaveBeenCalled();
    });
  });

  it('shows the page title in place of the step count with hideSteps', () => {
    renderStep({ hideSteps: true });
    expect(screen.getByText('Delete synced data')).toBeInTheDocument();
    expect(screen.queryByText('Step 1 of 2')).not.toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('shows the notice above the form', () => {
    renderStep({ localizedNotice: 'This page locked.' });
    expect(screen.getByText('This page locked.')).toBeInTheDocument();
  });

  it('shows a banner when the email lookup fails, and lets the user retry', async () => {
    mockAuthClient.accountEmails.mockRejectedValueOnce(
      AuthUiErrors.UNEXPECTED_ERROR
    );
    mockAuthClient.sessionReauth.mockResolvedValue({});
    const { navigateForward, user } = renderStep();

    await submitPassword(user);

    await screen.findByText('Unexpected error');
    expect(mockAuthClient.sessionReauth).not.toHaveBeenCalled();
    expect(navigateForward).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await waitFor(() => expect(navigateForward).toHaveBeenCalled());
  });
});
