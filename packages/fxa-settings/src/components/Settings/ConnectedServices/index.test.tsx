/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, fireEvent, screen } from '@testing-library/react';
import ConnectedServices, { sortAndFilterConnectedClients } from '.';
import { OAuthNativeClients } from '@fxa/accounts/oauth';
import { Account, AlertBarInfo, AppContext } from '../../../models';
import {
  renderWithRouter,
  mockAppContext,
  mockSettingsContext,
  mockSession,
} from 'fxa-settings/src/models/mocks';
import { logViewEvent } from '../../../lib/metrics';
import { isMobileDevice } from '../../../lib/utilities';
import { MOCK_SERVICES } from './mocks';
import { SettingsContext } from '../../../models/contexts/SettingsContext';

jest.mock('../../../lib/metrics', () => ({
  logViewEvent: jest.fn(),
}));

const SERVICES_NON_MOBILE = MOCK_SERVICES.filter((d) => !isMobileDevice(d));

const account = {
  attachedClients: MOCK_SERVICES,
  disconnectClient: jest.fn().mockResolvedValue(true),
} as unknown as Account;

const session = mockSession(true, false);

const alertBarInfo = {
  success: jest.fn(),
} as unknown as AlertBarInfo;

const getIconAndServiceLink = async (name: string, testId: string) => {
  const servicesList = MOCK_SERVICES.filter((item) => item.name === name);
  const account = {
    attachedClients: servicesList,
    disconnectClient: jest.fn().mockResolvedValue(true),
  } as unknown as Account;
  renderWithRouter(
    <AppContext.Provider value={mockAppContext({ account })}>
      <ConnectedServices />
    </AppContext.Provider>
  );

  return {
    icon: await screen.findByTestId(testId),
    link: screen.getByTestId('service-name'),
  };
};

const clickFirstSignOutButton = async () => {
  await act(async () => {
    const signOutButtons = await screen.findAllByTestId(
      'connected-service-sign-out'
    );
    fireEvent.click(signOutButtons[0]);
  });
};

const chooseRadioByLabel = async (label: string) => {
  await act(async () => {
    const radio = await screen.findByLabelText(label);
    fireEvent.click(radio);
  });
};

const clickConfirmDisconnectButton = async () => {
  await act(async () => {
    const confirmButton = await screen.findByTestId('modal-confirm');
    fireEvent.click(confirmButton);
  });
};

const expectDisconnectModalHeader = async () => {
  expect(
    screen.queryByTestId('connected-services-modal-header')
  ).toBeInTheDocument();
};

