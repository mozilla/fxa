/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  renderWithLocalizationProvider,
  withLocalizationProvider,
} from 'fxa-react/lib/test-utils/localizationProvider';
import { Account, AppContext } from '../../../models';
import { getDefault } from '../../../lib/config';
import Nav from '.';

const account = {
  primaryEmail: {
    email: 'user@example.com',
  },
  linkedAccounts: [],
} as unknown as Account;

const renderNav = (navAccount = account) =>
  renderWithLocalizationProvider(
    <AppContext.Provider value={{ account: navAccount, config: getDefault() }}>
      <Nav />
    </AppContext.Provider>
  );

describe('Nav', () => {
  afterEach(() => {
    window.location.hash = '';
  });

  it('selects Profile by default', () => {
    renderNav();

    expect(screen.getByRole('link', { name: 'Profile' })).toHaveClass(
      'nav-active'
    );
    expect(screen.getByRole('link', { name: 'Security' })).not.toHaveClass(
      'nav-active'
    );
  });

  it('selects the item that matches the URL hash', () => {
    window.location.hash = '#security';
    renderNav();

    expect(screen.getByRole('link', { name: 'Security' })).toHaveClass(
      'nav-active'
    );
    expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveClass(
      'nav-active'
    );
  });

  it('selects Profile for an unknown URL hash', () => {
    window.location.hash = '#unknown';
    renderNav();

    expect(screen.getByRole('link', { name: 'Profile' })).toHaveClass(
      'nav-active'
    );
  });

  it('selects Profile for #linked-accounts when no linked accounts render', () => {
    window.location.hash = '#linked-accounts';
    renderNav();

    expect(screen.queryByRole('link', { name: 'Linked Accounts' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Profile' })).toHaveClass(
      'nav-active'
    );
  });

  it('selects Profile after the selected Linked Accounts link stops rendering', async () => {
    const withLinkedAccount = {
      ...account,
      linkedAccounts: [{ providerId: 1 }],
    } as unknown as Account;
    const { rerender } = renderWithLocalizationProvider(
      <AppContext.Provider
        value={{ account: withLinkedAccount, config: getDefault() }}
      >
        <Nav />
      </AppContext.Provider>
    );
    await userEvent.click(
      screen.getByRole('link', { name: 'Linked Accounts' })
    );

    rerender(
      withLocalizationProvider(
        <AppContext.Provider value={{ account, config: getDefault() }}>
          <Nav />
        </AppContext.Provider>
      )
    );

    expect(screen.queryByRole('link', { name: 'Linked Accounts' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Profile' })).toHaveClass(
      'nav-active'
    );
  });

  it('selects the item that matches the hash after a hash change', () => {
    renderNav();

    act(() => {
      window.location.hash = '#security';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(screen.getByRole('link', { name: 'Security' })).toHaveClass(
      'nav-active'
    );
    expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveClass(
      'nav-active'
    );
  });

  it('selects a clicked item and keeps it selected on scroll', async () => {
    renderNav();

    await userEvent.click(
      screen.getByRole('link', { name: 'Data Collection and Use' })
    );
    fireEvent.scroll(window);

    expect(
      screen.getByRole('link', { name: 'Data Collection and Use' })
    ).toHaveClass('nav-active');
    expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveClass(
      'nav-active'
    );
  });

  it('renders as expected', () => {
    renderWithLocalizationProvider(
      <AppContext.Provider value={{ account, config: getDefault() }}>
        <Nav />
      </AppContext.Provider>
    );

    expect(screen.getByTestId('nav-link-profile')).toHaveTextContent('Profile');
    expect(screen.getByTestId('nav-link-profile')).toHaveAttribute(
      'href',
      '#profile'
    );

    expect(screen.getByTestId('nav-link-security')).toHaveTextContent(
      'Security'
    );
    expect(screen.getByTestId('nav-link-security')).toHaveAttribute(
      'href',
      '#security'
    );

    expect(screen.getByTestId('nav-link-connected-services')).toHaveTextContent(
      'Connected Services'
    );
    expect(screen.getByTestId('nav-link-connected-services')).toHaveAttribute(
      'href',
      '#connected-services'
    );

    expect(screen.getByTestId('nav-link-newsletters')).toHaveTextContent(
      'Email Preferences'
    );
    expect(screen.getByTestId('nav-link-newsletters')).toHaveAttribute(
      'href',
      `https://basket.mozilla.org/fxa/?email=${encodeURIComponent(
        'user@example.com'
      )}`
    );

    expect(
      screen.getByRole('link', { name: /^Paid Subscriptions/ })
    ).toHaveAttribute('href', '/subscriptions');

    expect(screen.getByTestId('nav-link-data-collection')).toHaveTextContent(
      'Data Collection and Use'
    );
    expect(screen.getByTestId('nav-link-data-collection')).toHaveAttribute(
      'href',
      '#data-collection'
    );
  });

  it.each([
    'nav-link-profile',
    'nav-link-security',
    'nav-link-connected-services',
    'nav-link-linked-accounts',
    'nav-link-data-collection',
    'nav-link-subscriptions',
    'nav-link-newsletters',
  ])('gives %s the Nova minimum height', (testId) => {
    renderNav({
      ...account,
      linkedAccounts: [{ providerId: 1 }],
    } as unknown as Account);

    expect(screen.getByTestId(testId)).toHaveClass('nova:min-h-10');
  });

  it.each(['nav-link-subscriptions', 'nav-link-newsletters'])(
    'keeps the %s external-link icon from shrinking in Nova',
    (testId) => {
      renderNav();

      expect(screen.getByTestId(testId).querySelector('svg')).toHaveClass(
        'nova:shrink-0'
      );
    }
  );

  it('renders as expected without newsletters link', () => {
    const config = Object.assign({}, getDefault(), {
      marketingEmailPreferencesUrl: '',
    });

    renderWithLocalizationProvider(
      <AppContext.Provider value={{ account, config }}>
        <Nav />
      </AppContext.Provider>
    );

    expect(screen.queryByTestId('nav-link-newsletters')).toBeNull();
  });

  it('renders as expected with linkedAccounts link', () => {
    const account = {
      primaryEmail: {
        email: 'user@example.com',
      },
      linkedAccounts: [
        {
          providerId: 1,
        },
      ],
    } as unknown as Account;
    renderWithLocalizationProvider(
      <AppContext.Provider value={{ account }}>
        <Nav />
      </AppContext.Provider>
    );

    expect(screen.getByTestId('nav-link-linked-accounts')).toHaveTextContent(
      'Linked Accounts'
    );
    expect(screen.getByTestId('nav-link-linked-accounts')).toHaveAttribute(
      'href',
      '#linked-accounts'
    );
  });
});
