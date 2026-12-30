/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Account, AccountProps } from './index';
import {
  GuardEnv,
  AdminPanelFeature,
  AdminPanelGroup,
  AdminPanelGuard,
} from '@fxa/shared/guards';
import { IClientConfig } from '../../../../interfaces';
import { mockConfigBuilder } from '../../../lib/config';
import { adminApi } from '../../../lib/api';

const mockGuard = new AdminPanelGuard(GuardEnv.Prod);
const mockGroup = mockGuard.getGroup(AdminPanelGroup.SupportAgentProd);

export const mockConfig: IClientConfig = mockConfigBuilder({
  user: {
    email: 'test@mozilla.com',
    group: mockGroup,
  },
});

jest.mock('../../../hooks/UserContext.ts', () => ({
  useUserContext: () => {
    const ctx = {
      guard: mockGuard,
      user: mockConfig.user,
      setUser: () => {},
    };
    return ctx;
  },
}));

jest.mock('../../../lib/api', () => ({
  adminApi: {
    editLocale: jest.fn(),
    unlinkAccount: jest.fn(),
    clearEmailBounce: jest.fn(),
    removePasskey: jest.fn(),
    removePasskeyWrap: jest.fn(),
    recordSecurityEvent: jest.fn().mockResolvedValue(true),
  },
}));

let accountResponse: AccountProps = {
  uid: 'ca1c61239f2448b2af618f0b50226cde',
  email: 'hey@happy.com',
  emailVerified: true,
  locale: 'en-US',
  emails: [
    {
      email: 'hey@happy.com',
      isVerified: true,
      isPrimary: true,
      createdAt: 1589467100316,
    },
  ],
  createdAt: 1589467100316,
  disabledAt: undefined,
  lockedAt: undefined,
  verifierSetAt: 1589467100316,
  emailBounces: [
    {
      bounceSubType: 'NoEmail',
      bounceType: 'Permanent',
      createdAt: 556061927,
      diagnosticCode: '',
      email: 'bloop@mozilla.com',
      templateName: 'subscriptionsPaymentProviderCancelled',
    },
  ],
  carts: [],
  onCleared() {},
  query: 'hey@happy.com',
  totp: [
    {
      verified: true,
      enabled: true,
      createdAt: 1589467100316,
    },
  ],
  backupCodes: [
    {
      hasBackupCodes: true,
      count: 3,
    },
  ],
  recoveryPhone: [
    {
      exists: true,
      lastFourDigits: '7890',
    },
  ],
  recoveryKeys: [
    {
      createdAt: 1589467100316,
      verifiedAt: 1589467100316,
      enabled: true,
    },
  ],
  attachedClients: [],
  securityEvents: [],
  subscriptions: [],
  linkedAccounts: [],
  accountEvents: [],
  passkeys: [],
  accountAuthorizations: [],
  relay: { status: 'none' },
};

it('renders without imploding', () => {
  const { getByTestId } = render(<Account {...accountResponse} />);

  expect(getByTestId('account-section')).toBeInTheDocument();
});

it('displays the account', async () => {
  const { getByTestId } = render(<Account {...accountResponse} />);

  expect(getByTestId('account-section')).toBeInTheDocument();
  expect(getByTestId('sign-up-email')).toHaveTextContent(accountResponse.email);
  expect(getByTestId('primary-verified')).toHaveTextContent('Yes');
  expect(getByTestId('primary-email')).toHaveTextContent(
    accountResponse.emails![0].email
  );
  expect(getByTestId('account-uid')).toHaveTextContent(accountResponse.uid);
  expect(getByTestId('account-created-at')).toHaveTextContent(
    accountResponse.createdAt.toString()
  );

  expect(getByTestId('account-locale')).toHaveTextContent(
    accountResponse.locale!
  );
});

it('displays when account is disabled', async () => {
  const disabledAccount = {
    ...accountResponse,
    disabledAt: accountResponse.createdAt + 1000 * 60 * 60,
  };
  const { getByTestId } = render(<Account {...disabledAccount} />);

  expect(getByTestId('account-disabled-at')).toHaveTextContent(
    (disabledAccount.disabledAt || '').toString()
  );
});

