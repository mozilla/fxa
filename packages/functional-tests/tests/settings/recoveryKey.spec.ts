/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import fs from 'fs';
import { Page, expect, test } from '../../lib/fixtures/standard';
import { signUpAndSwapPrimaryEmail } from '../../lib/primaryEmailSwap';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { TestAccountTracker } from '../../lib/testAccountTracker';
import { SettingsPage } from '../../pages/settings';
import { SigninPage } from '../../pages/signin';

const HINT = 'secret key location';

test.describe('severity-1 #smoke', () => {
  test.describe('recovery key test', () => {
    test('can copy recovery key', async ({
      target,
      pages: { page, recoveryKey, settings, signin },
      testAccountTracker,
    }) => {
      const { email, password } = await signInAccount(
        target,
        page,
        settings,
        signin,
        testAccountTracker
      );

      await settings.goto();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.recoveryKey.status).toHaveText('Not set');

      await settings.recoveryKey.createButton.click();

      await settings.confirmMfaGuard(email);

      await recoveryKey.acknowledgeInfoForm();
      await recoveryKey.fillOutConfirmPasswordForm(password);

      await expect(recoveryKey.recoveryKeyCreatedHeading).toBeVisible();
      const newKey = await recoveryKey.recoveryKey.innerText();
      const clipboard = await recoveryKey.clickCopy();
      expect(clipboard).toEqual(newKey);
    });

    test('can download recovery key as a text file', async ({
      target,
      pages: { page, recoveryKey, settings, signin },
      testAccountTracker,
      gleanEventsHelper,
    }) => {
      const credentials = await signInAccount(
        target,
        page,
        settings,
        signin,
        testAccountTracker
      );

      await settings.goto();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.recoveryKey.status).toHaveText('Not set');

      await settings.recoveryKey.createButton.click();

      await settings.confirmMfaGuard(credentials.email);

      await recoveryKey.acknowledgeInfoForm();
      await recoveryKey.fillOutConfirmPasswordForm(credentials.password);

      await expect(recoveryKey.recoveryKeyCreatedHeading).toBeVisible();
      const newKey = await recoveryKey.recoveryKey.innerText();

      // Test download
      const dl = await recoveryKey.clickDownload();
      // Verify filename is as expected
      const date = new Date().toISOString().split('T')[0];
      const filename = dl.suggestedFilename();
      expect(filename.length).toBeLessThanOrEqual(75);
      expect(filename).toBe(
        `Mozilla-Recovery-Key_${date}_${credentials.email}.txt`
      );

      // Test uses try/finally to ensure the downloaded file is deleted after tests
      // whether or not the assertions passed
      try {
        // Verify file is downloaded
        await dl.saveAs(filename);
        expect(fs.existsSync(filename)).toBeTruthy();

        const contents = await fs.promises.readFile(filename, 'utf8');
        expect(contents).toBe(newKey);
      } finally {
        // Delete the downloaded file
        await fs.promises.unlink(filename);
      }

      await expect(recoveryKey.hintHeading).toBeVisible();
      for (const name of [
        'recovery_key_success',
        'recovery_key_download_view',
        'recovery_key_hint_view',
      ]) {
        const ping = await gleanEventsHelper.waitForEvent(name);
        expect(ping.extras.flow).toBe('settings');
      }
      gleanEventsHelper.assertEventOrder([
        'recovery_key_info_view',
        'recovery_key_password_view',
        'recovery_key_success',
        'recovery_key_download_view',
        'recovery_key_hint_view',
      ]);
    });

    test(
      'revoke recovery key',
      { tag: ['@C2234683', '@C2234686'] },
      async ({
        target,
        pages: { page, recoveryKey, settings, signin },
        testAccountTracker,
      }) => {
        const credentials = await signInAccount(
          target,
          page,
          settings,
          signin,
          testAccountTracker
        );

        await settings.goto();

        await expect(settings.settingsHeading).toBeVisible();
        await expect(settings.recoveryKey.status).toHaveText('Not set');

        await settings.recoveryKey.createButton.click();

        await settings.confirmMfaGuard(credentials.email);

        await recoveryKey.createRecoveryKey(credentials.password, HINT);
        await expect(page.getByRole('alert')).toHaveText(
          'Account recovery key created'
        );

        await expect(settings.settingsHeading).toBeVisible();
        await expect(settings.recoveryKey.status).toHaveText('Enabled');
        await expect(settings.recoveryKey.deleteButton).toBeVisible();
        await expect(settings.recoveryKey.deleteButton).toBeEnabled();

        await settings.recoveryKey.deleteButton.click();

        await expect(settings.recoveryKeyModalHeading).toBeVisible();

        await settings.modalConfirmButton.click();

        await expect(settings.settingsHeading).toBeVisible();
        await expect(settings.alertBar).toHaveText(
          'Account recovery key removed'
        );
        await expect(settings.recoveryKey.status).toHaveText('Not set');
      }
    );

    test('v1 account: confirm password with an incorrect password after a primary email swap', async ({
      target,
      pages: { page, recoveryKey, settings, signin },
      testAccountTracker,
    }) => {
      const { account, primaryEmail } = await signUpAndSwapPrimaryEmail(
        target,
        testAccountTracker,
        1
      );
      await page.goto(`${target.contentServerUrl}?stretch=1`);
      await signin.fillOutEmailFirstForm(primaryEmail);
      await signin.fillOutPasswordForm(account.password);
      await expect(settings.settingsHeading).toBeVisible();

      await settings.recoveryKey.createButton.click();
      await settings.confirmMfaGuard(primaryEmail);
      await recoveryKey.acknowledgeInfoForm();
      await recoveryKey.fillOutConfirmPasswordForm(
        testAccountTracker.generatePassword()
      );

      await expect(recoveryKey.errorBanner).toHaveText('Incorrect password');
      await expect(page.getByText('Incorrect email case')).toBeHidden();

      await recoveryKey.fillOutConfirmPasswordForm(account.password);
      await expect(recoveryKey.recoveryKeyCreatedHeading).toBeVisible();
    });
  });
});

test.describe('severity-2 #smoke', () => {
  test(
    'change recovery key',
    { tag: '@C2234685' },
    async ({
      target,
      pages: { page, recoveryKey, settings, signin },
      testAccountTracker,
    }) => {
      const { email, password } = await signInAccount(
        target,
        page,
        settings,
        signin,
        testAccountTracker
      );

      await settings.goto();
      await settings.recoveryKey.createButton.click();
      await settings.confirmMfaGuard(email);
      const firstKey = await recoveryKey.createRecoveryKey(password, HINT);
      await expect(settings.recoveryKey.status).toHaveText('Enabled');
      await settings.alertBarDismissButton.click();

      await settings.recoveryKey.createButton.click();
      const secondKey = await recoveryKey.changeRecoveryKey(
        password,
        'new key location'
      );

      await expect(settings.alertBar).toHaveText(
        'Account recovery key created'
      );
      await expect(settings.recoveryKey.status).toHaveText('Enabled');
      expect(secondKey).not.toEqual(firstKey);
    }
  );
});

async function signInAccount(
  target: BaseTarget,
  page: Page,
  settings: SettingsPage,
  signin: SigninPage,
  testAccountTracker: TestAccountTracker
): Promise<Credentials> {
  const credentials = await testAccountTracker.signUp();
  await page.goto(target.contentServerUrl);
  await signin.fillOutEmailFirstForm(credentials.email);
  await signin.fillOutPasswordForm(credentials.password);
  await page.waitForURL(/settings/);
  //Verify logged in on Settings page
  await expect(settings.settingsHeading).toBeVisible();

  return credentials;
}
