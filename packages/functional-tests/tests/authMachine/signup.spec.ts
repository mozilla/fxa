/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FirefoxCommand } from '../../lib/channels';
import { Page, expect, test } from '../../lib/fixtures/standard';
import { gotoSyncSession } from '../../lib/sync-helpers';
import { Credentials } from '../../lib/targets/base';

const FLOWS = 'signup,inlineSetup,signin';

// 123done forwards its query to the authorization request.
const RELIER_QUERY = `authMachineFlows=${FLOWS}&force_passwordless=false`;

test.skip(
  ({ target }) => target.name === 'production',
  'URL override is off in production'
);

test.describe('severity-3 auth machine: signup', () => {
  test('new account confirms a code, then reaches Settings', async ({
    target,
    page,
    pages: { confirmSignupCode, settings, signup },
    testAccountTracker,
  }) => {
    const { email, password } =
      testAccountTracker.generateSignupAccountDetails();

    // `signup.goto` also adds force_passwordless=false.
    await signup.goto('/', new URLSearchParams({ authMachineFlows: FLOWS }));
    await signup.fillOutEmailForm(email);
    await signup.fillOutSignupForm(password);

    await expect(page).toHaveURL(/confirm_signup_code/);
    await expectSignupMachineOn(page);
    await expectMachineState(page, 'verifying.signupCode');
    const code = await target.emailClient.getVerifyShortCode(email);
    await confirmSignupCode.fillOutCodeForm(code);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('new Sync desktop account confirms a code, then reaches the Sync confirmation page', async ({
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

    // Firefox makes the OAuth state, and /pair drops extra params, so add the flows after it.
    await gotoSyncSession(page, target);
    await expect(signup.emailTextbox).toBeVisible();
    const params = new URL(page.url()).searchParams;
    params.set('authMachineFlows', FLOWS);
    await signup.goto('/', params);
    await signup.fillOutEmailForm(email);
    await signup.fillOutSyncSignupForm(password);

    await expect(page).toHaveURL(/confirm_signup_code/);
    await expectSignupMachineOn(page);
    await expectMachineState(page, 'verifying.signupCode');
    const code = await target.emailClient.getVerifyShortCode(email);
    await confirmSignupCode.fillOutCodeForm(code);

    await expect(page).toHaveURL(/signup_confirmed_sync/);
    await expect(signupConfirmedSync.bannerConfirmed).toBeVisible();
    await expectMachineState(page, 'finalizing.signupConfirmedSync');
    await signup.checkWebChannelMessage(FirefoxCommand.OAuthLogin);
  });

  test('new account confirms a code, then returns to the relier', async ({
    target,
    page,
    pages: { confirmSignupCode, relier, signup },
    testAccountTracker,
  }) => {
    const { email, password } =
      testAccountTracker.generateSignupAccountDetails();

    await relier.goto(RELIER_QUERY);
    await relier.clickEmailFirst();
    await signup.fillOutEmailForm(email);
    await signup.fillOutSignupForm(password);

    await expect(page).toHaveURL(/confirm_signup_code/);
    await expectSignupMachineOn(page);
    await expectMachineState(page, 'verifying.signupCode');
    const code = await target.emailClient.getVerifyShortCode(email);
    await confirmSignupCode.fillOutCodeForm(code);

    expect(await relier.isLoggedIn()).toBe(true);
  });

  test('new account sets up TOTP and backup codes for a relier that requires 2FA', async ({
    target,
    page,
    pages: { confirmSignupCode, inlineTotpSetup, relier, signup, totp },
    testAccountTracker,
  }) => {
    const credentials = testAccountTracker.generateSignupAccountDetails();
    const { email, password } = credentials;

    await relier.goto(RELIER_QUERY);
    await relier.clickRequire2FA();
    await signup.fillOutEmailForm(email);
    await signup.fillOutSignupForm(password);

    await expect(page).toHaveURL(/confirm_signup_code/);
    await expectSignupMachineOn(page);
    await expectMachineState(page, 'verifying.signupCode');
    const code = await target.emailClient.getVerifyShortCode(email);
    await confirmSignupCode.fillOutCodeForm(code);

    await expect(page).toHaveURL(/inline_totp_setup/);
    await expectMachineState(page, 'provisioning.inlineTotp');
    // The recovery method choice shows only when the recovery phone is available.
    const { sessionToken } = await target.authClient.signIn(email, password);
    const { available } =
      await target.authClient.recoveryPhoneAvailable(sessionToken);
    // This stores the TOTP secret on `credentials`, which the fixture teardown needs.
    await totp.completeInlineSetupWithBackupCodes(
      inlineTotpSetup,
      credentials as Credentials,
      available
    );

    expect(await relier.isLoggedIn()).toBe(true);
  });
});

// Without this check, a test passes on the legacy path when the override is ignored.
async function expectSignupMachineOn(page: Page) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine',
    /\bsignup\b/
  );
}

// Only an event that the machine accepts writes this attribute.
async function expectMachineState(page: Page, state: string) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine-state',
    state
  );
}