it('displays when account is locked', async () => {
  const lockedAccount = {
    ...accountResponse,
    lockedAt: accountResponse.createdAt + 1000 * 60 * 60,
  };
  const { getByTestId } = render(<Account {...lockedAccount} />);

  expect(getByTestId('account-locked-at')).toHaveTextContent(
    (lockedAccount.lockedAt || '').toString()
  );
});

it('displays when account password is not set', async () => {
  const lockedAccount = {
    ...accountResponse,
    verifierSetAt: 0,
  };
  const { getByTestId } = render(<Account {...lockedAccount} />);

  expect(getByTestId('account-password-set')).toHaveTextContent('No');
});

it('displays when account password is set', async () => {
  const lockedAccount = {
    ...accountResponse,
    verifierSetAt: 1589467100316,
  };
  const { getByTestId } = render(<Account {...lockedAccount} />);

  expect(getByTestId('account-password-set')).toHaveTextContent('Yes');
});

it('displays the unconfirmed account', async () => {
  accountResponse.emails![0].isVerified = false;
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('primary-verified')).toHaveTextContent('No');
});

it('displays the bounce type description', async () => {
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('bounce-description')).toBeInTheDocument();
});

it('displays the totp status', async () => {
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('totp-created-at')).toBeInTheDocument();
  expect(getByTestId('totp-verified')).toBeInTheDocument();
  expect(getByTestId('totp-enabled')).toBeInTheDocument();
});

it('displays the backup codes status', async () => {
  const { getByRole, getByTestId, getByText } = render(
    <Account {...accountResponse} />
  );
  expect(
    getByRole('heading', { name: /2fa recovery methods/i })
  ).toBeInTheDocument();
  expect(getByText('Backup codes')).toBeInTheDocument();
  expect(getByTestId('backup-codes-exists')).toBeInTheDocument();
  expect(getByTestId('backup-codes-count')).toBeInTheDocument();
});

it('displays the recovery phone status', async () => {
  const { getByRole, getByTestId, getByText } = render(
    <Account {...accountResponse} />
  );
  expect(
    getByRole('heading', { name: /2fa recovery methods/i })
  ).toBeInTheDocument();
  expect(getByText('Recovery phone')).toBeInTheDocument();
  expect(getByTestId('recovery-phone-exists')).toBeInTheDocument();
  expect(getByTestId('recovery-phone-number')).toBeInTheDocument();
});

it('displays the account recovery key status', async () => {
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('recovery-keys-created-at')).toBeInTheDocument();
  expect(getByTestId('recovery-keys-verified')).toBeInTheDocument();
  expect(getByTestId('recovery-keys-enabled')).toBeInTheDocument();
});

it('hides fraud risk when the server sends no riskBand', () => {
  render(<Account {...accountResponse} />);
  expect(screen.queryByText('Fraud Risk')).not.toBeInTheDocument();
});

it('shows no risk signals when riskBand is null', () => {
  render(<Account {...accountResponse} riskBand={null} />);
  expect(screen.getByText('No risk signals.')).toBeInTheDocument();
});

it('shows "no passkeys" message when passkeys list is empty', () => {
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('passkeys-none')).toBeInTheDocument();
});

