/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { enableTotpOnAccount } from '../../lib/pairing-helpers';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { TestAccountTracker } from '../../lib/testAccountTracker';
import { getTotpCode } from '../../lib/totp';
import { ResetPasswordPage } from '../../pages/resetPassword';

const FLOWS_QUERY = 'authMachineFlows=reset,signin';

test.skip(
  ({ target }) => target.name === 'production',
  'URL override is off in production'
);

test.describe('severity-3 auth machine: reset password', () => {
  test('account without a recovery key resets, then reaches Settings', async ({
    target,
    page,
    pages: { resetPassword, settings },
    testAccountTracker,
  }) => {
    const { email } = await testAccountTracker.signUp();
    const newPassword = testAccountTracker.generatePassword();

    await resetPassword.goto('/reset_password', FLOWS_QUERY);
    await submitEmailAndCode(target, resetPassword, email);

    await expectResetMachineState(page, 'resetPassword.newPassword');
    await resetPassword.fillOutNewPasswordForm(newPassword);

    await expect(settings.settingsHeading).toBeVisible();
    await expect(settings.alertBar).toHaveText('Your password has been reset');
    testAccountTracker.updateAccountPassword(email, newPassword);
  });

  test('account with a recovery key resets with the key, then reaches Settings', async ({
    target,
    page,
    pages: { recoveryKey, resetPassword, settings, signin },
    testAccountTracker,
  }) => {
    const { email, password } = await testAccountTracker.signUp();
    const newPassword = testAccountTracker.generatePassword();

    await signin.goto();
    await signin.fillOutEmailFirstForm(email);
    await signin.fillOutPasswordForm(password);
    await expect(settings.settingsHeading).toBeVisible();
    await settings.recoveryKey.createButton.click();
    await settings.confirmMfaGuard(email);
    const key = await recoveryKey.createRecoveryKey(password, 'hint');
    await expect(settings.recoveryKey.status).toHaveText('Enabled');
    await settings.signOut();

    await resetPassword.goto('/reset_password', FLOWS_QUERY);
    await submitEmailAndCode(target, resetPassword, email);

    await resetPassword.fillOutRecoveryKeyForm(key);
    await expectResetMachineState(page, 'resetPassword.newPasswordWithKey');
    await resetPassword.fillOutNewPasswordForm(newPassword);

    await expect(resetPassword.passwordResetPasswordSaved).toBeVisible();
    testAccountTracker.updateAccountPassword(email, newPassword);
    await expectResetMachineState(page, 'resetPassword.confirmedWithKey');
    await resetPassword.continueWithoutDownloadingRecoveryKey();
    await resetPassword.recoveryKeyFinishButton.click();

    await expect(settings.settingsHeading).toBeVisible();
    await expect(settings.recoveryKey.status).toHaveText('Enabled');
  });

  test('TOTP account confirms a TOTP code, then resets', async ({
    target,
    page,
    pages: { resetPassword, settings },
    testAccountTracker,
  }) => {
    const { credentials, secret } = await signUpWithTotp(
      target,
      testAccountTracker
    );
    const newPassword = testAccountTracker.generatePassword();

    await resetPassword.goto('/reset_password', FLOWS_QUERY);
    await submitEmailAndCode(target, resetPassword, credentials.email);

    await expect(page).toHaveURL(/confirm_totp_reset_password/);
    await expectResetMachineState(page, 'resetPassword.confirmTotp');
    await resetPassword.fillOutTotpForm(await getTotpCode(secret));
    await expectResetMachineState(page, 'resetPassword.newPassword');
    await resetPassword.fillOutNewPasswordForm(newPassword);

    await expect(settings.settingsHeading).toBeVisible();
    await expect(settings.alertBar).toHaveText('Your password has been reset');
    testAccountTracker.updateAccountPassword(credentials.email, newPassword);
  });

  test('TOTP account confirms a backup code, then resets', async ({
    target,
    page,
    pages: { resetPassword, settings },
    testAccountTracker,
  }) => {
    const { credentials } = await signUpWithTotp(target, testAccountTracker);
    const { recoveryCodes } = await target.authClient.replaceRecoveryCodes(
      credentials.sessionToken
    );
    const newPassword = testAccountTracker.generatePassword();

    await resetPassword.goto('/reset_password', FLOWS_QUERY);
    await submitEmailAndCode(target, resetPassword, credentials.email);

    await expect(page).toHaveURL(/confirm_totp_reset_password/);
    await resetPassword.clickTroubleEnteringCode();
    await expect(page).toHaveURL(/confirm_backup_code_reset_password/);
    await expectResetMachineState(page, 'resetPassword.confirmBackupCode');
    await resetPassword.fillOurRecoveryCodeForm(recoveryCodes[0]);
    await expectResetMachineState(page, 'resetPassword.newPassword');
    await resetPassword.fillOutNewPasswordForm(newPassword);

    await expect(settings.settingsHeading).toBeVisible();
    await expect(settings.alertBar).toHaveText('Your password has been reset');
    testAccountTracker.updateAccountPassword(credentials.email, newPassword);
  });

  test('reset from an OAuth relier returns to the relier', async ({
    target,
    page,
    pages: { relier, resetPassword, signin },
    testAccountTracker,
  }) => {
    const { email } = await testAccountTracker.signUp();
    const newPassword = testAccountTracker.generatePassword();

    // 123done forwards its query to the authorization request.
    await relier.goto(`${FLOWS_QUERY}&force_passwordless=false`);
    await relier.clickEmailFirst();
    await signin.fillOutEmailFirstForm(email);
    await signin.forgotPasswordLink.click();
    await submitEmailAndCode(target, resetPassword, email);

    await expectResetMachineState(page, 'resetPassword.newPassword');
    await resetPassword.fillOutNewPasswordForm(newPassword);

    await expect(page).toHaveURL(/reset_password_verified/);
    await expect(resetPassword.passwordResetSuccessMessage).toBeVisible();
    testAccountTracker.updateAccountPassword(email, newPassword);
    await expectResetMachineState(page, 'resetPassword.confirmed');
    await resetPassword.passwordResetConfirmationContinueButton.click();

    expect(await relier.isLoggedIn()).toBe(true);
  });
});

async function signUpWithTotp(
  target: BaseTarget,
  testAccountTracker: TestAccountTracker
): Promise<{ credentials: Credentials; secret: string }> {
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
  return { credentials, secret };
}

async function submitEmailAndCode(
  target: BaseTarget,
  resetPassword: ResetPasswordPage,
  email: string
) {
  await resetPassword.fillOutEmailForm(email);
  const code = await target.emailClient.getResetPasswordCode(email);
  await resetPassword.fillOutResetPasswordCodeForm(code);
}

// Without this check, a test passes on the legacy path when the override is ignored.
async function expectResetMachineState(page: Page, state: string) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine',
    /\breset\b/
  );
  // The provider writes the name of its current state here: from the route, or from the last event.
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine-state',
    state
  );
}