describe('Connected Services', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders "fresh load" <ConnectedServices/> with correct content', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );

    expect(await screen.findByText('Connected Services')).toBeTruthy();
    expect(screen.queryByTestId('connected-services-refresh')).toBeTruthy();
    expect(screen.queryByTestId('missing-items-link')).toBeTruthy();
  });

  it('disables refresh button during refresh and re-enables after completion', async () => {
    let resolveRefresh: () => void;
    const refreshPromise = new Promise<void>((resolve) => {
      resolveRefresh = resolve;
    });
    const accountWithRefresh = {
      ...account,
      refresh: jest.fn().mockReturnValue(refreshPromise),
    } as unknown as Account;

    renderWithRouter(
      <AppContext.Provider
        value={mockAppContext({ account: accountWithRefresh })}
      >
        <ConnectedServices />
      </AppContext.Provider>
    );

    const refreshButton = await screen.findByTestId(
      'connected-services-refresh'
    );
    expect(refreshButton).not.toBeDisabled();

    await act(async () => {
      fireEvent.click(refreshButton);
    });

    expect(refreshButton).toBeDisabled();
    expect(accountWithRefresh.refresh).toHaveBeenCalledWith('clients');

    await act(async () => {
      resolveRefresh!();
      await refreshPromise;
    });

    expect(refreshButton).not.toBeDisabled();
  });

  it('correctly filters and sorts our passed in services', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );

    // get the first service
    await screen.findAllByTestId('service-last-access').then((result) => {
      expect(result[0]).toHaveTextContent('a month ago');
    });

    // get the last service
    await screen.findAllByTestId('service-last-access').then((result) => {
      expect(result[result.length - 1]).toHaveTextContent('6 months ago');
    });

    const { sortedAndUniqueClients, groupedByName } =
      sortAndFilterConnectedClients(MOCK_SERVICES);

    expect(sortedAndUniqueClients.length).toEqual(14);

    expect(
      sortedAndUniqueClients.filter((item) => item.name === 'Mozilla Monitor')
        .length
    ).toEqual(1);
    expect(
      sortedAndUniqueClients.filter(
        (item) => item.name === 'Mozilla Monitor'
      )[0].lastAccessTime
    ).toEqual(1570736983000);
    expect(groupedByName['Mozilla Monitor'].length).toEqual(2);
  });

  it('should show the monitor icon and link', async () => {
    await getIconAndServiceLink('Mozilla Monitor', 'monitor-icon').then(
      (result) => {
        expect(result.icon).toBeTruthy();
        expect(result.link).toHaveAttribute(
          'href',
          'https://monitor.mozilla.org/'
        );
      }
    );
  });

  it('should show the lockwise icon and link', async () => {
    await getIconAndServiceLink('Firefox Lockwise', 'lockwise-icon').then(
      (result) => {
        expect(result.icon).toBeTruthy();
        expect(result.link).toHaveAttribute(
          'href',
          'https://www.mozilla.org/firefox/lockwise/'
        );
      }
    );
  });

  it('should show the mobile icon and link', async () => {
    await getIconAndServiceLink('A-C Logins Sync Sample', 'mobile-icon').then(
      (result) => {
        expect(result.icon).toBeTruthy();
      }
    );
  });

  it('should show the fpn icon and link', async () => {
    await getIconAndServiceLink('Firefox Private Network', 'fpn-icon').then(
      (result) => {
        expect(result.icon).toBeTruthy();
        expect(result.link).toHaveAttribute('href', 'https://vpn.mozilla.org/');
      }
    );
  });

  it('should show the Firefox Relay icon and link', async () => {
    await getIconAndServiceLink('Firefox Relay', 'relay-icon').then(
      (result) => {
        expect(result.icon).toBeTruthy();
        expect(result.link).toHaveAttribute(
          'href',
          'https://relay.firefox.com/'
        );
      }
    );
  });

  it('should show the Add-ons icon and link', async () => {
    await getIconAndServiceLink('Add-ons', 'addon-icon').then((result) => {
      expect(result.icon).toBeTruthy();
      expect(result.link).toHaveAttribute(
        'href',
        'https://addons.mozilla.org/'
      );
    });
  });

  it('should show the MDN Plus icon and link', async () => {
    await getIconAndServiceLink('MDN Plus', 'mdnplus-icon').then((result) => {
      expect(result.icon).toBeTruthy();
      expect(result.link).toHaveAttribute(
        'href',
        'https://developer.mozilla.org/'
      );
    });
  });

  it('should show the Mail preferences icon and link', async () => {
    await getIconAndServiceLink('Mozilla email preferences', 'mail-icon').then(
      (result) => {
        expect(result.icon).toBeTruthy();
        expect(result.link).toHaveAttribute(
          'href',
          'https://basket.mozilla.org/fxa/'
        );
      }
    );
  });

  it('should show the Pontoon icon and link', async () => {
    await getIconAndServiceLink('Pontoon', 'pontoon-icon').then((result) => {
      expect(result.icon).toBeTruthy();
      expect(result.link).toHaveAttribute(
        'href',
        'https://pontoon.mozilla.org/'
      );
    });
  });

  it('should show the default icon and no link for Pocket', async () => {
    await getIconAndServiceLink('Pocket', 'web-icon').then((result) => {
      expect(result.icon).toBeTruthy();
      expect(result.link).not.toHaveAttribute('href');
    });
  });

  it('should show the sync icon and link', async () => {
    await getIconAndServiceLink('Firefox Sync', 'sync-icon').then((result) => {
      expect(result.icon).toBeTruthy();
      expect(result.link).toHaveAttribute(
        'href',
        'https://support.mozilla.org/kb/how-do-i-set-sync-my-computer'
      );
    });
  });

  it('renders <ConnectAnotherDevicePromo/> when no mobile devices in list', async () => {
    const account = {
      attachedClients: SERVICES_NON_MOBILE,
      disconnectClient: jest.fn().mockResolvedValue(true),
    } as unknown as Account;
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );

    expect(
      await screen.findByTestId('connect-another-device-promo')
    ).toBeTruthy();
  });

  it('does not render <ConnectAnotherDevicePromo/> when mobile devices in list', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );

    expect(screen.queryByTestId('connect-another-device-promo')).toBeNull();
  });

  it('renders the sign out buttons', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );
    expect(
      await screen.findAllByTestId('connected-service-sign-out')
    ).toHaveLength(14);
  });

  it('renders proper modal when "sign out" is clicked', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account, session })}>
        <ConnectedServices />
      </AppContext.Provider>
    );
    await clickFirstSignOutButton();
    await expectDisconnectModalHeader();
  });

  it('renders "lost" modal when user has selected "lost" option and emits metrics events', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account, session })}>
        <ConnectedServices />
      </AppContext.Provider>
    );
    await clickFirstSignOutButton();
    await expectDisconnectModalHeader();
    await chooseRadioByLabel('Lost or stolen');
    await clickConfirmDisconnectButton();
    expect(screen.queryByTestId('lost-device-desc')).toBeInTheDocument();
    expect(account.disconnectClient).toHaveBeenCalledWith(
      expect.objectContaining({ deviceId: expect.any(String) }),
      'lost'
    );
    expect(logViewEvent).toHaveBeenCalledWith(
      'settings.clients.disconnect',
      'submit.lost'
    );
  });

  it('sends "no-reason" after a chosen reason is dismissed', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account, session })}>
        <ConnectedServices />
      </AppContext.Provider>
    );
    await clickFirstSignOutButton();
    await chooseRadioByLabel('Lost or stolen');
    fireEvent.click(screen.getByTitle('Close'));
    await clickFirstSignOutButton();
    await clickConfirmDisconnectButton();
    expect(account.disconnectClient).toHaveBeenCalledWith(
      expect.objectContaining({ deviceId: expect.any(String) }),
      'no-reason'
    );
  });

  it('shows the "lost" advice when the modal is dismissed while the disconnect is pending', async () => {
    let resolveDisconnect: (value: boolean) => void = () => {};
    const account = {
      attachedClients: MOCK_SERVICES,
      disconnectClient: jest.fn(
        () => new Promise((resolve) => (resolveDisconnect = resolve))
      ),
    } as unknown as Account;
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account, session })}>
        <ConnectedServices />
      </AppContext.Provider>
    );
    await clickFirstSignOutButton();
    await chooseRadioByLabel('Lost or stolen');
    await clickConfirmDisconnectButton();
    fireEvent.click(screen.getByTitle('Close'));
    await act(async () => resolveDisconnect(true));
    expect(
      screen.getByRole('heading', {
        name: 'Lost or stolen device disconnected',
      })
    ).toBeInTheDocument();
  });

  it('renders "suspicious" modal when user has selected "suspicious" option in survey modal and emits metrics events', async () => {
    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account, session })}>
        <ConnectedServices />
      </AppContext.Provider>
    );
    await clickFirstSignOutButton();
    await expectDisconnectModalHeader();
    await chooseRadioByLabel('Suspicious');
    await clickConfirmDisconnectButton();
    expect(screen.queryByTestId('suspicious-device-desc')).toBeInTheDocument();
    expect(logViewEvent).toHaveBeenCalledWith(
      'settings.clients.disconnect',
      'submit.suspicious'
    );
  });

  it('after a service is disconnected, removes the row from the UI, and emits metrics events', async () => {
    const account = {
      attachedClients: MOCK_SERVICES,
      disconnectClient: () => account.attachedClients.shift(),
    } as unknown as Account;

    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account, session })}>
        <SettingsContext.Provider value={mockSettingsContext({ alertBarInfo })}>
          <ConnectedServices />
        </SettingsContext.Provider>
      </AppContext.Provider>
    );
    const initialCount = (
      await screen.findAllByTestId('settings-connected-service')
    ).length;

    await clickFirstSignOutButton();
    await clickConfirmDisconnectButton();
    expect(logViewEvent).toHaveBeenCalledWith(
      'settings.clients.disconnect',
      'submit.no-reason'
    );
    expect(alertBarInfo.success).toHaveBeenCalledTimes(1);

    expect(
      await screen.findAllByTestId('settings-connected-service')
    ).toHaveLength(initialCount - 1);
  });

  it('on disconnect, removes all sessions for that service', async () => {
    const attachedClients = MOCK_SERVICES.filter(
      (service) => service.name === 'Mozilla Monitor'
    );
    const initialCount = attachedClients.length;
    // make sure there's at least two for test validity
    expect(initialCount).toBeGreaterThan(1);

    const account = {
      attachedClients,
      disconnectClient: () => account.attachedClients.shift(),
    } as unknown as Account;

    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <SettingsContext.Provider value={mockSettingsContext({ alertBarInfo })}>
          <ConnectedServices />
        </SettingsContext.Provider>
      </AppContext.Provider>
    );

    await clickFirstSignOutButton();
    expect(logViewEvent).toHaveBeenCalledWith(
      'settings.clients.disconnect',
      'submit.no-reason'
    );
    expect(alertBarInfo.success).toHaveBeenCalledTimes(1);

    // no services should show
    expect(screen.queryAllByTestId('settings-connected-service')).toHaveLength(
      0
    );
  });

  it('on disconnect, with empty client name', async () => {
    const attachedClients = [
      {
        clientId: 'a8c528140153d1c6',
        refreshTokenId:
          'f0b7dae0043cb07cdb0f1ff160367a0b3214a91f037621e892060d9a146f2d8e',
        name: undefined,
        createdTime: 1571412069000,
        lastAccessTime: 1571412069000,
        userAgent: '',
        os: null,
        location: {
          city: null,
          country: null,
          state: null,
          stateCode: null,
        },
        isCurrentSession: false,
        createdTimeFormatted: 'a month ago',
        lastAccessTimeFormatted: 'a month ago',
        approximateLastAccessTime: null,
        approximateLastAccessTimeFormatted: null,
      },
    ];

    const account = {
      attachedClients,
      disconnectClient: jest.fn().mockResolvedValue(true),
    } as unknown as Account;

    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );

    await clickFirstSignOutButton();
    expect(logViewEvent).toHaveBeenCalledWith(
      'settings.clients.disconnect',
      'submit.no-reason'
    );

    expect(account.disconnectClient).toHaveBeenCalledTimes(1);
    expect(account.disconnectClient).toHaveBeenCalledWith(
      expect.anything(),
      'no-reason'
    );
  });

  it('on disconnect, with more than one empty client name', async () => {
    const attachedClients = [
      {
        clientId: 'a8c528140153d1c6',
        refreshTokenId:
          'f0b7dae0043cb07cdb0f1ff160367a0b3214a91f037621e892060d9a146f2d8e',
        name: undefined,
        createdTime: 1571412069000,
        lastAccessTime: 1571412069000,
        userAgent: '',
        os: null,
        location: {
          city: null,
          country: null,
          state: null,
          stateCode: null,
        },
        isCurrentSession: false,
        createdTimeFormatted: 'a month ago',
        lastAccessTimeFormatted: 'a month ago',
        approximateLastAccessTime: null,
        approximateLastAccessTimeFormatted: null,
      },
      {
        clientId: 'a8c528140153d1c7',
        refreshTokenId:
          'f0b7dae0043cb07cdb0f1ff160367a0b3214a91f037621e892060d9a146f2d8d',
        name: undefined,
        createdTime: 1571412069000,
        lastAccessTime: 1571412069000,
        userAgent: '',
        os: null,
        location: {
          city: null,
          country: null,
          state: null,
          stateCode: null,
        },
        isCurrentSession: false,
        createdTimeFormatted: 'a month ago',
        lastAccessTimeFormatted: 'a month ago',
        approximateLastAccessTime: null,
        approximateLastAccessTimeFormatted: null,
      },
      {
        clientId: 'a8c528140153d1c8',
        refreshTokenId:
          'f0b7dae0043cb07cdb0f1ff160367a0b3214a91f037621e892060d9a146f2d8c',
        name: undefined,
        createdTime: 1571412069000,
        lastAccessTime: 1571412069000,
        userAgent: '',
        os: null,
        location: {
          city: null,
          country: null,
          state: null,
          stateCode: null,
        },
        isCurrentSession: false,
        createdTimeFormatted: 'a month ago',
        lastAccessTimeFormatted: 'a month ago',
        approximateLastAccessTime: null,
        approximateLastAccessTimeFormatted: null,
      },
    ];

    const account = {
      attachedClients,
      disconnectClient: jest.fn().mockResolvedValue(true),
    } as unknown as Account;

    renderWithRouter(
      <AppContext.Provider value={mockAppContext({ account })}>
        <ConnectedServices />
      </AppContext.Provider>
    );

    await clickFirstSignOutButton();
    expect(logViewEvent).toHaveBeenCalledWith(
      'settings.clients.disconnect',
      'submit.no-reason'
    );

    expect(account.disconnectClient).toHaveBeenCalledTimes(3);
  });

  describe('redirects to /signin when active session is signed out', () => {
    const mockWindowAssign = jest.fn();
    Object.defineProperty(window, 'location', {
      value: { origin: 'foo-bar', assign: mockWindowAssign },
    });

    it('with single service session', async () => {
      const attachedClients = MOCK_SERVICES;
      attachedClients[0].isCurrentSession = true;
      attachedClients[0].deviceId = null;

      const account = {
        attachedClients,
        disconnectClient: jest.fn().mockResolvedValue(true),
      } as unknown as Account;

      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <ConnectedServices />
        </AppContext.Provider>
      );
      await clickFirstSignOutButton();
      expect(mockWindowAssign).toHaveBeenCalledWith('foo-bar/signin');
    });

    it('with multiple service sessions', async () => {
      const attachedClients = MOCK_SERVICES.filter(
        (service) => service.name === 'Mozilla Monitor'
      );
      attachedClients[0].isCurrentSession = true;

      const account = {
        attachedClients,
        disconnectClient: jest.fn().mockResolvedValue(true),
      } as unknown as Account;

      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <ConnectedServices />
        </AppContext.Provider>
      );

      await clickFirstSignOutButton();
      expect(logViewEvent).toHaveBeenCalledWith(
        'settings.clients.disconnect',
        'submit.no-reason'
      );

      expect(mockWindowAssign).toHaveBeenCalledWith('foo-bar/signin');
    });
  });

  describe('connect a device button', () => {
    const renderWithButton = (showConnectDeviceButton: boolean) =>
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <ConnectedServices {...{ showConnectDeviceButton }} />
        </AppContext.Provider>
      );

    it('links to the pairing flow', async () => {
      renderWithButton(true);
      expect(
        await screen.findByRole('link', { name: 'Connect a device' })
      ).toHaveAttribute('href', '/pair');
    });

    it('does not render when showConnectDeviceButton is false', async () => {
      renderWithButton(false);
      await screen.findByTestId('settings-connected-services');
      expect(
        screen.queryByRole('link', { name: 'Connect a device' })
      ).not.toBeInTheDocument();
    });
  });

  describe('scope-based sub row', () => {
    const baseMockClient = {
      deviceId: null,
      sessionTokenHandle: null,
      refreshTokenId: 'abc123',
      isCurrentSession: false,
      deviceType: null,
      createdTime: 1571412069000,
      lastAccessTime: 1571412069000,
      location: { city: null, country: null, state: null, stateCode: null },
      userAgent: '',
      os: null,
      createdTimeFormatted: 'a month ago',
      lastAccessTimeFormatted: 'a month ago',
      approximateLastAccessTime: null,
      approximateLastAccessTimeFormatted: null,
    };

    const renderWithClient = (client: Record<string, unknown>) => {
      const account = {
        attachedClients: [client],
        disconnectClient: jest.fn().mockResolvedValue(true),
      } as unknown as Account;
      renderWithRouter(
        <AppContext.Provider value={mockAppContext({ account })}>
          <ConnectedServices />
        </AppContext.Provider>
      );
    };

    it('does not render scope sub-entry when scope is null and client ID is OAuthNative', async () => {
      renderWithClient({
        ...baseMockClient,
        clientId: OAuthNativeClients.FirefoxDesktop,
        name: 'Firefox Desktop',
        scope: null,
      });
      await screen.findByTestId('settings-connected-service');
      expect(screen.queryByTestId('scope-service')).not.toBeInTheDocument();
    });

    it('does not render scope sub-entry when scope has oldsync and profile but no relay', async () => {
      renderWithClient({
        ...baseMockClient,
        clientId: OAuthNativeClients.FirefoxDesktop,
        name: 'Firefox Desktop',
        scope: ['https://identity.mozilla.com/apps/oldsync', 'profile'],
      });
      await screen.findByTestId('settings-connected-service');
      expect(screen.queryByTestId('scope-service')).not.toBeInTheDocument();
    });

    it('renders Relay scope sub-entry when scope includes relay and client ID is OAuthNative', async () => {
      renderWithClient({
        ...baseMockClient,
        clientId: OAuthNativeClients.FirefoxIOS,
        name: 'Firefox for iOS',
        scope: [
          'https://identity.mozilla.com/apps/oldsync',
          'profile',
          'https://identity.mozilla.com/apps/relay',
        ],
      });
      await screen.findByTestId('settings-connected-service');
      const scopeEntry = screen.getByTestId('scope-service');
      expect(scopeEntry).toBeInTheDocument();
      expect(scopeEntry).toHaveTextContent('Firefox Relay');
    });

    it('does not render scope sub-entry when scope includes relay but client ID is not OAuthNative', async () => {
      renderWithClient({
        ...baseMockClient,
        clientId: '9ebfe2c2f9ea3c58',
        name: 'Firefox Relay',
        scope: ['profile', 'https://identity.mozilla.com/apps/relay'],
      });
      await screen.findByTestId('settings-connected-service');
      expect(screen.queryByTestId('scope-service')).not.toBeInTheDocument();
    });

    it('renders VPN scope sub-entry when scope includes vpn and client ID is OAuthNative', async () => {
      renderWithClient({
        ...baseMockClient,
        clientId: OAuthNativeClients.Fenix,
        name: 'Firefox for Android',
        scope: [
          'https://identity.mozilla.com/apps/oldsync',
          'profile',
          'https://identity.mozilla.com/apps/vpn',
        ],
      });
      await screen.findByTestId('settings-connected-service');
      const scopeEntry = screen.getByTestId('scope-service');
      expect(scopeEntry).toBeInTheDocument();
      expect(scopeEntry).toHaveTextContent('Firefox’s built-in VPN');
    });

    it('renders both Relay and VPN scope sub-entries when scope includes both and client ID is OAuthNative', async () => {
      renderWithClient({
        ...baseMockClient,
        clientId: OAuthNativeClients.FirefoxIOS,
        name: 'Firefox for iOS',
        // Scopes are alphabetized to mirror the order returned by
        // fxa-auth-server (authorized_clients.js#serialize).
        scope: [
          'https://identity.mozilla.com/apps/oldsync',
          'https://identity.mozilla.com/apps/relay',
          'https://identity.mozilla.com/apps/vpn',
          'profile',
        ],
      });
      await screen.findByTestId('settings-connected-service');
      expect(screen.getAllByTestId('scope-service')).toHaveLength(2);
      expect(screen.getByText('Firefox Relay')).toBeInTheDocument();
      expect(screen.getByText('Firefox’s built-in VPN')).toBeInTheDocument();
    });
  });

  it.each(['constructor', '__proto__', 'toString'])(
    'groups a device named %s',
    (name) => {
      const client = { ...MOCK_SERVICES[0], name };
      const { sortedAndUniqueClients, groupedByName } =
        sortAndFilterConnectedClients([client, { ...client }]);

      expect(sortedAndUniqueClients).toEqual([client]);
      expect(groupedByName[name]).toEqual([client, client]);
    }
  );
});