it('displays passkeys with authenticator name', () => {
  const withPasskeys = {
    ...accountResponse,
    passkeys: [
      {
        name: 'iPhone Face ID',
        credentialId: 'aphonecredentialid',
        createdAt: 1589467100316,
        lastUsedAt: null,
        aaguid: '00000000-0000-0000-0000-000000000000',
        authenticatorName: undefined,
        backupState: true,
        prfEnabled: false,
        hasPasswordlessSync: false,
        passwordlessSyncStale: false,
      },
      {
        name: 'YubiKey 5',
        credentialId: 'ayubikeycredentialid',
        createdAt: 1589467200000,
        lastUsedAt: 1700000000000,
        aaguid: 'fa2b99dc-9e39-4257-8f92-4a30d23c4118',
        authenticatorName: 'YubiKey 5 Series with NFC',
        backupState: false,
        prfEnabled: true,
        hasPasswordlessSync: true,
        passwordlessSyncStale: false,
      },
    ],
  };
  const { getAllByTestId, getByRole } = render(<Account {...withPasskeys} />);

  expect(getByRole('region', { name: 'Passkeys' })).toHaveAttribute(
    'tabindex',
    '0'
  );
  const authenticators = getAllByTestId('passkey-authenticator-name');
  expect(authenticators[0]).toHaveTextContent('Unknown');
  expect(authenticators[1]).toHaveTextContent('YubiKey 5 Series with NFC');
});

it('displays passkeys with never-used date', () => {
  const withPasskey = {
    ...accountResponse,
    passkeys: [
      {
        name: 'iPhone Face ID',
        credentialId: 'aphonecredentialid',
        createdAt: 1589467100316,
        lastUsedAt: null,
        aaguid: '00000000-0000-0000-0000-000000000000',
        authenticatorName: undefined,
        backupState: true,
        prfEnabled: false,
        hasPasswordlessSync: false,
        passwordlessSyncStale: false,
      },
    ],
  };
  const { getByTestId } = render(<Account {...withPasskey} />);

  expect(getByTestId('passkey-last-used-at')).toHaveTextContent('Never');
});

it('displays passkeys with last-used date', () => {
  const withPasskey = {
    ...accountResponse,
    passkeys: [
      {
        name: 'YubiKey 5',
        credentialId: 'ayubikeycredentialid',
        createdAt: 1589467200000,
        lastUsedAt: 1700000000000,
        aaguid: 'fa2b99dc-9e39-4257-8f92-4a30d23c4118',
        authenticatorName: 'YubiKey 5 Series with NFC',
        backupState: false,
        prfEnabled: true,
        hasPasswordlessSync: true,
        passwordlessSyncStale: false,
      },
    ],
  };
  const { getByTestId } = render(<Account {...withPasskey} />);

  expect(getByTestId('passkey-last-used-at')).toHaveTextContent('2023-11');
});

const passkeyFixture = {
  name: 'iPhone Face ID',
  credentialId: 'aphonecredentialid',
  createdAt: 1589467100316,
  lastUsedAt: null,
  aaguid: '00000000-0000-0000-0000-000000000000',
  authenticatorName: undefined,
  backupState: true,
  prfEnabled: false,
  hasPasswordlessSync: false,
  passwordlessSyncStale: false,
};

it('shows the passwordless sync column for passkeys with and without a wrap', () => {
  render(
    <Account
      {...{
        ...accountResponse,
        passkeys: [
          passkeyFixture,
          {
            ...passkeyFixture,
            credentialId: 'awrappedcredentialid',
            prfEnabled: true,
            hasPasswordlessSync: true,
            passwordlessSyncStale: false,
          },
        ],
      }}
    />
  );

  const cells = screen.getAllByTestId('passkey-passwordless-sync');
  expect(cells[0]).toHaveTextContent('No');
  expect(cells[1]).toHaveTextContent('Yes');
});

it('shows a stale indicator with an explanation when the wrap predates a key change', () => {
  render(
    <Account
      {...{
        ...accountResponse,
        passkeys: [
          {
            ...passkeyFixture,
            hasPasswordlessSync: true,
            passwordlessSyncStale: true,
          },
        ],
      }}
    />
  );

  const cell = screen.getByTestId('passkey-passwordless-sync');
  expect(cell).toHaveTextContent('Stale');
  expect(cell.querySelector('[title]')).toHaveAttribute(
    'title',
    expect.stringContaining('keys changed')
  );
});

