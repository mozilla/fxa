/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { SettingsPage } from '../../pages/settings';
import { SigninPage } from '../../pages/signin';

test.describe('severity-2 #smoke', () => {
  test.describe('signin cached', () => {
    test('sign in twice, on second attempt email will be cached', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUp();
      const { email } = await signInAccount(
        target,
        page,
        settings,
        signin,
        credentials
      );

      await signin.clearSessionStorage();
      await page.goto(target.contentServerUrl);

      await expect(signin.cachedSigninSubmitButton).toBeVisible();
      await expect(page.getByText(email)).toBeVisible();

      await signin.signInButton.click();

      //Verify logged in on Settings page
      await expect(settings.settingsHeading).toBeVisible();
    });

    test('sign in with incorrect email case before normalization fix, on second attempt canonical form is used', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUp();
      const { email } = await signInAccount(
        target,
        page,
        settings,
        signin,
        credentials
      );

      await signin.clearSessionStorage();
      await page.goto(target.contentServerUrl);

      await page.waitForURL(target.contentServerUrl);

      await signin.denormalizeStoredEmail(email);

      await expect(signin.cachedSigninSubmitButton).toBeVisible();
      await expect(page.getByText(email)).toBeVisible();

      await signin.signInButton.click();

      //Verify logged in on Settings page
      await expect(settings.settingsHeading).toBeVisible();

      //Verify email is normalized
      await expect(settings.primaryEmail.status).toHaveText(email);
    });

    test('expired cached credentials', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);
      await signin.destroySession(credentials.email);
      await page.goto(target.contentServerUrl);

      //Check prefilled email
      await expect(page.getByText(credentials.email)).toBeVisible();
      await signin.signInButton.click();
      await expect(
        page.getByText('Session expired. Sign in to continue.')
      ).toBeVisible();

      await expect(signin.passwordTextbox).toBeVisible();
      await signin.fillOutPasswordForm(credentials.password);

      //Verify logged in on Settings page
      await expect(settings.settingsHeading).toBeVisible();
    });

    test('cached credentials that expire while on page', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);

      await page.goto(target.contentServerUrl);

      //Check prefilled email
      await expect(page.getByText(credentials.email)).toBeVisible();

      await signin.destroySession(credentials.email);
      await signin.signInButton.click();

      await expect(
        page.getByText('Session expired. Sign in to continue.')
      ).toBeVisible();

      await signin.fillOutPasswordForm(credentials.password);

      //Verify logged in on Settings page
      await expect(settings.settingsHeading).toBeVisible();
    });

    test('unverified cached signin redirects to confirm email', async ({
      target,
      syncBrowserPages: { confirmSignupCode, page, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpSync({
        lang: 'en',
        verified: false,
      });

      // Sign in to enter cached state
      await page.goto(target.contentServerUrl);
      await signin.fillOutEmailFirstForm(credentials.email);
      await signin.fillOutPasswordForm(credentials.password);
      await expect(page).toHaveURL(/confirm_signup_code/);
      await expect(confirmSignupCode.heading).toBeVisible();
      // but don't confirm the email and clear all received emails
      // this ensures that on the later cached signin we use the code from a new email
      await target.emailClient.clear(credentials.email);

      await page.goto(target.contentServerUrl);

      // Check prefilled email
      await expect(page.getByText(credentials.email)).toBeVisible();
      await signin.signInButton.click();

      // Cached signin should still go to email confirmation screen for unverified accounts
      await expect(page).toHaveURL(/confirm_signup_code/);

      // Fill the code and submit
      const code = await target.emailClient.getVerifyShortCode(
        credentials.email
      );
      await confirmSignupCode.fillOutCodeForm(code);

      // Verify logged in on Settings page
      await expect(settings.settingsHeading).toBeVisible();
    });

    test('sign in once, use a different account', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const credentials1 = await testAccountTracker.signUp();
      const credentials2 = await testAccountTracker.signUp();

      await signInAccount(target, page, settings, signin, credentials2);

      await page.goto(target.contentServerUrl);

      //Check prefilled email
      await expect(page.getByText(credentials2.email)).toBeVisible();

      await signin.useDifferentAccountLink.click();
      await signin.fillOutEmailFirstForm(credentials1.email);
      await signin.fillOutPasswordForm(credentials1.password);

      //Verify logged in on Settings page
      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.primaryEmail.status).toHaveText(credentials1.email);
      await settings.signOut();

      await expect(signin.cachedSigninSubmitButton).toBeVisible();

      // Check that suggested cached account is the sync account
      await expect(page.getByText(credentials2.email)).toBeVisible();
    });

    test('signs in the account on the page after another tab signs in a different account', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const shown = await testAccountTracker.signUp();
      const other = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, shown);
      await page.goto(`${target.contentServerUrl}/signin`);
      await expect(signin.cachedSigninSubmitButton).toBeVisible();

      await signInInAnotherTab(target, page, other);

      await expect(page.getByText(shown.email)).toBeVisible();
      await signin.cachedSigninSubmitButton.click();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.primaryEmail.status).toHaveText(shown.email);
    });

    test('asks for the password of the account on the page when its session expires after another tab signs in a different account', async ({
      target,
      syncBrowserPages: { page, settings, signin },
      testAccountTracker,
    }) => {
      const shown = await testAccountTracker.signUp();
      const other = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, shown);
      await page.goto(`${target.contentServerUrl}/signin`);
      await expect(signin.cachedSigninSubmitButton).toBeVisible();

      await signInInAnotherTab(target, page, other);
      await signin.destroySession(shown.email);
      await signin.cachedSigninSubmitButton.click();

      await expect(signin.passwordTextbox).toBeVisible();
      await expect(page.getByText(shown.email)).toBeVisible();
      const otherAccount = await signin.getAccountFromLocalStorage(other.email);
      expect(otherAccount?.sessionToken).toBeTruthy();

      await signin.fillOutPasswordForm(shown.password);
      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.primaryEmail.status).toHaveText(shown.email);
    });
  });
});

async function signInInAnotherTab(
  target: BaseTarget,
  page: Page,
  credentials: Credentials
) {
  const tab = await page.context().newPage();
  const signin = new SigninPage(tab, target);
  await tab.goto(target.contentServerUrl);
  await signin.useDifferentAccountLink.click();
  await signin.fillOutEmailFirstForm(credentials.email);
  await signin.fillOutPasswordForm(credentials.password);
  await expect(new SettingsPage(tab, target).settingsHeading).toBeVisible();
  await tab.close();
}

async function signInAccount(
  target: BaseTarget,
  page: Page,
  settings: SettingsPage,
  signin: SigninPage,
  credentials: Credentials
): Promise<Credentials> {
  await page.goto(target.contentServerUrl);
  await page.waitForURL(target.contentServerUrl);
  await signin.fillOutEmailFirstForm(credentials.email);
  await signin.fillOutPasswordForm(credentials.password);
  await page.waitForURL(/settings/);

  //Verify logged in on Settings page
  await expect(settings.settingsHeading).toBeVisible();

  return credentials;
}
