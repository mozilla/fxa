/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { signUpAndSwapPrimaryEmail } from '../../lib/primaryEmailSwap';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { SettingsPage } from '../../pages/settings';
import { SigninPage } from '../../pages/signin';

test.describe('severity-1 #smoke', () => {
  test.describe('change password tests', () => {
    test('change password with an incorrect old password', async ({
      target,
      pages: { page, changePassword, settings, signin },
      testAccountTracker,
      gleanEventsHelper,
    }) => {
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);
      const newPassword = testAccountTracker.generatePassword();

      // Enter incorrect old password and verify the banner error
      await settings.password.changeButton.click();

      await settings.confirmMfaGuard(credentials.email);

      await changePassword.fillOutChangePassword(
        'Incorrect Password',
        newPassword
      );

      await expect(changePassword.errorBanner).toHaveText('Incorrect password');
      await expect(
        changePassword.currentPasswordTextbox
      ).toHaveAccessibleDescription(/Incorrect password/);
      await gleanEventsHelper.waitForEvent(
        'account_pref_change_password_error'
      );
    });

    for (const version of [1, 2] as const) {
      test(`v${version} account: change password with an incorrect old password after a primary email swap`, async ({
        target,
        pages: { page, changePassword, settings, signin },
        testAccountTracker,
      }) => {
        const { account, primaryEmail } = await signUpAndSwapPrimaryEmail(
          target,
          testAccountTracker,
          version
        );
        await page.goto(`${target.contentServerUrl}?stretch=${version}`);
        await signin.fillOutEmailFirstForm(primaryEmail);
        await signin.fillOutPasswordForm(account.password);
        await expect(settings.settingsHeading).toBeVisible();

        await settings.password.changeButton.click();
        await settings.confirmMfaGuard(primaryEmail);
        await changePassword.fillOutChangePassword(
          testAccountTracker.generatePassword(),
          testAccountTracker.generatePassword()
        );

        await expect(changePassword.errorBanner).toHaveText(
          'Incorrect password'
        );
        await expect(page.getByText('Incorrect email case')).toBeHidden();

        await settings.goto();
        await settings.signOut();
        await page.goto(`${target.contentServerUrl}?stretch=${version}`);
        await signin.fillOutEmailFirstForm(primaryEmail);
        await signin.fillOutPasswordForm(account.password);
        await expect(settings.settingsHeading).toBeVisible();
      });
    }

    test('change password with a correct password', async ({
      target,
      pages: { page, changePassword, settings, signin },
      testAccountTracker,
      gleanEventsHelper,
    }) => {
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);
      const initialPassword = credentials.password;
      const newPassword = testAccountTracker.generatePassword();

      // Enter the correct old password and verify that change password is successful
      await settings.password.changeButton.click();

      await settings.confirmMfaGuard(credentials.email);

      await changePassword.fillOutChangePassword(initialPassword, newPassword);

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.alertBar).toHaveText('Password updated');

      // Account already has a password, so the change password CTA should
      // emit reason='change' (vs 'create' for passwordless accounts).
      const submitPing = await gleanEventsHelper.waitForEvent(
        'account_pref_change_password_submit'
      );
      expect(submitPing.extras.reason).toBe('change');
      for (const event of ['view', 'engage', 'form_submit', 'success']) {
        await gleanEventsHelper.waitForEvent(
          `account_pref_change_password_${event}`
        );
      }

      // Sign out and login with new password
      await settings.signOut();
      await signin.fillOutEmailFirstForm(credentials.email);
      await signin.fillOutPasswordForm(newPassword);

      await expect(settings.primaryEmail.status).toHaveText(credentials.email);

      // Update credentials for account cleanup
      credentials.password = newPassword;
    });

    test('re-prompts for MFA on a subsequent change after the session token rotates', async ({
      target,
      pages: { page, changePassword, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);
      const secondPassword = testAccountTracker.generatePassword();
      const thirdPassword = testAccountTracker.generatePassword();

      // First change: satisfy the MFA guard, which caches a `password`-scope JWT.
      await settings.password.changeButton.click();
      await settings.confirmMfaGuard(credentials.email);
      await changePassword.fillOutChangePassword(
        credentials.password,
        secondPassword
      );
      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.alertBar).toHaveText('Password updated');
      credentials.password = secondPassword;

      // The successful change rotates the session token, which every cached MFA
      // JWT derives from via its `stid` claim. Those JWTs are now dead, so the
      // next protected action must re-prompt for MFA rather than reuse them.
      await settings.password.changeButton.click();
      await expect(settings.mfaGuardHeading).toBeVisible();

      // The recovered flow still completes once the new MFA code is confirmed.
      await settings.confirmMfaGuard(credentials.email);
      await changePassword.fillOutChangePassword(
        credentials.password,
        thirdPassword
      );
      await expect(settings.alertBar).toHaveText('Password updated');
      credentials.password = thirdPassword;
    });

    test(
      'reset password via settings works',
      { tag: '@C1819505' },
      async ({
        target,
        pages: { page, changePassword, resetPassword, settings, signin },
        testAccountTracker,
      }) => {
        const credentials = await testAccountTracker.signUp();
        await signInAccount(target, page, settings, signin, credentials);

        await settings.goto();

        await settings.password.changeButton.click();

        await settings.confirmMfaGuard(credentials.email);

        await expect(changePassword.changePasswordHeading).toBeVisible();

        await changePassword.forgotPasswordLink.click();

        await expect(resetPassword.resetPasswordHeading).toBeVisible();
      }
    );

    test('create password for a passwordless account', async ({
      target,
      pages: { page, changePassword, settings, signin, signinPasswordlessCode },
      testAccountTracker,
      gleanEventsHelper,
    }, { project }) => {
      test.skip(
        project.name !== 'local',
        'The passwordlessEnabled config flag is off on stage and production.'
      );
      const { email, password } = await testAccountTracker.signUpPasswordless();
      await signin.clearCache();
      await page.goto(target.contentServerUrl);
      await signin.fillOutEmailFirstForm(email);
      await page.waitForURL(/signin_passwordless_code/);
      const code = await target.emailClient.getPasswordlessSigninCode(email);
      await signinPasswordlessCode.fillOutCodeForm(code);
      await expect(settings.settingsHeading).toBeVisible();

      await settings.password.changeButton.click();
      await settings.confirmMfaGuard(email);
      await expect(
        page.getByRole('heading', { name: 'Create password' })
      ).toBeVisible();
      await changePassword.newPasswordTextbox.fill(password);
      await changePassword.confirmPasswordTextbox.fill(password);
      await changePassword.saveButton.click();

      await expect(settings.alertBar).toHaveText('Password set');
      for (const event of ['view', 'engage', 'submit', 'success']) {
        await gleanEventsHelper.waitForEvent(
          `account_pref_create_password_${event}`
        );
      }
    });
  });
});

async function signInAccount(
  target: BaseTarget,
  page: Page,
  settings: SettingsPage,
  signin: SigninPage,
  credentials: Credentials
): Promise<void> {
  await page.goto(target.contentServerUrl);
  await signin.fillOutEmailFirstForm(credentials.email);
  await signin.fillOutPasswordForm(credentials.password);
  await page.waitForURL(/settings/);
  //Verify logged in on Settings page
  await expect(settings.settingsHeading).toBeVisible();
}
