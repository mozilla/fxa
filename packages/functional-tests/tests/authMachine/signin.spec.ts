/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { getTotpCode } from '../../lib/totp';
import { SigninPage } from '../../pages/signin';
import { expectMachineState } from './helpers';

test.skip(
  ({ target }) => target.name === 'production',
  'URL override is off in production'
);

test.describe('severity-3 auth machine: signin', () => {
  test('verified account signs in to Settings', async ({
    page,
    pages: { settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await gotoWithFlows(signin, 'signin');
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectSigninMachineOn(page);
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('unverified session confirms a token code, then reaches Settings', async ({
    target,
    page,
    pages: { settings, signin, signinTokenCode },
    testAccountTracker,
  }) => {
    // The `sync` email prefix makes the auth server force sign-in confirmation.
    const { email, password } = await testAccountTracker.signUpSync();

    await gotoWithFlows(signin, 'signin');
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/signin_token_code/);
    const code = await target.emailClient.getVerifyLoginCode(email);
    await expectSigninMachineOn(page);
    await expectMachineState(page, 'verify.tokenCode');
    await signinTokenCode.fillOutCodeForm(code);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('TOTP account confirms a TOTP code, then reaches Settings', async ({
    page,
    pages: { settings, signin, signinTotpCode, totp },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();

    await gotoWithFlows(signin, 'signin');
    await signin.fillOutEmailFirstForm(credentials.email);
    await signin.fillOutPasswordForm(credentials.password);
    await expect(settings.settingsHeading).toBeVisible();

    await settings.totp.addButton.click();
    await settings.confirmMfaGuard(credentials.email);
    const { secret } =
      await totp.setUpTwoStepAuthWithQrAndBackupCodesChoice(credentials);
    await expect(settings.totp.status).toHaveText('Enabled');
    await settings.signOut();

    await gotoWithFlows(signin, 'signin');
    await signin.fillOutEmailFirstForm(credentials.email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(credentials.password);

    await expect(page).toHaveURL(/signin_totp_code/);
    await expectSigninMachineOn(page);
    await expectMachineState(page, 'verify.totp');
    await signinTotpCode.fillOutCodeForm(await getTotpCode(secret));

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('blocked account confirms an unblock code, then reaches Settings', async ({
    target,
    page,
    pages: { deleteAccount, settings, signin, signinUnblock },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUpBlocked();

    await gotoWithFlows(signin, 'signin');
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/signin_unblock/);
    const code = await target.emailClient.getUnblockCode(email);
    await expectSigninMachineOn(page);
    await expectMachineState(page, 'unblock');
    await signinUnblock.fillOutCodeForm(code);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();

    // The fixture teardown cannot sign in to a blocked account to delete it.
    await settings.deleteAccountButton.click();
    await deleteAccount.deleteAccount(password);
    await expect(page.getByText('Account deleted successfully')).toBeVisible();
  });

  test('cached account signs in without a password', async ({
    page,
    pages: { settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await gotoWithFlows(signin, 'signin');
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectMachineState(page, 'authenticating');
    await signin.fillOutPasswordForm(password);
    await expect(settings.settingsHeading).toBeVisible();

    await signin.clearSessionStorage();
    await gotoWithFlows(signin, 'signin');
    await expect(signin.cachedSigninSubmitButton).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
    await expectSigninMachineOn(page);
    await expectMachineState(page, 'authenticating');
    await signin.cachedSigninSubmitButton.click();

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('authMachineFlows=none signs in to Settings with the machine off', async ({
    page,
    pages: { settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await gotoWithFlows(signin, 'none');
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expect(page.locator('html')).not.toHaveAttribute('data-auth-machine');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
    await expect(page.locator('html')).not.toHaveAttribute('data-auth-machine');
  });
});

// `signin.goto` also adds force_passwordless=false.
function gotoWithFlows(signin: SigninPage, flows: 'signin' | 'none') {
  return signin.goto('/', new URLSearchParams({ authMachineFlows: flows }));
}

// Without this check, a test passes on the legacy path when the override is ignored.
async function expectSigninMachineOn(page: Page) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine',
    /signin/
  );
}
