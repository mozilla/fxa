/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import Avatar from '../Avatar';
import {
  isProbablyFirefox,
  useAccount,
  useAlertBar,
  useSession,
} from '../../../models';
import { useDropDownMenu } from '../../../lib/hooks';
import { ReactComponent as SignOut } from './sign-out.svg';
import { logViewEvent, settingsViewName } from '../../../lib/metrics';
import GleanMetrics from '../../../lib/glean';
import { flushGlean } from '../../../lib/glean/flush';
import { Localized, useLocalization } from '@fluent/react';
import firefox from '../../../lib/channels/firefox';
import { Constants } from '../../../lib/constants';
import { FtlMsg } from 'fxa-react/lib/utils';
import DropDownMenuTitleBar from '../DropDownMenuTitleBar';
import {
  JwtTokenCache,
  MfaOtpRequestCache,
  setSigningOut,
} from '../../../lib/cache';

export const DropDownAvatarMenu = () => {
  const { displayName, primaryEmail, avatar, uid } = useAccount();
  const session = useSession();
  const { isRevealed, toggleRevealed, closeAndRefocus, insideRef, toggleRef } =
    useDropDownMenu();
  const alertBar = useAlertBar();
  const dropDownId = 'drop-down-avatar-menu';
  const { l10n } = useLocalization();
  const dropDownMenuTitle = l10n.getString(
    'drop-down-menu-title-2',
    null,
    'Mozilla account menu'
  );

  // A forced web sign-in can replace the stored token; Firefox keeps the old one.
  const getBrowserSessionToken = async () => {
    if (!isProbablyFirefox()) {
      return undefined;
    }
    const browserUser = await firefox.requestSignedInUser(
      '',
      false,
      Constants.SYNC_SERVICE
    );
    return browserUser?.uid === uid &&
      browserUser.sessionToken !== session.token
      ? browserUser.sessionToken
      : undefined;
  };

  const signOut = async () => {
    if (session.destroy) {
      try {
        setSigningOut(true);
        await session.destroy(await getBrowserSessionToken());

        // Send a logout event to Firefox even if the user is in a non-Sync flow.
        // If the user is signed into the browser, they need to drop the now
        // destroyed session token.
        firefox.fxaLogout({ uid });

        logViewEvent(settingsViewName, 'signout.success');
        GleanMetrics.accountPref.signoutSuccess();

        // Clear JWTs associated with the current session and clear any
        // record of cached OTP requests.
        // !!Do not move this up above session.destroy()!!
        // There's an edge case with the MfaGuard that users aren't likely
        // to see, but our automated tests can.
        // If the guard is open/present in the tree and we sign out,
        // this causes a change to the cache which in turn causes the guard
        // to re-render and send another OTP code. This results in another email
        // in the inbox after we've cleared the first. A test can then log back in,
        // get to the point where it needs another code, see the existing
        // email, grab it as the first code, and fail to verify the guard.
        JwtTokenCache.clearTokens(session.token);
        MfaOtpRequestCache.clear(session.token);

        // The navigation unloads the page, which drops queued Glean pings.
        await flushGlean();
        window.location.assign(window.location.origin);
      } catch (e) {
        alertBar.error(
          l10n.getString(
            'drop-down-menu-sign-out-error-2',
            null,
            'Sorry, there was a problem signing you out'
          )
        );
      }
    }
  };

  return (
    <>
      <div className="relative" ref={insideRef}>
        <button
          ref={toggleRef}
          onClick={toggleRevealed}
          data-testid="drop-down-avatar-menu-toggle"
          title={dropDownMenuTitle}
          aria-label={dropDownMenuTitle}
          aria-expanded={!!isRevealed}
          aria-haspopup="menu"
          className="rounded-full border border-transparent hover:border-purple-500 active:border-purple-700 nova:block nova:border-0 nova:p-1 nova:-my-0.5 nova:tablet:-my-1 nova:hover:bg-button-hover nova:active:bg-button-active transition-standard focus-visible-default focus-visible:border-transparent nova:focus-visible:focus-ring"
        >
          <Avatar
            className="w-10 nova:w-11 nova:tablet:w-12 rounded-full"
            {...{ avatar }}
          />
        </button>
        {isRevealed && (
          <div
            id={dropDownId}
            data-testid={dropDownId}
            className="drop-down-menu mobileLandscape:top-full mobileLandscape:-start-52 nova:mobileLandscape:top-[calc(100%+.375rem)] nova:tablet:top-[calc(100%+.5rem)] nova:mobileLandscape:start-auto nova:mobileLandscape:end-0 nova:mobileLandscape:w-[20.625rem]"
            role="menu"
          >
            <DropDownMenuTitleBar
              title={l10n.getString(
                'drop-down-menu-account-title',
                null,
                'Account'
              )}
              onClose={closeAndRefocus}
              className="mobileLandscape:hidden"
            />
            <div className="flex flex-wrap">
              <div className="flex w-full p-4 nova:p-2 items-center">
                <div className="ltr:mr-3 rtl:ml-3 nova:m-0 nova:me-2 flex-none">
                  <Avatar className="w-10" {...{ avatar }} />
                </div>
                <p className="leading-5 max-w-full truncate">
                  <FtlMsg id="drop-down-menu-signed-in-as-v2">
                    <span className="text-deemphasized text-xs">
                      Signed in as
                    </span>
                  </FtlMsg>
                  <span
                    className="font-bold block truncate"
                    data-testid="drop-down-name-or-email"
                  >
                    {displayName || primaryEmail.email}
                  </span>
                </p>
              </div>
              <div className="w-full">
                <div className="drop-down-menu-separator bg-gradient-to-r from-blue-500 via-pink-700 to-yellow-500 h-px" />
                <div className="px-4 py-5 nova:p-0">
                  <button
                    className="drop-down-menu-item ml-3 group rounded-sm nova:transition-colors focus-visible-default outline-offset-2"
                    onClick={signOut}
                    data-testid="avatar-menu-sign-out"
                  >
                    <SignOut
                      height="18"
                      width="18"
                      className="ltr:mr-3 rtl:ml-3 inline-block nova:hidden stroke-current align-middle transform rtl:-scale-x-1"
                    />
                    <Localized id="drop-down-menu-sign-out">
                      <span className="group-hover:underline nova:group-hover:no-underline">
                        Sign out
                      </span>
                    </Localized>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DropDownAvatarMenu;