it('still offers Remove sync for a stale wrap', () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  try {
    render(
      <Account
        {...{
          ...accountResponse,
          passkeys: [
            {
              ...passkeyFixture,
              hasPasswordlessSync: true,
              passwordlessSyncStale: true,
            },
          ],
        }}
      />
    );

    expect(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey iPhone Face ID',
      })
    ).toBeInTheDocument();
  } finally {
    allowSpy.mockRestore();
  }
});

it('hides the passkey action explanations from a support agent', () => {
  render(<Account {...{ ...accountResponse, passkeys: [passkeyFixture] }} />);

  expect(screen.queryByTestId('passkeys-note')).not.toBeInTheDocument();
});

it('shows the passkey action explanations to an admin', () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  try {
    render(<Account {...{ ...accountResponse, passkeys: [passkeyFixture] }} />);

    expect(screen.getByTestId('passkeys-note')).toBeInTheDocument();
  } finally {
    allowSpy.mockRestore();
  }
});

it('does not render a per-passkey remove button for a support agent', () => {
  // The default mocked user is a support agent; RemovePasskeys is Admin-only.
  render(<Account {...{ ...accountResponse, passkeys: [passkeyFixture] }} />);

  expect(
    screen.queryByRole('button', { name: /remove passkey/i })
  ).not.toBeInTheDocument();
});

it('removes a single passkey by credentialId when an admin confirms', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskey as jest.Mock).mockResolvedValue(true);
  // recordSecurityEvent is fire-and-forget (.catch); it must return a promise.
  (adminApi.recordSecurityEvent as jest.Mock).mockResolvedValue(true);
  const onCleared = jest.fn();

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{ ...accountResponse, onCleared, passkeys: [passkeyFixture] }}
      />
    );

    await user.click(
      screen.getByRole('button', { name: 'Remove passkey iPhone Face ID' })
    );

    expect(confirmSpy).toHaveBeenCalledWith(
      'Remove the passkey "iPhone Face ID" for "hey@happy.com"? This also removes its passwordless sync access. This cannot be undone.'
    );

    await waitFor(() => {
      expect(adminApi.removePasskey).toHaveBeenCalledWith(
        accountResponse.uid,
        'aphonecredentialid'
      );
      expect(adminApi.recordSecurityEvent).toHaveBeenCalledWith(
        accountResponse.uid,
        'account.passkey.removed'
      );
      expect(alertSpy).toHaveBeenCalledWith('The passkey has been removed.');
      expect(onCleared).toHaveBeenCalled();
    });
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

it('does not record the event or clear when no passkey was removed', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskey as jest.Mock).mockResolvedValue(false);
  const onCleared = jest.fn();

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{ ...accountResponse, onCleared, passkeys: [passkeyFixture] }}
      />
    );

    await user.click(
      screen.getByRole('button', { name: 'Remove passkey iPhone Face ID' })
    );

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('No passkey was removed.');
    });
    expect(adminApi.recordSecurityEvent).not.toHaveBeenCalled();
    expect(onCleared).not.toHaveBeenCalled();
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

describe('unlinking a linked account', () => {
  const linkedAccounts = [
    {
      uid: accountResponse.uid,
      authAt: 1589467100316,
      providerId: 3,
      enabled: true,
    },
  ];
  let confirmSpy: jest.SpyInstance;
  let alertSpy: jest.SpyInstance;

  beforeEach(() => {
    confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
    alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  });

  it('unlinks the provider of the row', async () => {
    (adminApi.unlinkAccount as jest.Mock).mockResolvedValue(true);
    const onCleared = jest.fn();
    const user = userEvent.setup();
    render(<Account {...{ ...accountResponse, onCleared, linkedAccounts }} />);

    await user.click(screen.getByRole('button', { name: 'Unlink' }));

    await waitFor(() => {
      expect(adminApi.unlinkAccount).toHaveBeenCalledWith(
        accountResponse.uid,
        3
      );
      expect(alertSpy).toHaveBeenCalledWith(
        'The linked account has been removed.'
      );
      expect(onCleared).toHaveBeenCalled();
    });
  });

  it('renders a row per link without duplicate keys', () => {
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      render(
        <Account
          {...{
            ...accountResponse,
            onCleared: jest.fn(),
            linkedAccounts: [
              { ...linkedAccounts[0], providerId: 1 },
              ...linkedAccounts,
              { ...linkedAccounts[0], authAt: 1589467200316 },
            ],
          }}
        />
      );

      expect(screen.getAllByRole('button', { name: 'Unlink' })).toHaveLength(3);
      expect(JSON.stringify(consoleErrorSpy.mock.calls)).not.toContain(
        'same key'
      );
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('says so when no linked account was removed', async () => {
    (adminApi.unlinkAccount as jest.Mock).mockResolvedValue(false);
    const onCleared = jest.fn();
    const user = userEvent.setup();
    render(<Account {...{ ...accountResponse, onCleared, linkedAccounts }} />);

    await user.click(screen.getByRole('button', { name: 'Unlink' }));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('No linked account was removed.');
    });
    expect(onCleared).not.toHaveBeenCalled();
  });
});

