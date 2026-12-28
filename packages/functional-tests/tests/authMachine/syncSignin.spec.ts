/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { enableTotpOnAccount } from '../../lib/pairing-helpers';
import {
  syncDesktopOAuthQueryParams,
  syncDesktopV3QueryParams,
} from '../../lib/query-params';
import { gotoSyncSession } from '../../lib/sync-helpers';
import { getTotpCode } from '../../lib/totp';
import { SigninPage } from '../../pages/signin';
import { expectMachineState } from './helpers';

test.skip(
  ({ target }) => target.name === 'production',
  'URL override is off in production'
);

test.describe('severity-3 auth machine: Sync signin', () => {
  for (const { name, route, query } of [
    {
      name: 'OAuth native',
      route: '/authorization',
      query: syncDesktopOAuthQueryParams,
    },
    { name: 'desktop v3', route: '/', query: syncDesktopV3QueryParams },
  ]) {
    test(`${name}: verified account signs in to Sync`, async ({
      syncOAuthBrowserPages: { page, signin, connectAnotherDevice },
      testAccountTracker,
    }) => {
      const { email, password } = await testAccountTracker.signUp();

      await gotoWithFlows(signin, route, query);
      await signin.fillOutEmailFirstForm(email);
      await expect(signin.passwordTextbox).toBeVisible();
      await expectSyncMachineOn(page);
      await expectMachineState(page, 'authenticating');
      await signin.fillOutPasswordForm(password);

      await expect(connectAnotherDevice.fxaConnected).toBeVisible();
    });

    test(`${name}: TOTP account confirms a TOTP code, then signs in to Sync`, async ({
      target,
      syncOAuthBrowserPages: {
        page,
        signin,
        signinTotpCode,
        connectAnotherDevice,
      },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUp();
      const secret = await enableTotpOnAccount(
        target.authClient,
        await testAccountTracker.getMfaJwtForScope(
          '2fa',
          credentials.sessionToken,
          credentials.email
        )
      );
      // The fixture teardown needs the secret to delete the account.
      credentials.secret = secret;

      await gotoWithFlows(signin, route, query);
      await signin.fillOutEmailFirstForm(credentials.email);
      await expect(signin.passwordTextbox).toBeVisible();
      await expectMachineState(page, 'authenticating');
      await signin.fillOutPasswordForm(credentials.password);

      await expect(page).toHaveURL(/signin_totp_code/);
      await expectSyncMachineOn(page);
      await expectMachineState(page, 'verify.totp');
      await signinTotpCode.fillOutCodeForm(await getTotpCode(secret));

      await expect(connectAnotherDevice.fxaConnected).toBeVisible();
    });
  }

  test('OAuth native: unverified session confirms a token code, then signs in to Sync', async ({
    target,
    syncOAuthBrowserPages: {
      page,
      signin,
      signinTokenCode,
      connectAnotherDevice,
    },
    testAccountTracker,
  }) => {
    // The `sync` email prefix makes the auth server force sign-in confirmation.
    const { email, password } = await testAccountTracker.signUpSync();

    // After a token code, Firefox needs an OAuth state that it made itself.
    await gotoSyncSession(page, target);
    await expect(signin.emailTextbox).toBeVisible();
    await gotoWithFlows(signin, '/', new URL(page.url()).searchParams);
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/signin_token_code/);
    const code = await target.emailClient.getVerifyLoginCode(email);
    await expectSyncMachineOn(page);
    await expectMachineState(page, 'verify.tokenCode');
    await signinTokenCode.fillOutCodeForm(code);

    await expect(connectAnotherDevice.fxaConnected).toBeVisible();
  });

  test('desktop v3: unverified session confirms a token code, then goes to the pair page', async ({
    target,
    syncOAuthBrowserPages: { page, signin, signinTokenCode },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUpSync();

    await gotoWithFlows(signin, '/', syncDesktopV3QueryParams);
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/signin_token_code/);
    const code = await target.emailClient.getVerifyLoginCode(email);
    await expectSyncMachineOn(page);
    await expectMachineState(page, 'verify.tokenCode');

    // Firefox 147+ follows a v3 token code with an OAuth sign-in, so the test stops at /pair.
    await Promise.all([
      page.waitForURL(/\/pair\?.*context=fx_desktop_v3/),
      signinTokenCode.fillOutCodeForm(code),
    ]);
  });
});

function gotoWithFlows(
  signin: SigninPage,
  route: string,
  query: URLSearchParams
) {
  // `signin.goto` changes its params, so give it a copy of the shared object.
  const params = new URLSearchParams(query);
  params.set('authMachineFlows', 'signin,signinSync');
  return signin.goto(route, params);
}

// Without this check, a test passes on the legacy path when the override is ignored.
async function expectSyncMachineOn(page: Page) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine',
    /\bsigninSync\b/
  );
}
