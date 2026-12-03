/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useEffect, useState } from 'react';
import classNames from 'classnames';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { ReactComponent as OpenExternalLegacy } from './open-external.svg';
import { useAccount, useConfig } from '../../../models';
import { Localized } from '@fluent/react';
import { ReactComponent as ExternalLink } from '../../Icons/nova/external-link.min.svg';
import { withNova } from '../../../lib/nova';

const OpenExternal = withNova(OpenExternalLegacy, ExternalLink);

const sectionIds = [
  'profile',
  'security',
  'connected-services',
  'linked-accounts',
  'data-collection',
];

const sectionIdFromHash = (hasLinkedAccounts: boolean) => {
  const hashId = window.location.hash.slice(1);
  const isRendered = hasLinkedAccounts || hashId !== 'linked-accounts';
  return sectionIds.includes(hashId) && isRendered ? hashId : 'profile';
};

const navActiveClass = 'nav-active';
const navItemClasses =
  'inline-block py-1 px-2 hover:bg-grey-100 dark:hover:bg-grey-600 rounded-sm focus-visible-default';
// Nova page-nav button: full-width pill; the selected item is filled.
const novaNavItemClasses =
  'nova:flex nova:items-center nova:min-h-10 nova:py-0.5 nova:px-4 nova:rounded-full nova:font-normal nova:hover:bg-nav-hover nova:active:bg-nav-active nova:[&.nav-active]:bg-nav-selected nova:[&.nav-active]:text-nav-selected nova:[&.nav-active]:font-semibold nova:transition-colors';

export const Nav = () => {
  const account = useAccount();
  const config = useConfig();
  const hasLinkedAccounts = account.linkedAccounts.length > 0;
  const [selectedId, setSelectedId] = useState(() =>
    sectionIdFromHash(hasLinkedAccounts)
  );

  // Browser Back and Forward change the hash without a click.
  useEffect(() => {
    const onHashChange = () =>
      setSelectedId(sectionIdFromHash(hasLinkedAccounts));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [hasLinkedAccounts]);

  // Unlinking the last linked account removes its link while it is selected.
  const activeId =
    selectedId === 'linked-accounts' && !hasLinkedAccounts
      ? 'profile'
      : selectedId;

  const sectionLinkProps = (id: string) => ({
    className: classNames(navItemClasses, novaNavItemClasses, {
      [navActiveClass]: activeId === id,
    }),
    onClick: () => setSelectedId(id),
  });

  const primaryEmail = account.primaryEmail.email;
  const marketingCommPrefLink =
    config.marketingEmailPreferencesUrl &&
    `${config.marketingEmailPreferencesUrl}?email=${encodeURIComponent(
      primaryEmail
    )}`;
  const subscriptionLink = config.featureFlags
    ?.paymentsNextSubscriptionManagement
    ? `${config.servers.paymentsNext.url}/subscriptions/landing?entrypoint=internal_nav`
    : '/subscriptions';

  return (
    <nav
      className="font-header desktop:w-11/12 text-xl desktop:text-base"
      data-testid="nav"
    >
      <ul className="px-6 py-8 tablet:px-8 desktop:p-0 text-start">
        <li className="mb-5 nova:mb-4 nova:pb-4 nova:border-b nova:border-deemphasized">
          <Localized id="nav-settings">
            <h2 className="font-heading">Settings</h2>
          </Localized>
          <ul className="ms-4 nova:ms-0 nova:mt-4 nova:flex nova:flex-col nova:gap-1">
            <li className="mt-3 nova:mt-0">
              <Localized id="nav-profile">
                <a
                  data-testid="nav-link-profile"
                  href="#profile"
                  {...sectionLinkProps('profile')}
                >
                  Profile
                </a>
              </Localized>
            </li>
            <li className="mt-3 nova:mt-0">
              <Localized id="nav-security">
                <a
                  href="#security"
                  data-testid="nav-link-security"
                  {...sectionLinkProps('security')}
                >
                  Security
                </a>
              </Localized>
            </li>
            <li className="mt-3 nova:mt-0">
              <Localized id="nav-connected-services">
                <a
                  href="#connected-services"
                  data-testid="nav-link-connected-services"
                  {...sectionLinkProps('connected-services')}
                >
                  Connected Services
                </a>
              </Localized>
            </li>
            {hasLinkedAccounts && (
              <li className="mt-3 nova:mt-0">
                <Localized id="nav-linked-accounts">
                  <a
                    href="#linked-accounts"
                    data-testid="nav-link-linked-accounts"
                    {...sectionLinkProps('linked-accounts')}
                  >
                    Linked Accounts
                  </a>
                </Localized>
              </li>
            )}
            <li className="mt-3 nova:mt-0">
              <Localized id="nav-data-collection">
                <a
                  href="#data-collection"
                  data-testid="nav-link-data-collection"
                  {...sectionLinkProps('data-collection')}
                >
                  Data Collection and Use
                </a>
              </Localized>
            </li>
          </ul>
        </li>

        <li className="mb-5 nova:mb-1">
          <LinkExternal
            className={classNames(
              'font-bold focus-visible-default rounded-sm outline-offset-2',
              novaNavItemClasses
            )}
            data-testid="nav-link-subscriptions"
            href={subscriptionLink}
          >
            <Localized id="nav-paid-subs">Paid Subscriptions</Localized>
            <OpenExternal
              className="inline-block w-3 h-3 ml-1 nova:ml-0 nova:ms-2 nova:shrink-0"
              aria-hidden="true"
            />
          </LinkExternal>
        </li>

        {marketingCommPrefLink && (
          <li>
            <LinkExternal
              className={classNames(
                'font-bold focus-visible-default rounded-sm outline-offset-2',
                novaNavItemClasses
              )}
              data-testid="nav-link-newsletters"
              href={marketingCommPrefLink}
            >
              <Localized id="nav-email-prefs">Email Preferences</Localized>
              <OpenExternal
                className="inline-block w-3 h-3 ms-1 transform rtl:-scale-x-1 nova:ms-2 nova:shrink-0"
                aria-hidden="true"
              />
            </LinkExternal>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