it('targets the clicked passkey by its own credentialId with multiple passkeys', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskey as jest.Mock).mockResolvedValue(true);
  (adminApi.recordSecurityEvent as jest.Mock).mockResolvedValue(true);

  const secondPasskey = {
    ...passkeyFixture,
    name: 'YubiKey 5',
    credentialId: 'ayubikeycredentialid',
  };

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{ ...accountResponse, passkeys: [passkeyFixture, secondPasskey] }}
      />
    );

    expect(
      screen.getAllByRole('button', { name: /remove passkey/i })
    ).toHaveLength(2);

    await user.click(
      screen.getByRole('button', { name: 'Remove passkey YubiKey 5' })
    );

    await waitFor(() => {
      expect(adminApi.removePasskey).toHaveBeenCalledWith(
        accountResponse.uid,
        'ayubikeycredentialid'
      );
    });
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

it('displays secondary emails', async () => {
  accountResponse.emails!.push({
    email: 'secondary@example.com',
    isVerified: false,
    isPrimary: false,
    createdAt: 1589467100316,
  });

  const { getByTestId } = render(<Account {...accountResponse} />);

  expect(getByTestId('secondary-section')).toBeInTheDocument();
  expect(getByTestId('secondary-email')).toHaveTextContent(
    'secondary@example.com'
  );
  expect(getByTestId('secondary-verified')).toHaveTextContent('No');
});

it('displays the locale', async () => {
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('account-locale')).toHaveTextContent('en-US');
  expect(getByTestId('edit-account-locale')).toBeInTheDocument();
});

it('shows "no authorizations" message when authorizations list is empty', () => {
  const { getByTestId } = render(<Account {...accountResponse} />);
  expect(getByTestId('account-authorizations-none')).toBeInTheDocument();
});

it('collapses authorized browser services until the summary is clicked', async () => {
  const withAuthorizations = {
    ...accountResponse,
    accountAuthorizations: [
      {
        service: 'sync',
        scope: 'https://identity.mozilla.com/apps/oldsync',
        clientId: '5882386c6d801776',
        firstAuthorizedTosAt: 1589467100316,
        lastAuthorizedTosAt: 1589467100316,
        deauthorizedAt: null,
      },
      {
        service: 'relay',
        scope: 'https://identity.mozilla.com/apps/relay',
        clientId: '9ebfe2c2f9ea3c58',
        firstAuthorizedTosAt: 1589467200000,
        lastAuthorizedTosAt: 1589467200000,
        deauthorizedAt: null,
      },
    ],
  };
  const user = userEvent.setup();
  const { getByRole } = render(<Account {...withAuthorizations} />);

  const sync = getByRole('cell', { name: 'sync' });
  expect(getByRole('cell', { name: 'relay' })).toBeInTheDocument();
  expect(sync).not.toBeVisible();

  await user.click(
    getByRole('heading', { name: /authorized browser services/i })
  );

  expect(sync).toBeVisible();
});

