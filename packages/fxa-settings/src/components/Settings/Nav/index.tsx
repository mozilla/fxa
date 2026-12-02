/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef } from 'react';
import classNames from 'classnames';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { ReactComponent as OpenExternalLegacy } from './open-external.svg';
import { useAccount, useConfig } from '../../../models';
import { Localized } from '@fluent/react';
import { ReactComponent as ExternalLink } from '../../Icons/nova/external-link.min.svg';
import { withNova } from '../../../lib/nova';

const OpenExternal = withNova(OpenExternalLegacy, ExternalLink);

export interface NavRefProps {
  profileRef?: React.MutableRefObject<HTMLDivElement | null>;
  securityRef?: React.MutableRefObject<HTMLDivElement | null>;
  connectedServicesRef?: React.MutableRefObject<HTMLDivElement | null>;
  linkedAccountsRef?: React.MutableRefObject<HTMLDivElement | null>;
  dataCollectionRef?: React.MutableRefObject<HTMLDivElement | null>;
}

const navActiveClass = 'nav-active';
const navItemClasses =
  'inline-block py-1 px-2 hover:bg-grey-100 dark:hover:bg-grey-600 rounded-sm focus-visible-default';
// Nova page-nav button: full-width pill; the selected item is filled.
const novaNavItemClasses =
  'nova:block nova:py-3 nova:px-4 nova:rounded-full nova:font-normal nova:hover:bg-nav-hover nova:active:bg-nav-active nova:[&.nav-active]:bg-nav-selected nova:[&.nav-active]:text-nav-selected nova:[&.nav-active]:font-semibold nova:transition-colors';

// Update the active nav class when this percentage of a section is shown on screen
const STANDARD_SECTION_THRESHOLD = 0.8;
const LONG_SECTION_THRESHOLD = 0.3;

export const Nav = ({
  profileRef,
  securityRef,
  connectedServicesRef,
  linkedAccountsRef,
  dataCollectionRef,
}: NavRefProps) => {
  const account = useAccount();
  const config = useConfig();
  const profileLinkRef = useRef<HTMLAnchorElement>(null);
  const securityLinkRef = useRef<HTMLAnchorElement>(null);
  const connectedServicesLinkRef = useRef<HTMLAnchorElement>(null);
  const linkedAccountsLinkRef = useRef<HTMLAnchorElement>(null);
  const dataCollectionLinkRef = useRef<HTMLAnchorElement>(null);

  const primaryEmail = account.primaryEmail.email;
  const hasLinkedAccounts = account.linkedAccounts.length > 0;
  const marketingCommPrefLink =
    config.marketingEmailPreferencesUrl &&
    `${config.marketingEmailPreferencesUrl}?email=${encodeURIComponent(
      primaryEmail
    )}`;
  const subscriptionLink = config.featureFlags
    ?.paymentsNextSubscriptionManagement
    ? `${config.servers.paymentsNext.url}/subscriptions/landing?entrypoint=internal_nav`
    : '/subscriptions';

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    if (
      profileRef?.current &&
      profileLinkRef.current &&
      securityRef?.current &&
      securityLinkRef.current &&
      connectedServicesRef?.current &&
      connectedServicesLinkRef.current &&
      dataCollectionRef?.current &&
      dataCollectionLinkRef.current
    ) {
      const options = {
        // Run the callback function when these thresholds are passed per section.
        // Add 0.01 so the threshold can be checked after the callback and class added.
        // Subtract .01 so the class is removed after the threshold has passed.
        threshold: [
          LONG_SECTION_THRESHOLD + 0.01,
          LONG_SECTION_THRESHOLD - 0.01,
          STANDARD_SECTION_THRESHOLD + 0.01,
          STANDARD_SECTION_THRESHOLD - 0.01,
        ],
      };
      observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          // Sections must have an ID beginning with "name-section" where "name" matches
          // the nav link href. e.g. <a href="security" should have a corresponding
          // section ID, id="security-section". They also must have a section ref.
          const anchorId = entry.target.id.substring(
            0,
            entry.target.id.indexOf('-section')
          );

          let navLink: HTMLAnchorElement | null;
          let sectionThreshold = STANDARD_SECTION_THRESHOLD;
          switch (anchorId) {
            case 'profile':
              navLink = profileLinkRef.current;
              break;
            case 'security':
              navLink = securityLinkRef.current;
              break;
            case 'connected-services':
              navLink = connectedServicesLinkRef.current;
              sectionThreshold = LONG_SECTION_THRESHOLD;
              break;
            case 'linked-accounts':
              navLink = linkedAccountsLinkRef.current;
              break;
            case 'data-collection':
              navLink = dataCollectionLinkRef.current;
              break;
            default:
              navLink = profileLinkRef.current;
          }

          if (
            entry.isIntersecting &&
            entry.intersectionRatio > sectionThreshold
          ) {
            if (!navLink?.classList.contains(navActiveClass)) {
              navLink?.classList.add(navActiveClass);
            }
          } else if (navLink?.classList.contains(navActiveClass)) {
            navLink.classList.remove(navActiveClass);
          }
        });
      }, options);
      observer.observe(profileRef.current);
      observer.observe(securityRef.current);
      observer.observe(connectedServicesRef.current);
      observer.observe(dataCollectionRef.current);
      if (linkedAccountsRef?.current) {
        observer.observe(linkedAccountsRef.current);
      }
    }
    return () => {
      observer?.disconnect();
    };
  }, [
    profileRef,
    securityRef,
    connectedServicesRef,
    dataCollectionRef,
    linkedAccountsRef,
  ]);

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
                  ref={profileLinkRef}
                  className={classNames(
                    navActiveClass,
                    navItemClasses,
                    novaNavItemClasses
                  )}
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
                  className={classNames(navItemClasses, novaNavItemClasses)}
                  ref={securityLinkRef}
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
                  className={classNames(navItemClasses, novaNavItemClasses)}
                  ref={connectedServicesLinkRef}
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
                    className={classNames(navItemClasses, novaNavItemClasses)}
                    ref={linkedAccountsLinkRef}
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
                  className={classNames(navItemClasses, novaNavItemClasses)}
                  ref={dataCollectionLinkRef}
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
              className="inline-block w-3 h-3 ml-1 nova:ml-0 nova:ms-2"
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
                className="inline-block w-3 h-3 ms-1 transform rtl:-scale-x-1 nova:ms-2"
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
