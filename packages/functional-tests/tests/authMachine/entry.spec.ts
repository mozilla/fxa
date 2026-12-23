/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { SigninPage } from '../../pages/signin';

const FLOWS = 'entry,signin';

test.skip(
  ({ target }) => target.name === 'production',
  'URL override is off in production'
);

test.describe('severity-3 auth machine: entry', () => {
  test('email-first sends an account with a password to the password form', async ({
    page,
    pages: { settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await gotoWithFlows(signin);
    await signin.fillOutEmailFirstForm(email);
    await expect(signin.passwordTextbox).toBeVisible();
    await expectEntryState(page, 'authenticating.password');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('email-first sends a cached account to the cached sign-in', async ({
    page,
    pages: { settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();
    await gotoWithFlows(signin);
    await signin.fillOutEmailFirstForm(email);
    await signin.fillOutPasswordForm(password);
    await expect(settings.settingsHeading).toBeVisible();

    await signin.clearSessionStorage();
    await gotoWithFlows(signin);
    await expect(signin.cachedSigninSubmitButton).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
    await expectEntryState(page, 'authenticating.cached');
    await signin.cachedSigninSubmitButton.click();

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('expired cached session falls back to the password form', async ({
    page,
    pages: { settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();
    await gotoWithFlows(signin);
    await signin.fillOutEmailFirstForm(email);
    await signin.fillOutPasswordForm(password);
    await expect(settings.settingsHeading).toBeVisible();

    await signin.clearSessionStorage();
    await gotoWithFlows(signin);
    await expect(signin.cachedSigninSubmitButton).toBeVisible();
    await signin.destroySession(email);
    await signin.cachedSigninSubmitButton.click();

    await expect(signin.passwordTextbox).toBeVisible();
    await expect(page.getByText('Session expired')).toBeVisible();
    await expectEntryState(page, 'authenticating.password');
    await signin.fillOutPasswordForm(password);

    await expect(page).toHaveURL(/settings/);
    await expect(settings.settingsHeading).toBeVisible();
  });

  test('login_hint skips the email form', async ({
    page,
    pages: { relier, signin },
    testAccountTracker,
  }) => {
    const { email } = await testAccountTracker.signUp();

    await relier.goto(`authMachineFlows=${FLOWS}&login_hint=${email}`);
    await relier.clickEmailFirst();

    await expect(signin.passwordTextbox).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
    await expectEntryState(page, 'authenticating.password');
  });

  test('existing passwordless account goes to the code page', async ({
    target,
    page,
    pages: { relier, signin, signinPasswordlessCode },
    testAccountTracker,
  }) => {
    const { email } = await testAccountTracker.signUpPasswordless();

    await relier.goto(`authMachineFlows=${FLOWS}`);
    await relier.clickEmailFirst();
    await signin.fillOutEmailFirstForm(email);

    await expect(page).toHaveURL(/signin_passwordless_code/);
    await expect(signinPasswordlessCode.heading).toBeVisible();
    await expectEntryState(page, 'authenticating.passwordlessCode');
    const code = await target.emailClient.getPasswordlessSigninCode(email);
    await signinPasswordlessCode.fillOutCodeForm(code);

    expect(await relier.isLoggedIn()).toBe(true);
  });

  test('prompt=none without a signed-in user shows the email form', async ({
    page,
    pages: { relier, signin },
  }) => {
    // With return_on_error=true, the user goes back to the relier.
    await relier.goto(`authMachineFlows=${FLOWS}&return_on_error=false`);
    await relier.signInPromptNone();

    await expect(page).toHaveURL(/\/oauth\?/);
    await expect(signin.emailTextbox).toBeVisible();
    await expectEntryState(page, 'identifying.emailFirst');
  });
});

// `signin.goto` also adds force_passwordless=false.
function gotoWithFlows(signin: SigninPage) {
  return signin.goto('/', new URLSearchParams({ authMachineFlows: FLOWS }));
}

// Without this check, a test passes on the legacy path when the override is ignored.
async function expectEntryState(page: Page, state: string) {
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-auth-machine', /\bentry\b/);
  await expect(html).toHaveAttribute('data-auth-machine-state', state);
}