it('notes the date from which Sync authorization rows are accurate', () => {
  render(<Account {...accountResponse} />);
  expect(screen.getByText(/on or after Aug 19, 2026/)).toBeInTheDocument();
});

it('displays key-stretch-version', async () => {
  const lockedAccount = {
    ...accountResponse,
    verifierSetAt: 0,
  };
  const { getByTestId } = render(<Account {...lockedAccount} />);

  expect(getByTestId('key-stretch-version')).toBeInTheDocument();
});

describe('account history', () => {
  const buildSecurityEvents = (count: number) =>
    Array.from({ length: count }, (_, index) => ({
      uid: accountResponse.uid,
      name: `event-${index}`,
      createdAt: 1589467100316 + index,
      ipAddr: '127.0.0.1',
      additionalInfo: '',
      verified: true,
    }));

  it('shows a message when there are no events', () => {
    const { getByTestId } = render(
      <Account {...accountResponse} securityEvents={[]} />
    );

    expect(getByTestId('account-security-events')).toHaveTextContent(
      "This account doesn't have any account history."
    );
  });

  it('gives the scroll region a keyboard focus target', () => {
    const { getByRole } = render(
      <Account {...accountResponse} securityEvents={buildSecurityEvents(1)} />
    );

    expect(getByRole('region', { name: 'Account History' })).toHaveAttribute(
      'tabindex',
      '0'
    );
  });

  it('shows the first ten events and hides the rest', () => {
    const { getByText, queryByText } = render(
      <Account {...accountResponse} securityEvents={buildSecurityEvents(25)} />
    );

    expect(getByText('event-0')).toBeInTheDocument();
    expect(getByText('event-9')).toBeInTheDocument();
    expect(queryByText('event-10')).not.toBeInTheDocument();
  });

  it('shows the remaining events when "Show more" is clicked', async () => {
    const user = userEvent.setup();
    const { getByRole, getByText, queryByRole } = render(
      <Account {...accountResponse} securityEvents={buildSecurityEvents(25)} />
    );

    await user.click(getByRole('button', { name: 'Show more' }));

    expect(getByText('event-24')).toBeInTheDocument();
    expect(
      queryByRole('button', { name: 'Show more' })
    ).not.toBeInTheDocument();
  });

  it('hides "Show more" when there are ten or fewer events', () => {
    const { getByText, queryByRole } = render(
      <Account {...accountResponse} securityEvents={buildSecurityEvents(10)} />
    );

    expect(getByText('event-9')).toBeInTheDocument();
    expect(
      queryByRole('button', { name: 'Show more' })
    ).not.toBeInTheDocument();
  });

  const renderWithAdditionalInfo = (additionalInfo?: string) => {
    const [securityEvent] = buildSecurityEvents(1);
    return render(
      <Account
        {...accountResponse}
        securityEvents={[{ ...securityEvent, additionalInfo }]}
      />
    );
  };

  it('indents valid JSON additional info', () => {
    const { container } = renderWithAdditionalInfo(
      '{"userAgent":"Firefox","location":{"city":"Toronto"}}'
    );

    expect(container.querySelector('pre')?.textContent).toBe(
      '{\n  "userAgent": "Firefox",\n  "location": {\n    "city": "Toronto"\n  }\n}'
    );
  });

  it('shows the original string when additional info is not JSON', () => {
    const { container } = renderWithAdditionalInfo('not json at all');

    expect(container.querySelector('pre')?.textContent).toBe('not json at all');
  });

  it('shows nothing when there is no additional info', () => {
    const { container, getByText } = renderWithAdditionalInfo(undefined);

    expect(container.querySelector('pre')).toBeNull();
    // The empty cell must stay, or the row loses a column.
    expect(
      getByText('event-0').closest('tr')?.querySelectorAll('td')
    ).toHaveLength(5);
  });

  // The column sits between IP and Additional Info.
  const VERIFIED_CELL_INDEX = 3;

  const renderVerifiedCell = (verified?: boolean | null) => {
    const [securityEvent] = buildSecurityEvents(1);
    const { getByText } = render(
      <Account
        {...accountResponse}
        securityEvents={[{ ...securityEvent, verified }]}
      />
    );
    return getByText('event-0').closest('tr')?.querySelectorAll('td')[
      VERIFIED_CELL_INDEX
    ];
  };

  it('explains the verified column once the help is opened', async () => {
    const user = userEvent.setup();
    const { getByText } = render(
      <Account {...accountResponse} securityEvents={buildSecurityEvents(1)} />
    );
    const explanation = getByText(
      /already deleted when the event was recorded/
    );

    expect(explanation).not.toBeVisible();

    await user.click(getByText('What does Verified mean?'));

    expect(explanation).toBeVisible();
    expect(getByText(/still needs verification/)).toBeVisible();
    expect(getByText(/legacy row/)).toBeVisible();
  });

  it('labels the verified column', () => {
    const { getByRole } = render(
      <Account {...accountResponse} securityEvents={buildSecurityEvents(1)} />
    );

    expect(getByRole('columnheader', { name: 'Verified' })).toBeInTheDocument();
  });

  it.each([
    { verified: true, expected: 'Yes' },
    { verified: false, expected: 'No' },
    { verified: undefined, expected: '\u2014' },
    { verified: null, expected: '\u2014' },
  ])('shows $expected when verified is $verified', ({ verified, expected }) => {
    expect(renderVerifiedCell(verified)).toHaveTextContent(expected);
  });
});

