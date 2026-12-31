/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { RateLimitRules } from 'fxa-admin-server/src/types';
import { PageRateLimitRules } from './index';
import { adminApi } from '../../lib/api';

jest.mock('../../lib/api', () => ({
  adminApi: { getRateLimitRules: jest.fn() },
}));

const RULES: RateLimitRules = {
  accountLogin: [
    {
      blockingOn: 'ip_email',
      maxAttempts: 5,
      windowDurationInSeconds: 900,
      blockDurationInSeconds: 1800,
      blockPolicy: 'block',
    },
    {
      blockingOn: 'ip',
      maxAttempts: 100,
      windowDurationInSeconds: 86400,
      blockDurationInSeconds: 900,
      blockPolicy: 'ban',
    },
  ],
  passwordChange: [
    {
      blockingOn: 'uid',
      maxAttempts: 10,
      windowDurationInSeconds: 3600,
      blockDurationInSeconds: 3600,
      blockPolicy: 'report',
    },
  ],
};

const getRules = adminApi.getRateLimitRules as jest.Mock;

describe('PageRateLimitRules', () => {
  beforeEach(() => {
    getRules.mockReset();
  });

  it('shows each limit of an action in plain words', async () => {
    getRules.mockResolvedValue(RULES);
    render(<PageRateLimitRules />);

    const section = await screen.findByRole('region', {
      name: 'Account login',
    });
    expect(within(section).getByText('accountLogin')).toBeInTheDocument();
    expect(
      within(section).getByRole('row', {
        name: '5 in 15 minutes IP address and email address together This action blocked for 30 minutes',
      })
    ).toBeInTheDocument();
    expect(
      within(section).getByRole('row', {
        name: '100 in 1 day IP address All rate-limited actions blocked for 15 minutes',
      })
    ).toBeInTheDocument();
  });

  it('filters the actions', async () => {
    getRules.mockResolvedValue(RULES);
    render(<PageRateLimitRules />);

    const input = await screen.findByLabelText('Filter by action');
    await userEvent.type(input, 'password');
    expect(
      screen.getByRole('region', { name: 'Password change' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('region', { name: 'Account login' })
    ).not.toBeInTheDocument();

    await userEvent.type(input, 'zzz');
    expect(screen.getByRole('status')).toHaveTextContent(
      'No actions match this filter.'
    );
  });

  it('says so when no limits are configured', async () => {
    getRules.mockResolvedValue({});
    render(<PageRateLimitRules />);

    expect(await screen.findByRole('status')).toHaveTextContent(
      'No rate limits are configured for this service.'
    );
  });

  it('shows an error when the request fails', async () => {
    getRules.mockRejectedValue(new Error('boom'));
    render(<PageRateLimitRules />);

    expect(await screen.findByText(/boom/)).toBeInTheDocument();
    expect(screen.queryByText('Loading…')).not.toBeInTheDocument();
  });
});
