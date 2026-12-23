/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { EmailType } from '../../lib/email';
import { Page, expect, newPages, test } from '../../lib/fixtures/standard';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { SettingsPage } from '../../pages/settings';
import { ChangePasswordPage } from '../../pages/settings/changePassword';
import { SecondaryEmailPage } from '../../pages/settings/secondaryEmail';
import { SigninPage } from '../../pages/signin';

test.describe('severity-1 #smoke', () => {
  test.describe('change primary email tests', () => {
    test(
      'change primary email and login',
      { tag: '@C1819507' },
      async ({
        target,
        pages: { page, secondaryEmail, settings, signin },
        testAccountTracker,
      }) => {
        const credentials = await testAccountTracker.signUpAndPrimeMfa({
          scopes: 'email',
        });
        await signInAccount(target, page, settings, signin, credentials);
        const initialEmail = credentials.email;
        const newEmail = testAccountTracker.generateEmail();

        await settings.goto();

        await changePrimaryEmail(
          target,
          settings,
          secondaryEmail,
          newEmail,
          credentials
        );

        await settings.signOut();

        // Sign in with old primary email fails
        await signin.fillOutEmailFirstForm(initialEmail);
        await signin.fillOutPasswordForm(credentials.password);

        await expect(
          page.getByText('Primary account email required for sign-in')
        ).toBeVisible();

        // Success signing in with New email
        await signin.useDifferentAccountLink.click();
        await signin.fillOutEmailFirstForm(newEmail);
        await signin.fillOutPasswordForm(credentials.password);

        await expect(settings.primaryEmail.status).toHaveText(newEmail);
      }
    );

    test('change primary email, password and login', async ({
      target,
      pages: { page, changePassword, secondaryEmail, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      await signInAccount(target, page, settings, signin, credentials);
      const initialPassword = credentials.password;
      const newEmail = testAccountTracker.generateEmail();
      const newPassword = testAccountTracker.generatePassword();

      await settings.goto();

      await changePrimaryEmail(
        target,
        settings,
        secondaryEmail,
        newEmail,
        credentials
      );

      await setNewPassword(
        settings,
        changePassword,
        initialPassword,
        newPassword,
        target,
        newEmail,
        credentials
      );

      await settings.signOut();

      // Sign in with old password
      await expect(signin.emailTextbox).toBeVisible();
      await signin.fillOutEmailFirstForm(newEmail);
      await signin.fillOutPasswordForm(initialPassword);

      await expect(page.getByText('Incorrect password')).toBeVisible();

      // Sign in with new password
      await signin.fillOutPasswordForm(newPassword);

      await expect(settings.primaryEmail.status).toHaveText(newEmail);
    });

    test('change primary email, change password, login, change email and login', async ({
      target,
      pages: { page, changePassword, secondaryEmail, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      await signInAccount(target, page, settings, signin, credentials);
      const initialEmail = credentials.email;
      const initialPassword = credentials.password;
      const secondEmail = testAccountTracker.generateEmail();
      const newPassword = testAccountTracker.generatePassword();

      await settings.goto();

      await changePrimaryEmail(
        target,
        settings,
        secondaryEmail,
        secondEmail,
        credentials
      );

      await setNewPassword(
        settings,
        changePassword,
        initialPassword,
        newPassword,
        target,
        secondEmail,
        credentials
      );

      await settings.signOut();

      // Sign in with new password
      await signin.fillOutEmailFirstForm(secondEmail);
      await signin.fillOutPasswordForm(newPassword);

      // Clear stale MFA OTP codes from the password change step
      await target.emailClient.clear(secondEmail);

      // makePrimaryButton is wrapped in MfaGuard(scope="email").
      // After sign-out + sign-in, the JWT cache is cleared, so the MFA modal appears.
      await settings.secondaryEmail.makePrimaryButton.click();
      await settings.confirmMfaGuard(secondEmail);

      // The primary email is back to the initial one, so cleanup needs it
      // again. Set it before the assertion, not after.
      credentials.email = initialEmail;

      await expect(settings.alertBar).toHaveText(
        new RegExp(`${initialEmail}.*is now your primary email`)
      );

      await settings.signOut();

      // Login with primary email and new password
      await signin.fillOutEmailFirstForm(initialEmail);
      await signin.fillOutPasswordForm(newPassword);

      await expect(settings.settingsHeading).toBeVisible();
    });

    test('can change primary email, delete account', async ({
      target,
      pages: {
        page,
        confirmSignupCode,
        deleteAccount,
        secondaryEmail,
        settings,
        signin,
        signup,
      },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      await signInAccount(target, page, settings, signin, credentials);
      const newEmail = testAccountTracker.generateEmail();
      const newPassword = testAccountTracker.generatePassword();

      await settings.goto();

      await changePrimaryEmail(
        target,
        settings,
        secondaryEmail,
        newEmail,
        credentials
      );
      await expect(settings.primaryEmail.status).toHaveText(newEmail);

      // Click delete account
      await settings.deleteAccountButton.click();
      await deleteAccount.deleteAccount(credentials.password);

      await expect(
        page.getByText('Account deleted successfully')
      ).toBeVisible();

      // Try creating a new account with the same secondary email as previous account and new password
      await signup.goto();
      await signup.fillOutEmailForm(newEmail);
      await signup.fillOutSignupForm(newPassword);

      // The new account exists from here on, so cleanup needs its password
      credentials.password = newPassword;

      await expect(page).toHaveURL(/confirm_signup_code/);
      const code = await target.emailClient.getVerifyShortCode(newEmail);
      await confirmSignupCode.fillOutCodeForm(code);

      await expect(settings.alertBar).toHaveText(
        'Account confirmed successfully'
      );
      await expect(settings.primaryEmail.status).toHaveText(newEmail);
    });

    test(
      'removing secondary emails',
      { tag: '@C1819523' },
      async ({
        target,
        pages: { page, secondaryEmail, settings, signin },
        testAccountTracker,
      }) => {
        const credentials = await testAccountTracker.signUpAndPrimeMfa({
          scopes: 'email',
        });
        await signInAccount(target, page, settings, signin, credentials);
        const newEmail = testAccountTracker.generateEmail();

        await settings.goto();
        await settings.secondaryEmail.addButton.click();
        await secondaryEmail.fillOutEmail(newEmail);
        const code: string =
          await target.emailClient.getVerifySecondaryCode(newEmail);
        await secondaryEmail.fillOutVerificationCode(code);

        await expect(settings.alertBar).toHaveText(/successfully added/);

        await settings.alertBarDismissButton.click();
        await settings.secondaryEmail.deleteButton.click();

        await expect(settings.alertBar).toHaveText(/successfully deleted/);
      }
    );

    test('cannot add a secondary email that signup rejects', async ({
      target,
      pages: { page, secondaryEmail, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      await signInAccount(target, page, settings, signin, credentials);

      await settings.goto();
      await settings.secondaryEmail.addButton.click();
      await expect(secondaryEmail.step1Heading).toBeVisible();
      await secondaryEmail.emailTextbox.fill('fi..rst@example.com');

      await expect(secondaryEmail.saveButton).toBeDisabled();
    });

    test(
      'resend secondary email code and verify',
      { tag: '@C1819518' },
      async ({
        target,
        pages: { page, secondaryEmail, settings, signin },
        testAccountTracker,
      }) => {
        const credentials = await testAccountTracker.signUpAndPrimeMfa({
          scopes: 'email',
        });
        await signInAccount(target, page, settings, signin, credentials);

        const newEmail = testAccountTracker.generateEmail();

        await settings.goto();
        await settings.secondaryEmail.addButton.click();
        await secondaryEmail.fillOutEmail(newEmail);
        // let's make sure to retrieve and clear the initial code
        // to make sure that the next code we get is the one we just resent
        await target.emailClient.getVerifySecondaryCode(newEmail);
        await secondaryEmail.clickResendConfirmationCode();
        // Fetch the new secondary verification code and submit
        const resentCode: string =
          await target.emailClient.getVerifySecondaryCode(newEmail);
        await secondaryEmail.fillOutVerificationCode(resentCode);

        await expect(settings.alertBar).toHaveText(/successfully added/);
      }
    );

    test('records Glean events for adding a secondary email', async ({
      target,
      pages: { page, secondaryEmail, settings, signin },
      testAccountTracker,
      gleanEventsHelper,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      await signInAccount(target, page, settings, signin, credentials);
      const newEmail = testAccountTracker.generateEmail();

      await settings.goto();
      await settings.secondaryEmail.addButton.click();
      await gleanEventsHelper.waitForEvent(
        'account_pref_secondary_email_add_view'
      );
      await secondaryEmail.fillOutEmail(newEmail);
      await gleanEventsHelper.waitForEvent(
        'account_pref_secondary_email_add_submit'
      );

      const code: string =
        await target.emailClient.getVerifySecondaryCode(newEmail);
      const wrongCode = String((Number(code) + 1) % 1e6).padStart(6, '0');
      await secondaryEmail.fillOutVerificationCode(wrongCode);
      await gleanEventsHelper.waitForEvent(
        'account_pref_secondary_email_verify_error'
      );

      await secondaryEmail.fillOutVerificationCode(code);
      await expect(settings.alertBar).toHaveText(/successfully added/);
      await gleanEventsHelper.waitForEvent(
        'account_pref_secondary_email_added_success'
      );
      expect(
        gleanEventsHelper.getEventsByName(
          'account_pref_secondary_email_verify_submit'
        )
      ).toHaveLength(2);
    });
  });
});

test.describe('severity-2 #smoke', () => {
  test(
    'primary email change shows in a second signed-in browser',
    { tag: '@C1819058' },
    async ({
      browser,
      target,
      pages: { page, secondaryEmail, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      const initialEmail = credentials.email;
      const newEmail = testAccountTracker.generateEmail();
      const second = await newPages(browser, target);

      await signInAccount(target, page, settings, signin, credentials);
      await signInAccount(
        target,
        second.page,
        second.settings,
        second.signin,
        credentials
      );
      await expect(second.settings.primaryEmail.status).toHaveText(
        initialEmail
      );

      await settings.goto();
      await changePrimaryEmail(
        target,
        settings,
        secondaryEmail,
        newEmail,
        credentials
      );
      await expect(settings.primaryEmail.status).toHaveText(newEmail);

      await second.page.reload();
      await expect(second.settings.primaryEmail.status).toHaveText(newEmail);

      await second.page.context().close();
    }
  );

  test(
    'password change emails the primary and the secondary address',
    { tag: '@C1819059' },
    async ({
      target,
      pages: { page, changePassword, secondaryEmail, settings, signin },
      testAccountTracker,
    }) => {
      const credentials = await testAccountTracker.signUpAndPrimeMfa({
        scopes: 'email',
      });
      const secondary = testAccountTracker.generateEmail();
      await signInAccount(target, page, settings, signin, credentials);

      await settings.goto();
      await settings.secondaryEmail.addButton.click();
      await secondaryEmail.fillOutEmail(secondary);
      await secondaryEmail.fillOutVerificationCode(
        await target.emailClient.getVerifySecondaryCode(secondary)
      );
      await expect(settings.alertBar).toHaveText(/successfully added/);
      await settings.alertBarDismissButton.click();

      await setNewPassword(
        settings,
        changePassword,
        credentials.password,
        testAccountTracker.generatePassword(),
        target,
        credentials.email,
        credentials
      );

      for (const address of [credentials.email, secondary]) {
        await target.emailClient.waitForEmail(
          address,
          EmailType.passwordChanged
        );
      }
    }
  );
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

async function changePrimaryEmail(
  target: BaseTarget,
  settings: SettingsPage,
  secondaryEmail: SecondaryEmailPage,
  email: string,
  credentials: Credentials
): Promise<void> {
  await settings.secondaryEmail.addButton.click();
  await secondaryEmail.fillOutEmail(email);
  const code: string = await target.emailClient.getVerifySecondaryCode(email);
  await secondaryEmail.fillOutVerificationCode(code);
  await settings.secondaryEmail.makePrimaryButton.click();

  // Re-point cleanup before the assertions below. The server has already
  // promoted this address, so a failing assertion would otherwise leave the
  // tracker on an address that is now a secondary.
  credentials.email = email;

  await expect(settings.settingsHeading).toBeVisible();
  await expect(settings.alertBar).toHaveText(
    new RegExp(`${email}.*is now your primary email`)
  );
}

async function setNewPassword(
  settings: SettingsPage,
  changePassword: ChangePasswordPage,
  oldPassword: string,
  newPassword: string,
  target: BaseTarget,
  email: string,
  credentials: Credentials
): Promise<void> {
  await settings.password.changeButton.click();

  // PageChangePassword is wrapped in MfaGuard(scope="password").
  // signUpAndPrimeMfa only primes the "email" scope JWT, so the
  // "password" scope JWT is never cached and the MFA modal always appears.
  await settings.confirmMfaGuard(email);

  await changePassword.fillOutChangePassword(oldPassword, newPassword);

  // Re-point cleanup only after the alert confirms the change. A rejected
  // change must not leave the tracker on a password the account never had.
  await expect(settings.alertBar).toHaveText('Password updated');
  credentials.password = newPassword;

  await expect(settings.settingsHeading).toBeVisible();
}