const wrappedPasskeyFixture = {
  ...passkeyFixture,
  credentialId: 'awrappedcredentialid',
  prfEnabled: true,
  hasPasswordlessSync: true,
  passwordlessSyncStale: false,
};

it('does not render a remove passwordless sync button for a support agent', () => {
  render(
    <Account {...{ ...accountResponse, passkeys: [wrappedPasskeyFixture] }} />
  );

  expect(
    screen.queryByRole('button', { name: /remove passwordless sync/i })
  ).not.toBeInTheDocument();
});

it('does not render a remove passwordless sync button when the passkey has no wrap', () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  try {
    render(<Account {...{ ...accountResponse, passkeys: [passkeyFixture] }} />);

    expect(
      screen.queryByRole('button', { name: /remove passwordless sync/i })
    ).not.toBeInTheDocument();
  } finally {
    allowSpy.mockRestore();
  }
});

it('removes the wrap but not the passkey when an admin confirms', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskeyWrap as jest.Mock).mockResolvedValue(true);
  const onCleared = jest.fn();

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{
          ...accountResponse,
          onCleared,
          passkeys: [wrappedPasskeyFixture],
        }}
      />
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey iPhone Face ID',
      })
    );

    expect(confirmSpy).toHaveBeenCalledWith(
      'Remove passwordless sync for the passkey "iPhone Face ID" on "hey@happy.com"? The passkey stays and still signs in; the user will need their password to unlock sync.'
    );

    await waitFor(() => {
      expect(adminApi.removePasskeyWrap).toHaveBeenCalledWith(
        accountResponse.uid,
        'awrappedcredentialid'
      );
      expect(alertSpy).toHaveBeenCalledWith(
        'Passwordless sync has been removed for this passkey.'
      );
      expect(onCleared).toHaveBeenCalled();
    });
    expect(adminApi.removePasskey).not.toHaveBeenCalled();
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

it('does nothing when the admin cancels the passwordless sync removal', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(false);

  try {
    const user = userEvent.setup();
    render(
      <Account {...{ ...accountResponse, passkeys: [wrappedPasskeyFixture] }} />
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey iPhone Face ID',
      })
    );

    expect(adminApi.removePasskeyWrap).not.toHaveBeenCalled();
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
  }
});

it('does not clear when no wrap was removed', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskeyWrap as jest.Mock).mockResolvedValue(false);
  const onCleared = jest.fn();

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{
          ...accountResponse,
          onCleared,
          passkeys: [wrappedPasskeyFixture],
        }}
      />
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey iPhone Face ID',
      })
    );

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(
        'This passkey has no passwordless sync to remove.'
      );
    });
    expect(onCleared).not.toHaveBeenCalled();
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

