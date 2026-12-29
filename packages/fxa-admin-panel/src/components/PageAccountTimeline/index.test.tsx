/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Account } from 'fxa-admin-server/src/types';
import { AdminPanelGroup, AdminPanelGuard, GuardEnv } from '@fxa/shared/guards';
import { GuardContext } from '../../hooks/GuardContext';
import { UserContext } from '../../hooks/UserContext';
import { adminApi } from '../../lib/api';
import PageAccountTimeline from './index';

jest.mock('../../lib/api', () => ({
  adminApi: {
    getAccountByEmail: jest.fn(),
    getEmailsLike: jest.fn().mockResolvedValue([]),
    getPhonesLike: jest.fn().mockResolvedValue([]),
  },
}));

const EMAIL = 'user@example.com';
const NOW = 1798500000000;

const ACCOUNT: Account = {
  uid: 'ca1c61239f2448b2af618f0b50226cde',
  email: EMAIL,
  emailVerified: true,
  createdAt: NOW,
  emails: [{ email: EMAIL, isVerified: true, isPrimary: true, createdAt: NOW }],
  emailBounces: [],
  totp: [],
  recoveryKeys: [],
  securityEvents: [],
  attachedClients: [],
  subscriptions: [],
  linkedAccounts: [],
  accountEvents: [],
  carts: [],
  backupCodes: [],
  recoveryPhone: [],
  passkeys: [],
  accountAuthorizations: [],
  relay: { status: 'none' },
};

const renderAndSearch = async (
  account: Partial<Account>,
  group = AdminPanelGroup.SupportAgentProd
) => {
  jest
    .mocked(adminApi.getAccountByEmail)
    .mockResolvedValue([{ ...ACCOUNT, ...account }]);
  const guard = new AdminPanelGuard(GuardEnv.Prod);
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <GuardContext.Provider value={{ guard, setGuard: () => {} }}>
        <UserContext.Provider
          value={{
            user: { email: 'admin@example.com', group: guard.getGroup(group) },
            setUser: () => {},
          }}
        >
          <PageAccountTimeline />
        </UserContext.Provider>
      </GuardContext.Provider>
    </MemoryRouter>
  );
  await user.type(screen.getByRole('searchbox'), EMAIL);
  await user.click(screen.getByRole('button', { name: 'search icon' }));
  await screen.findByRole('complementary', { name: 'Account now' });
  return user;
};

const logins = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    name: 'account.login',
    createdAt: NOW - i,
    ipAddr: '192.0.2.1',
  }));

describe('PageAccountTimeline', () => {
  it('shows only the failed events after a click on Failures', async () => {
    const user = await renderAndSearch({
      securityEvents: [
        { name: 'account.login', createdAt: NOW },
        { name: 'account.login.failure', createdAt: NOW - 1 },
      ],
    });

    await user.click(screen.getByRole('button', { name: 'Failures' }));

    expect(screen.getByText('Failed to sign in')).toBeInTheDocument();
    expect(screen.queryByText('Signed in')).not.toBeInTheDocument();
  });

  it('counts only the filtered events for each network', async () => {
    const user = await renderAndSearch({
      securityEvents: [
        ...logins(2),
        {
          name: 'account.login.failure',
          createdAt: NOW - 9,
          ipAddr: '192.0.2.1',
        },
      ],
    });
    expect(screen.getByTitle('192.0.2.1').parentElement).toHaveTextContent(
      '3 events'
    );

    await user.click(screen.getByRole('button', { name: 'Failures' }));
    expect(screen.getByTitle('192.0.2.1').parentElement).toHaveTextContent(
      /1 event$/
    );

    await user.click(screen.getByRole('button', { name: 'Emails' }));
    expect(screen.queryByTitle('192.0.2.1')).not.toBeInTheDocument();
  });

  it('shows 50 events, then the rest on request', async () => {
    const user = await renderAndSearch({ securityEvents: logins(60) });
    expect(screen.getAllByText('Signed in')).toHaveLength(50);

    await user.click(screen.getByRole('button', { name: 'Show 10 more' }));

    expect(screen.getAllByText('Signed in')).toHaveLength(60);
  });

  it('says that an account without history has no events', async () => {
    await renderAndSearch({});
    expect(screen.getByRole('status')).toHaveTextContent('No events to show.');
  });

  it('shows the fraud risk band with its total points', async () => {
    await renderAndSearch({
      riskBand: {
        band: 'medium',
        computedAt: NOW,
        breakdown: [
          { key: 'a', points: 20, source: 'ip', time: '2026-12-19T10:00:00Z' },
          { key: 'b', points: 15, source: 'ip', time: '2026-12-19T10:00:00Z' },
        ],
        overriddenAt: null,
        overrideBy: null,
      } as Account['riskBand'],
    });
    expect(
      screen.getByRole('region', { name: 'Fraud risk' })
    ).toHaveTextContent('medium, 35 points');
  });

  it('hides the fraud risk when the API does not return it', async () => {
    await renderAndSearch({});
    expect(
      screen.queryByRole('region', { name: 'Fraud risk' })
    ).not.toBeInTheDocument();
  });

  it('finds the bounce of an address that has capital letters', async () => {
    await renderAndSearch({
      emails: [{ ...ACCOUNT.emails[0], email: 'User@Example.com' }],
      emailBounces: [
        {
          email: EMAIL,
          templateName: 'verifyLoginCode',
          bounceType: 'Permanent',
          bounceSubType: 'General',
          createdAt: NOW,
        },
      ],
    });
    expect(
      screen.getByText('Primary, Confirmed, Bounced: Permanent')
    ).toBeInTheDocument();
  });

  it.each([
    ['Not confirmed', { enabled: true }],
    ['Disabled', { enabled: false, verifiedAt: NOW }],
  ])('shows a recovery key as "%s"', async (text, key) => {
    await renderAndSearch({ recoveryKeys: [{ createdAt: NOW, ...key }] });
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  const AUTHORIZATION = {
    service: 'smartwindow',
    scope: 'profile',
    clientId: '5882386c6d801776',
    firstAuthorizedTosAt: NOW,
    lastAuthorizedTosAt: NOW,
    deauthorizedAt: null,
  };
  const GUARDED = ['Signed in now', 'Relay', 'smartwindow'];

  it('shows sessions, Relay and authorizations to a support agent', async () => {
    await renderAndSearch({ accountAuthorizations: [AUTHORIZATION] });
    expect(GUARDED.filter((text) => screen.queryByText(text))).toEqual(GUARDED);
  });

  it('hides sessions, Relay and authorizations from a role without access', async () => {
    await renderAndSearch(
      { accountAuthorizations: [AUTHORIZATION] },
      AdminPanelGroup.None
    );
    expect(GUARDED.filter((text) => screen.queryByText(text))).toEqual([]);
  });
});
