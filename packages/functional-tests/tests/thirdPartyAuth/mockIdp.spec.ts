/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page } from '@playwright/test';
import { FirefoxCommand } from '../../lib/channels';
import { expect, newPages, test } from '../../lib/fixtures/standard';
import { gotoSyncSession } from '../../lib/sync-helpers';

// See packages/fxa-auth-server/test/mock-idp/server.js. Only the local stack
// points the Google and Apple buttons and the auth-server at it.
const MOCK_IDP_URL = 'http://localhost:9300';

// Stores the identity the mock will put in the next id_token.
async function useIdentity(page: Page, identity: { email: string }) {
  await page.goto(
    `${MOCK_IDP_URL}/profile?${new URLSearchParams(identity).toString()}`
  );
}

test.describe('severity-2', () => {
  test.describe('third party auth against the local mock IdP', () => {
    test.beforeEach(({ target }) => {
      test.skip(target.name !== 'local', 'the mock IdP only runs locally');
    });

    test('Google links an existing account and signs in', async ({
      target,
      page,
      pages: { signin },
      testAccountTracker,
    }) => {
      const { email } = await testAccountTracker.signUp();
      await useIdentity(page, { email });

      await page.goto(target.contentServerUrl);
      await signin.continueWithGoogleButton.click();

      await expect(page).toHaveURL(/\/settings/);
      await expect(page.getByTestId('settings-linked-accounts')).toContainText(
        'Google'
      );
    });

    test('Google signs in again through the existing link', async ({
      target,
      page,
      pages: { signin },
      testAccountTracker,
    }) => {
      const { email } = await testAccountTracker.signUp();
      await useIdentity(page, { email });

      await page.goto(target.contentServerUrl);
      await signin.continueWithGoogleButton.click();
      await expect(page).toHaveURL(/\/settings/);

      // Forget the browser session but keep the mock identity cookie, so the
      // next attempt takes the already-linked path.
      await page.evaluate(() => localStorage.clear());

      await page.goto(target.contentServerUrl);
      await signin.continueWithGoogleButton.click();

      await expect(page).toHaveURL(/\/settings/);
    });

    for (const { provider, providerId, button } of [
      { provider: 'Google', providerId: 1, button: 'continueWithGoogleButton' },
      { provider: 'Apple', providerId: 2, button: 'continueWithAppleButton' },
    ] as const) {
      test(
        `unlinking ${provider} from an account with no password asks for a password first`,
        { tag: '@C2254048' },
        async ({
          target,
          page,
          pages: { changePassword, settings, signin },
          testAccountTracker,
        }) => {
          const { email, password } =
            testAccountTracker.generatePasswordlessAccountDetails();
          await useIdentity(page, { email });
          await page.goto(target.contentServerUrl);
          await signin[button].click();
          await expect(settings.settingsHeading).toBeVisible();

          await settings.unlinkButton(providerId).click();
          await expect(settings.unlinkModalHeading).toBeVisible();
          await expect(settings.modalConfirmButton).toHaveText('Set Password');
          await settings.modalConfirmButton.click();

          await settings.confirmMfaGuard(email);
          await changePassword.newPasswordTextbox.fill(password);
          await changePassword.confirmPasswordTextbox.fill(password);
          await changePassword.saveButton.click();

          await expect(settings.unlinkModalHeading).toBeVisible();
          await expect(settings.modalConfirmButton).toHaveText('Unlink');
          await settings.modalConfirmButton.click();
          await expect(settings.linkedAccounts).toBeHidden();

          await settings.signOut();
          await signin.fillOutEmailFirstForm(email);
          await signin.fillOutPasswordForm(password);
          await expect(settings.settingsHeading).toBeVisible();
          await expect(settings.linkedAccounts).toBeHidden();
        }
      );
    }

    test(
      'Sync sign-in with a Google account that has no password asks for a password',
      { tag: '@C2254241' },
      async ({
        browser,
        target,
        syncOAuthBrowserPages: { page, settings, signin },
        testAccountTracker,
      }) => {
        const { email, password } =
          testAccountTracker.generatePasswordlessAccountDetails();
        await useIdentity(page, { email });
        await page.goto(target.contentServerUrl);
        await signin.continueWithGoogleButton.click();
        await expect(settings.settingsHeading).toBeVisible();
        await settings.signOut();

        await gotoSyncSession(page, target);
        await signin.fillOutEmailFirstForm(email);
        await signin.continueWithGoogleButton.click();

        await expect(
          page.getByRole('heading', { name: 'Create password to sync' })
        ).toBeVisible();
        await page.getByLabel('Password', { exact: true }).fill(password);
        await page.getByLabel('Repeat password').fill(password);
        await page.getByRole('button', { name: 'Start syncing' }).click();
        await signin.checkWebChannelMessage(FirefoxCommand.OAuthLogin);

        const next = await newPages(browser, target);
        await next.page.goto(target.contentServerUrl);
        await next.signin.fillOutEmailFirstForm(email);
        await expect(next.signin.passwordTextbox).toBeVisible();
        await next.page.context().close();
      }
    );

    test('Apple links an existing account and signs in', async ({
      target,
      page,
      pages: { signin },
      testAccountTracker,
    }) => {
      const { email } = await testAccountTracker.signUp();
      await useIdentity(page, { email });

      await page.goto(target.contentServerUrl);
      await signin.continueWithAppleButton.click();

      await expect(page).toHaveURL(/\/settings/);
      await expect(page.getByTestId('settings-linked-accounts')).toContainText(
        'Apple'
      );
    });
  });
});