it('targets the clicked passkey wrap by its own credentialId with multiple passkeys', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskeyWrap as jest.Mock).mockResolvedValue(true);

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{
          ...accountResponse,
          passkeys: [
            wrappedPasskeyFixture,
            {
              ...wrappedPasskeyFixture,
              name: 'YubiKey 5',
              credentialId: 'ayubikeycredentialid',
            },
          ],
        }}
      />
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey YubiKey 5',
      })
    );

    await waitFor(() => {
      expect(adminApi.removePasskeyWrap).toHaveBeenCalledWith(
        accountResponse.uid,
        'ayubikeycredentialid'
      );
    });
    expect(adminApi.removePasskeyWrap).toHaveBeenCalledTimes(1);
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

it('alerts and does not clear when the passwordless sync removal fails', async () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockReturnValue(true);
  const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
  const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
  (adminApi.removePasskeyWrap as jest.Mock).mockRejectedValue(
    new Error('boom')
  );
  const onCleared = jest.fn();

  try {
    const user = userEvent.setup();
    render(
      <Account
        {...{
          ...accountResponse,
          onCleared,
          passkeys: [wrappedPasskeyFixture],
        }}
      />
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey iPhone Face ID',
      })
    );

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(
        'Error removing passwordless sync.'
      );
    });
    expect(onCleared).not.toHaveBeenCalled();
  } finally {
    allowSpy.mockRestore();
    confirmSpy.mockRestore();
    alertSpy.mockRestore();
  }
});

it('hides Remove sync for an admin without the RemovePasskeyWrap feature', () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockImplementation(
      (feature) => feature !== AdminPanelFeature.RemovePasskeyWrap
    );
  try {
    render(
      <Account {...{ ...accountResponse, passkeys: [wrappedPasskeyFixture] }} />
    );

    expect(
      screen.getByRole('button', { name: 'Remove passkey iPhone Face ID' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /remove passwordless sync/i })
    ).not.toBeInTheDocument();
  } finally {
    allowSpy.mockRestore();
  }
});

it('hides Remove passkey for an admin without the RemovePasskeys feature', () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockImplementation(
      (feature) => feature !== AdminPanelFeature.RemovePasskeys
    );
  try {
    render(
      <Account {...{ ...accountResponse, passkeys: [wrappedPasskeyFixture] }} />
    );

    expect(
      screen.getByRole('button', {
        name: 'Remove passwordless sync for passkey iPhone Face ID',
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /remove passkey/i })
    ).not.toBeInTheDocument();
  } finally {
    allowSpy.mockRestore();
  }
});

it('shows the Relay details of the account', () => {
  render(
    <Account
      {...{
        ...accountResponse,
        relay: { status: 'found', tier: 'phone', totalMasks: 14 },
      }}
    />
  );

  expect(screen.getByRole('heading', { name: 'Relay' })).toBeInTheDocument();
  expect(screen.getByText('Relay Premium with phone')).toBeInTheDocument();
  expect(screen.getByText('14')).toBeInTheDocument();
});

it.each([null, undefined])('shows Relay as not enabled for %s', (relay) => {
  render(<Account {...({ ...accountResponse, relay } as AccountProps)} />);

  expect(screen.getByText('Relay lookup is not enabled.')).toBeInTheDocument();
});

it('hides the Relay section without the RelayAccountDetails feature', () => {
  const allowSpy = jest
    .spyOn(AdminPanelGuard.prototype, 'allow')
    .mockImplementation(
      (feature) => feature !== AdminPanelFeature.RelayAccountDetails
    );
  try {
    render(<Account {...accountResponse} />);

    expect(
      screen.queryByRole('heading', { name: 'Relay' })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Connected Services' })
    ).toBeInTheDocument();
  } finally {
    allowSpy.mockRestore();
  }
});
