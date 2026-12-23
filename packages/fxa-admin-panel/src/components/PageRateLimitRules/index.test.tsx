/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { RateLimitRulesResponse } from 'fxa-admin-server/src/types';
import { PageRateLimitRules } from './index';
import { adminApi } from '../../lib/api';

jest.mock('../../lib/api', () => ({
  adminApi: { getRateLimitRules: jest.fn() },
}));

const IP_BAN = {
  blockingOn: 'ip',
  maxAttempts: 50,
  windowDurationInSeconds: 86400,
  blockDurationInSeconds: 900,
  blockPolicy: 'ban' as const,
};

const RESPONSE: RateLimitRulesResponse = {
  rulesConfigured: true,
  hasDefaultRule: true,
  rules: [
    {
      action: 'accountLogin',
      routes: ['POST /account/login', 'POST /session/reauth'],
      checkedInternally: false,
      rules: [IP_BAN],
    },
    {
      action: 'misspelledAction',
      routes: [],
      checkedInternally: false,
      rules: [IP_BAN],
    },
    {
      action: 'unblockEmail',
      routes: [],
      checkedInternally: true,
      rules: [IP_BAN],
    },
  ],
  withoutRule: [
    { action: 'metricsOpt', routes: ['POST /account/metrics_opt'] },
  ],
};

const getRules = adminApi.getRateLimitRules as jest.Mock;

describe('PageRateLimitRules', () => {
  beforeEach(() => {
    getRules.mockReset();
  });

  it('shows a loading message before the rules arrive', () => {
    getRules.mockReturnValue(new Promise(() => {}));

    render(<PageRateLimitRules />);

    expect(screen.getByText('Loading…')).toBeInTheDocument();
  });

  it('shows an error when the rules request fails', async () => {
    getRules.mockRejectedValue(new Error('boom'));

    render(<PageRateLimitRules />);

    expect(await screen.findByTestId('error-alert')).toHaveTextContent('boom');
  });

  it("lists a rule's routes under that rule only", async () => {
    getRules.mockResolvedValue(RESPONSE);

    render(<PageRateLimitRules />);

    const login = await screen.findByRole('region', { name: 'accountLogin' });
    expect(within(login).getByText('POST /account/login')).toBeInTheDocument();
    expect(within(login).getByText('POST /session/reauth')).toBeInTheDocument();
    const misspelled = screen.getByRole('region', {
      name: 'misspelledAction',
    });
    expect(
      within(misspelled).queryByText('POST /account/login')
    ).not.toBeInTheDocument();
  });

  it('formats a rule row with readable durations and policy', async () => {
    getRules.mockResolvedValue(RESPONSE);

    render(<PageRateLimitRules />);

    const login = await screen.findByRole('region', { name: 'accountLogin' });
    const [, row] = within(login).getAllByRole('row');
    expect(
      within(row)
        .getAllByRole('cell')
        .map((c) => c.textContent)
    ).toEqual(['ip', '50', '1 day', '15 minutes', 'ban']);
  });

  it('notes an action no route was found for', async () => {
    getRules.mockResolvedValue(RESPONSE);

    render(<PageRateLimitRules />);

    const note =
      "Either nothing checks this action, or static analysis couldn't find it";
    const misspelled = await screen.findByRole('region', {
      name: 'misspelledAction',
    });
    expect(within(misspelled).getByText(note)).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'accountLogin' })).queryByText(
        note
      )
    ).not.toBeInTheDocument();
  });

  it('notes an action that is checked internally', async () => {
    getRules.mockResolvedValue(RESPONSE);

    render(<PageRateLimitRules />);

    const note = 'Checked internally, not tied to one route';
    const internal = await screen.findByRole('region', {
      name: 'unblockEmail',
    });
    expect(within(internal).getByText(note)).toBeInTheDocument();
    expect(
      within(
        screen.getByRole('region', { name: 'misspelledAction' })
      ).queryByText(note)
    ).not.toBeInTheDocument();
  });

  it('lists actions checked in code that have no rule', async () => {
    getRules.mockResolvedValue(RESPONSE);

    render(<PageRateLimitRules />);

    const section = await screen.findByRole('region', {
      name: 'Checked in code, no rule configured',
    });
    expect(within(section).getByText('metricsOpt')).toBeInTheDocument();
    expect(
      within(section).getByText('POST /account/metrics_opt')
    ).toBeInTheDocument();
    expect(within(section).getByText(/fall back to the/)).toBeInTheDocument();
  });

  it('says actions are not limited when there is no default rule', async () => {
    getRules.mockResolvedValue({ ...RESPONSE, hasDefaultRule: false });

    render(<PageRateLimitRules />);

    const section = await screen.findByRole('region', {
      name: 'Checked in code, no rule configured',
    });
    expect(
      within(section).getByText(/so these actions are not/)
    ).toBeInTheDocument();
  });

  it('says so when the service has no rules configured', async () => {
    getRules.mockResolvedValue({
      rulesConfigured: false,
      hasDefaultRule: false,
      rules: [],
      withoutRule: [],
    });

    render(<PageRateLimitRules />);

    expect(await screen.findByRole('status')).toHaveTextContent(
      'No rate limit rules are configured for this service.'
    );
  });

  it('filters the rules by action name', async () => {
    getRules.mockResolvedValue(RESPONSE);
    const user = userEvent.setup();
    render(<PageRateLimitRules />);
    await screen.findByRole('region', { name: 'accountLogin' });

    await user.type(
      screen.getByLabelText('Filter by action or route'),
      'login'
    );

    expect(
      screen.getByRole('region', { name: 'accountLogin' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('region', { name: 'misspelledAction' })
    ).not.toBeInTheDocument();
  });

  it('hides the no-rule section while a filter is active', async () => {
    getRules.mockResolvedValue(RESPONSE);
    const user = userEvent.setup();
    render(<PageRateLimitRules />);
    await screen.findByRole('region', {
      name: 'Checked in code, no rule configured',
    });

    await user.type(
      screen.getByLabelText('Filter by action or route'),
      'login'
    );

    expect(
      screen.queryByRole('region', {
        name: 'Checked in code, no rule configured',
      })
    ).not.toBeInTheDocument();
  });
});
