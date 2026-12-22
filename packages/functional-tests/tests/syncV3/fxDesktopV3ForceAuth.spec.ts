/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Firefox removed the non-OAuth fx_desktop_v3 login in 147 (bug 1997102).
 *
 * These specs cover desktop v3 only, and fake a pre-147 desktop's WebChannel
 * replies.
 */

import { FF_OAUTH_CLIENT_ID, FirefoxCommand } from '../../lib/channels';
import { Page, expect, test } from '../../lib/fixtures/standard';
import { BaseTarget } from '../../lib/targets/base';
import { SettingsPage } from '../../pages/settings';
import { SecondaryEmailPage } from '../../pages/settings/secondaryEmail';
import { SigninPage } from '../../pages/signin';
import { SigninTokenCodePage } from '../../pages/signinTokenCode';

/**
 * Replies as a pre-147 desktop. fxa_status reports no user until
 * fxaccounts:login, then that account as verified, which the desktop reported
 * once its verification polling saw the session verified. Logout and delete
 * forget the user, and can_link_account always allows the link.
 */
async function actAsLegacyDesktop(page: Page) {
  await page.addInitScript((clientId) => {
    const LOGIN_KEY = 'legacyDesktopLogin';
    const reply = (command: string, messageId: string, data: object) =>
      window.dispatchEvent(
        new CustomEvent('WebChannelMessageToContent', {
          detail: {
            id: 'account_updates',
            message: { command, messageId, data },
          },
        })
      );

    window.addEventListener('WebChannelMessageToChrome', (e) => {
      const { command, data, messageId } = JSON.parse(
        (e as CustomEvent).detail
      ).message;
      switch (command) {
        case 'fxaccounts:login':
          sessionStorage.setItem(LOGIN_KEY, JSON.stringify(data));
          return;
        case 'fxaccounts:logout':
        case 'fxaccounts:delete':
          sessionStorage.removeItem(LOGIN_KEY);
          return;
        case 'fxaccounts:can_link_account':
          reply(command, messageId, { ok: true });
          return;
        case 'fxaccounts:fxa_status': {
          const login = JSON.parse(sessionStorage.getItem(LOGIN_KEY) || 'null');
          reply(command, messageId, {
            signedInUser: login && {
              email: login.email,
              sessionToken: login.sessionToken,
              uid: login.uid,
              verified: true,
            },
            clientId,
            capabilities: { engines: [], pairing: true, multiService: false },
          });
          return;
        }
      }
    });
  }, FF_OAUTH_CLIENT_ID);
}

async function completeForceAuthSignIn(
  target: BaseTarget,
  page: Page,
  signin: SigninPage,
  signinTokenCode: SigninTokenCodePage,
  creds: { email: string; password: string }
): Promise<void> {
  await signin.fillOutPasswordForm(creds.password);
  await expect(page).toHaveURL(/signin_token_code/);
  const code = await target.emailClient.getVerifyLoginCode(creds.email);
  await signinTokenCode.fillOutCodeForm(code);
  await signin.checkWebChannelMessage(FirefoxCommand.Login);
}

const makeUid = () =>
  [...Array(32)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('');

test.describe('severity-1 #smoke', () => {
  test.describe('Desktop Sync V3 force auth', () => {
    test('sync v3 with a registered email, no uid', async ({
      syncBrowserPages: {
        page,
        fxDesktopV3ForceAuth,
        connectAnotherDevice,
        signin,
        signinTokenCode,
      },
      target,
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpSync();

      await actAsLegacyDesktop(page);

      await fxDesktopV3ForceAuth.openWithReplacementParams(credentials, {
        uid: undefined,
      });
      await completeForceAuthSignIn(target, page, signin, signinTokenCode, {
        email: credentials.email,
        password: credentials.password,
      });
      await expect(connectAnotherDevice.fxaConnected).toBeVisible();
    });

    test('sync v3 with a registered email, registered uid', async ({
      syncBrowserPages: {
        page,
        fxDesktopV3ForceAuth,
        connectAnotherDevice,
        signin,
        signinTokenCode,
      },
      target,
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpSync();

      await actAsLegacyDesktop(page);

      await fxDesktopV3ForceAuth.open(credentials);
      await completeForceAuthSignIn(target, page, signin, signinTokenCode, {
        email: credentials.email,
        password: credentials.password,
      });
      await expect(page).toHaveURL(/pair/);
      await expect(connectAnotherDevice.fxaConnected).toBeVisible();
    });

    test('sync v3 with a registered email, unregistered uid', async ({
      syncBrowserPages: {
        page,
        fxDesktopV3ForceAuth,
        connectAnotherDevice,
        signin,
        signinTokenCode,
      },
      target,
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpSync();
      const uid = makeUid();
      await actAsLegacyDesktop(page);
      await fxDesktopV3ForceAuth.openWithReplacementParams(credentials, {
        uid,
      });
      await completeForceAuthSignIn(target, page, signin, signinTokenCode, {
        email: credentials.email,
        password: credentials.password,
      });
      await page.waitForURL(/pair/);
      await expect(connectAnotherDevice.fxaConnected).toBeVisible();
    });

    test('blocked with an registered email, unregistered uid', async ({
      syncBrowserPages: {
        page,
        fxDesktopV3ForceAuth,
        connectAnotherDevice,
        secondaryEmail,
        settings,
        deleteAccount,
        signin,
        signinUnblock,
      },
      target,
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpBlocked();
      const nonBlockedEmail = await testAccountTracker.generateEmail();
      const uid = makeUid();
      await actAsLegacyDesktop(page);
      await fxDesktopV3ForceAuth.openWithReplacementParams(credentials, {
        uid,
      });
      await signin.fillOutPasswordForm(credentials.password);
      await expect(page).toHaveURL(/signin_unblock/);
      const code = await target.emailClient.getUnblockCode(credentials.email);
      await signinUnblock.fillOutCodeForm(code);

      await expect(page).toHaveURL(/pair/);
      await expect(connectAnotherDevice.fxaConnected).toBeVisible();

      // Change primary email to non-blocked email
      await settings.goto();
      await changePrimaryEmail(
        target,
        settings,
        secondaryEmail,
        nonBlockedEmail,
        credentials.email
      );
      await settings.deleteAccountButton.click();
      await deleteAccount.deleteAccount(credentials.password);

      await expect(
        page.getByText('Account deleted successfully')
      ).toBeVisible();
    });
  });
});

async function changePrimaryEmail(
  target: BaseTarget,
  settings: SettingsPage,
  secondaryEmail: SecondaryEmailPage,
  email: string,
  primaryEmail: string
): Promise<void> {
  await settings.secondaryEmail.addButton.click();
  await settings.confirmMfaGuard(primaryEmail);
  await secondaryEmail.fillOutEmail(email);
  const code: string = await target.emailClient.getVerifySecondaryCode(email);
  await secondaryEmail.fillOutVerificationCode(code);
  await settings.secondaryEmail.makePrimaryButton.click();

  await expect(settings.settingsHeading).toBeVisible();
  await expect(settings.alertBar).toHaveText(
    new RegExp(`${email}.*is now your primary email`)
  );
}
