/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FirefoxCommand } from '../../lib/channels';
import { expect, test } from '../../lib/fixtures/standard';
import { syncDesktopOAuthQueryParams } from '../../lib/query-params';
import { gotoSyncSession } from '../../lib/sync-helpers';

test.describe('severity-1 #smoke', () => {
  test.describe('signup react', () => {
    test('signup oauth', async ({
      page,
      target,
      pages: { confirmSignupCode, relier, signup },
      testAccountTracker,
    }) => {
      const { email, password } =
        testAccountTracker.generateSignupAccountDetails();

      await relier.goto('force_passwordless=false');

      await relier.clickEmailFirst();

      await signup.fillOutEmailForm(email);
      await signup.fillOutSignupForm(password);
      await expect(page).toHaveURL(/confirm_signup_code/);
      const code = await target.emailClient.getVerifyShortCode(email);
      await confirmSignupCode.fillOutCodeForm(code);

      // expect to be redirected to relier after confirming signup code
      await expect(page).toHaveURL(target.relierUrl);
      expect(await relier.isLoggedIn()).toBe(true);

      await relier.signOut();
    });

    test('signup oauth with missing redirect_uri', async ({
      page,
      target,
      pages: { confirmSignupCode, relier, signup },
      testAccountTracker,
    }) => {
      const { email, password } =
        testAccountTracker.generateSignupAccountDetails();

      await relier.goto('force_passwordless=false');

      await relier.clickEmailFirst();

      // wait for navigation, and get search params
      await expect(signup.emailTextbox).toBeVisible();
      const path = new URL(page.url()).pathname;
      const params = new URL(page.url()).searchParams;
      params.delete('redirect_uri');

      // reload email-first page without redirect_uri
      await page.goto(`${target.contentServerUrl}${path}?${params.toString()}`);
      // expect the url to no longer contain a redirect uri
      await expect(page).toHaveURL(/^((?!redirect_uri).)*$/);

      await signup.fillOutEmailForm(email);
      await signup.fillOutSignupForm(password);
      await expect(page).toHaveURL(/confirm_signup_code/);
      const code = await target.emailClient.getVerifyShortCode(email);
      await confirmSignupCode.fillOutCodeForm(code);
      // redirectUri should have fallen back to the clientInfo config redirect URI
      // Expect to be redirected to relier
      await page.waitForURL(target.relierUrl);

      expect(await relier.isLoggedIn()).toBe(true);

      await relier.signOut();
    });

    test('signup oauth webchannel with Sync desktop', async ({
      target,
      syncOAuthBrowserPages: {
        confirmSignupCode,
        page,
        signup,
        signupConfirmedSync,
      },
      testAccountTracker,
    }) => {
      const { email, password } =
        testAccountTracker.generateSignupAccountDetails();

      // Real /pair handshake so Firefox derives real Sync keys.
      await gotoSyncSession(page, target);
      await page.waitForURL(/action=email/, { timeout: 15000 });

      await signup.fillOutEmailForm(email);

      await expect(signup.passwordTextbox).toBeVisible();

      await signup.fillOutSyncSignupForm(password);

      await expect(page).toHaveURL(/confirm_signup_code/);

      const code = await target.emailClient.getVerifyShortCode(email);
      await confirmSignupCode.fillOutCodeForm(code);

      await expect(page).toHaveURL(/signup_confirmed_sync/);
      await signupConfirmedSync.clickPairLink();

      await expect(page).toHaveURL(/pair/);
      await expect(page.getByText(/Account created/)).toBeVisible();
      await signup.checkWebChannelMessage(FirefoxCommand.OAuthLogin);
    });

    test('signup oauth webchannel with Sync desktop and send-tab entrypoint skips signup_confirmed_sync', async ({
      target,
      syncOAuthBrowserPages: { confirmSignupCode, page, signup, signin },
      testAccountTracker,
    }) => {
      const { email, password } =
        testAccountTracker.generateSignupAccountDetails();

      const sendTabParams = new URLSearchParams(syncDesktopOAuthQueryParams);
      sendTabParams.set('entrypoint', 'send-tab-toolbar-icon');

      await signup.goto('/', sendTabParams);

      await signup.fillOutEmailForm(email);

      await expect(signup.passwordTextbox).toBeVisible();

      await signup.fillOutSyncSignupForm(password);

      await expect(page).toHaveURL(/confirm_signup_code/);

      const code = await target.emailClient.getVerifyShortCode(email);
      await confirmSignupCode.fillOutCodeForm(code);

      // FF147+: the send-tab signup skips signup_confirmed_sync and chains into
      // an OAuth re-auth to derive Sync keys, landing on /pair once complete.
      await signin.fillOutPasswordForm(password);
      await page.waitForURL(/pair/);
      await expect(page.getByText('Signed in successfully!')).toBeVisible();
      await signup.checkWebChannelMessage(FirefoxCommand.OAuthLogin);
    });
  });
});
