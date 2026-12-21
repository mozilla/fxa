/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { FirefoxCommand } from '../../lib/channels';
import { expect, test } from '../../lib/fixtures/standard';
import { relayDesktopOAuthQueryParams } from '../../lib/query-params';
import { OLDSYNC_SCOPE } from '../../lib/scopes';
import { getTotpCode } from '../../lib/totp';

test.describe('relay integration', () => {
  test('signup with Relay desktop', async ({
    target,
    syncOAuthBrowserPages: { confirmSignupCode, page, signup },
    testAccountTracker,
  }) => {
    const { email, password } =
      testAccountTracker.generateSignupAccountDetails();

    await signup.goto('/authorization', relayDesktopOAuthQueryParams);

    await expect(signup.page.getByText('Create an email mask ')).toBeVisible();

    await signup.emailTextbox.fill(email);
    await signup.submitButton.click();

    await page.waitForURL(/signup/);

    // Fluent wraps brand terms in bidi isolates, so a plain string spanning
    // "Mozilla" never matches.
    await expect(
      signup.page.getByText(
        /A password is needed to securely manage your masked emails/
      )
    ).toBeVisible();

    await signup.passwordTextbox.fill(password);
    // Firefox 147+ sends the keys_optional capability, so this non-Sync
    // service completes login without keys and renders no password
    // confirmation field.
    await signup.createAccountButton.click();

    await page.waitForURL(/confirm_signup_code/);

    const code = await target.emailClient.getVerifyShortCode(email);
    await confirmSignupCode.fillOutCodeForm(code);

    await page.waitForURL(/settings/);

    await signup.checkWebChannelMessageServices(FirefoxCommand.OAuthLogin, {
      relay: {},
    });
    await signup.checkWebChannelMessageServices(FirefoxCommand.Login, {
      relay: {},
    });
  });

  test('signin with Relay desktop', async ({
    syncOAuthBrowserPages: { page, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();

    await signin.goto('/authorization', relayDesktopOAuthQueryParams);

    await expect(signin.page.getByText('Create an email mask ')).toBeVisible();

    await signin.fillOutEmailFirstForm(email);

    const authorization = page.waitForRequest(
      (request) =>
        request.url().endsWith('/oauth/authorization') &&
        request.method() === 'POST'
    );
    await signin.fillOutPasswordForm(password);

    // Until Desktop uses refresh tokens, it asks for oldsync on every service.
    // Relay doesn't use Sync keys, so entering a password mustn't derive them or
    // grant oldsync.
    const payload = (await authorization).postDataJSON();
    expect(payload.keys_jwe).toBeUndefined();
    expect(payload.scope).not.toContain(OLDSYNC_SCOPE);

    await page.waitForURL(/settings/);

    await signin.checkWebChannelMessageServices(FirefoxCommand.OAuthLogin, {
      relay: {},
    });
    await signin.checkWebChannelMessageServices(FirefoxCommand.Login, {
      relay: {},
    });
  });

  test('signin with Relay desktop - with confirm email', async ({
    target,
    syncOAuthBrowserPages: { signinTokenCode, page, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUpSync();

    await signin.goto('/authorization', relayDesktopOAuthQueryParams);

    await expect(signin.page.getByText('Create an email mask ')).toBeVisible();

    await signin.fillOutEmailFirstForm(email);

    await signin.fillOutPasswordForm(password);

    await page.waitForURL(/signin_token_code/);
    const code = await target.emailClient.getVerifyLoginCode(email);
    await signinTokenCode.fillOutCodeForm(code);

    await page.waitForURL(/settings/);

    await signin.checkWebChannelMessage(FirefoxCommand.OAuthLogin);
    await signin.checkWebChannelMessageServices(FirefoxCommand.Login, {
      relay: {},
    });
  });

  test('signin with Relay desktop - with 2FA', async ({
    target,
    syncOAuthBrowserPages: { signinTotpCode, totp, page, signin, settings },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();
    const { email, password } = credentials;

    // Sign-in without Sync, otw you will get prompted to create a recovery key
    await page.goto(target.contentServerUrl, { waitUntil: 'load' });

    await signin.fillOutEmailFirstForm(email);
    await signin.fillOutPasswordForm(password);

    await expect(settings.settingsHeading).toBeVisible();
    await settings.totp.addButton.click();
    await settings.confirmMfaGuard(email);
    const { secret } =
      await totp.setUpTwoStepAuthWithQrAndBackupCodesChoice(credentials);
    await expect(settings.totp.status).toHaveText('Enabled');
    await settings.signOut();

    await signin.goto('/authorization', relayDesktopOAuthQueryParams);

    await expect(signin.page.getByText('Create an email mask ')).toBeVisible();

    await signin.fillOutEmailFirstForm(email);

    await signin.fillOutPasswordForm(password);

    await page.waitForURL(/signin_totp_code/);

    const totpCode = await getTotpCode(secret);
    await signinTotpCode.fillOutCodeForm(totpCode);

    await page.waitForURL(/settings/);

    await signin.checkWebChannelMessage(FirefoxCommand.OAuthLogin);
    await signin.checkWebChannelMessageServices(FirefoxCommand.Login, {
      relay: {},
    });
  });

  test('reset password with Relay desktop', async ({
    target,
    syncOAuthBrowserPages: { page, signin, resetPassword, settings },
    testAccountTracker,
  }) => {
    const { email } = await testAccountTracker.signUp();
    const newPassword = testAccountTracker.generatePassword();

    await resetPassword.goto(
      '/authorization',
      relayDesktopOAuthQueryParams.toString()
    );

    await expect(signin.page.getByText('Create an email mask')).toBeVisible();

    await signin.fillOutEmailFirstForm(email);

    await signin.forgotPasswordLink.click();

    await page.waitForURL(/reset_password/);

    await resetPassword.fillOutEmailForm(email);

    const code = await target.emailClient.getResetPasswordCode(email);
    await resetPassword.fillOutResetPasswordCodeForm(code);

    await resetPassword.fillOutNewPasswordForm(newPassword);

    await page.waitForURL(/settings/);

    await expect(settings.alertBar).toContainText(
      'Your password has been reset'
    );

    await resetPassword.checkWebChannelMessageServices(
      FirefoxCommand.OAuthLogin,
      { relay: {} }
    );
    await resetPassword.checkWebChannelMessageServices(FirefoxCommand.Login, {
      relay: {},
    });

    testAccountTracker.updateAccountPassword(email, newPassword);
  });
});
