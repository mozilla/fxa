/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect } from 'react';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { useDropDownMenu } from '../../../lib/hooks';

import monitorIcon from './monitor.svg';
import desktopIcon from './desktop.svg';
import mobileIcon from './mobile.svg';
import relayIcon from './relay.svg';
import vpnIcon from './vpn-logo.svg';
import { ReactComponent as BentoIcon } from './bento.svg';
import mozillaIcon from '@fxa/shared/assets/images/moz-m-logo.svg';
import { FtlMsg } from 'fxa-react/lib/utils';
import {
  useConfig,
  useExperiments,
  useFtlMsgResolver,
} from '../../../models/hooks';
import { LINK } from '../../../constants';
import { constructHrefWithUtm } from '../../../lib/utilities';
import GleanMetrics from '../../../lib/glean';
import classNames from 'classnames';
import DropDownMenuTitleBar from '../DropDownMenuTitleBar';
import { isNovaTheme } from '../../../lib/nova';

export const BentoMenu = () => {
  const { isRevealed, toggleRevealed, closeAndRefocus, insideRef, toggleRef } =
    useDropDownMenu();
  const isNova = isNovaTheme();
  const dropDownId = 'drop-down-bento-menu';
  const iconClassNames = 'inline-block w-5 -mb-1 me-1 nova:w-4 nova:m-0';
  const linkClassNames =
    'drop-down-menu-item block p-2 ps-6 hover:bg-grey-100 dark:hover:bg-grey-600 nova:transition-colors focus-visible:rounded-sm focus-visible-default';
  const iconInvertedClassNames = classNames(iconClassNames, 'dark:invert');

  const { env } = useConfig();
  const ftlMsgResolver = useFtlMsgResolver();
  const experiments = useExperiments();
  const nimbusUserId = experiments?.nimbusUserId;
  const exampleFeature = experiments?.features?.['example-feature'];
  const emojiExperiment = exampleFeature?.['emoji'] || '';

  useEffect(() => {
    if (isRevealed) {
      GleanMetrics.accountPref.bentoView({
        event: { nimbusUserId },
      });
    }
  }, [isRevealed, nimbusUserId]);

  const bentoMenuTitle = ftlMsgResolver.getMsg(
    'bento-menu-title-3',
    'Mozilla products'
  );

  const madeByMozilla =
    ftlMsgResolver.getMsg('bento-menu-made-by-mozilla', 'Made by Mozilla') +
    ` ${emojiExperiment}`;

  const desktopLink = constructHrefWithUtm(
    LINK.FX_DESKTOP,
    'mozilla-websites',
    'moz-account',
    'bento',
    'fx-desktop',
    'permanent'
  );

  const mobileLink = constructHrefWithUtm(
    LINK.FX_MOBILE,
    'mozilla-websites',
    'moz-account',
    'bento',
    'fx-mobile',
    'permanent'
  );

  const monitorLink = constructHrefWithUtm(
    env === 'stage' ? LINK.MONITOR_STAGE : LINK.MONITOR,
    'mozilla-websites',
    'moz-account',
    'bento',
    'monitor',
    'permanent'
  );

  const relayLink = constructHrefWithUtm(
    LINK.RELAY,
    'mozilla-websites',
    'moz-account',
    'bento',
    'relay',
    'permanent'
  );

  const vpnLink = constructHrefWithUtm(
    LINK.VPN,
    'mozilla-websites',
    'moz-account',
    'bento',
    'vpn',
    'permanent'
  );

  return (
    <div className="relative self-center flex mx-2" ref={insideRef}>
      <button
        ref={toggleRef}
        onClick={toggleRevealed}
        data-testid="drop-down-bento-menu-toggle"
        title={bentoMenuTitle}
        aria-label={bentoMenuTitle}
        aria-expanded={!!isRevealed}
        aria-haspopup="menu"
        className="rounded nova:rounded-full p-2 nova:p-2.5 mx-2 border-transparent hover:bg-grey-100 dark:hover:bg-grey-700 nova:hover:bg-button-hover nova:active:bg-button-active transition-standard desktop:mx-8 focus-visible-default nova:focus-visible:focus-ring"
      >
        <BentoIcon className="w-5 nova:h-5 text-violet-900 dark:text-grey-100 nova:text-default" />
      </button>

      {isRevealed && (
        <div
          id={dropDownId}
          data-testid={dropDownId}
          className="drop-down-menu mobileLandscape:top-10 mobileLandscape:-start-52 desktop:-start-50 nova:mobileLandscape:top-[calc(100%+.25rem)] nova:mobileLandscape:start-auto nova:mobileLandscape:end-2 nova:desktop:end-8 nova:mobileLandscape:w-[min(25rem,calc(100vw-7rem))]"
          role="menu"
        >
          <div className="flex flex-wrap">
            <div className="flex w-full py-4 gap-2 items-center flex-col tablet:w-auto tablet:relative nova:p-0 nova:gap-0 nova:tablet:w-full nova:tablet:static">
              <DropDownMenuTitleBar
                title={ftlMsgResolver.getMsg(
                  'bento-menu-tagline',
                  'More products from Mozilla that protect your privacy'
                )}
                onClose={closeAndRefocus}
              />
              <div className="drop-down-menu-separator hidden nova:mobileLandscape:block w-full" />
              <div className="w-full text-xs">
                <ul className="list-none">
                  <li>
                    <LinkExternal
                      data-testid="desktop-link"
                      href={desktopLink}
                      className={linkClassNames}
                      onClick={() =>
                        GleanMetrics.accountPref.bentoFirefoxDesktop()
                      }
                    >
                      <div className={iconClassNames}>
                        <img src={desktopIcon} alt="" />
                      </div>
                      <FtlMsg id="bento-menu-firefox-desktop">
                        Firefox Browser for Desktop
                      </FtlMsg>
                    </LinkExternal>
                  </li>
                  <li>
                    <LinkExternal
                      data-testid="mobile-link"
                      href={mobileLink}
                      className={linkClassNames}
                      onClick={() =>
                        GleanMetrics.accountPref.bentoFirefoxMobile()
                      }
                    >
                      <div className={iconInvertedClassNames}>
                        <img src={mobileIcon} alt="" />
                      </div>
                      <FtlMsg id="bento-menu-firefox-mobile">
                        Firefox Browser for Mobile
                      </FtlMsg>
                    </LinkExternal>
                  </li>
                  <li>
                    <LinkExternal
                      data-testid="monitor-link"
                      href={monitorLink}
                      className={linkClassNames}
                      onClick={() => GleanMetrics.accountPref.bentoMonitor()}
                    >
                      <div className={iconClassNames}>
                        <img src={monitorIcon} alt="" />
                      </div>
                      <FtlMsg id="bento-menu-monitor-3">Mozilla Monitor</FtlMsg>
                    </LinkExternal>
                  </li>
                  <li>
                    <LinkExternal
                      data-testid="relay-link"
                      href={relayLink}
                      className={linkClassNames}
                      onClick={() => GleanMetrics.accountPref.bentoRelay()}
                    >
                      <div className={iconClassNames}>
                        <img src={relayIcon} alt="" />
                      </div>
                      <FtlMsg id="bento-menu-firefox-relay-2">
                        Firefox Relay
                      </FtlMsg>
                    </LinkExternal>
                  </li>
                  <li>
                    <LinkExternal
                      data-testid="vpn-link"
                      href={vpnLink}
                      className={linkClassNames}
                      onClick={() => GleanMetrics.accountPref.bentoVpn()}
                    >
                      <div className={iconInvertedClassNames}>
                        <img src={vpnIcon} alt="" />
                      </div>
                      <FtlMsg id="bento-menu-vpn-2">Mozilla VPN</FtlMsg>
                    </LinkExternal>
                  </li>
                </ul>
              </div>
              <div className="drop-down-menu-separator hidden nova:block w-full" />
              <LinkExternal
                data-testid="mozilla-link"
                className={
                  isNova
                    ? linkClassNames
                    : 'link-blue text-xs underline-offset-4 w-full text-center p-2 block hover:bg-grey-100 dark:hover:bg-grey-600'
                }
                href="https://www.mozilla.org/"
              >
                {isNova && (
                  <div className={iconInvertedClassNames}>
                    <img src={mozillaIcon} alt="" className="w-4 h-4" />
                  </div>
                )}
                {madeByMozilla}
              </LinkExternal>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BentoMenu;
