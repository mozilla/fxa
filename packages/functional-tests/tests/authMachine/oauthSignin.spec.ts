/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { enableTotpOnAccount } from '../../lib/pairing-helpers';
import { getTotpCode } from '../../lib/totp';
import { expectMachineState } from './helpers';

// 123done forwards its query to the authorization request.
const RELIER_QUERY =
  'authMachineFlows=signin,signinOAuth&force_passwordless=false';

test.skip(
  ({ target }) => target.name === 'production',
  'URL override is off in production'
);

test.describe('severity-3 auth machine: OAuth signin', () => {
  test('verified account signs in to the relier', async ({
    page,
    pages: { relier, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await relier.goto(RELIER_QUERY);
    await relier.clickEmailFirst();
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectOAuthMachineOn(page);
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);

    expect(await relier.isLoggedIn()).toBe(true);
  });

  test('relier that requires TOTP gets a sign-in with a TOTP code', async ({
    target,
    page,
    pages: { relier, signin, signinTotpCode },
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

    await relier.goto(RELIER_QUERY);
    await relier.clickRequire2FA();
    await signin.fillOutEmailFirstForm(credentials.email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(credentials.password);

    await expect(page).toHaveURL(/signin_totp_code/);
    await expectOAuthMachineOn(page);
    await expectMachineState(page, 'verify.totp');
    await signinTotpCode.fillOutCodeForm(await getTotpCode(secret));

    expect(await relier.isLoggedIn()).toBe(true);
  });
});

// Without this check, a test passes on the legacy path when the override is ignored.
async function expectOAuthMachineOn(page: Page) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine',
    /\bsigninOAuth\b/
  );
}
