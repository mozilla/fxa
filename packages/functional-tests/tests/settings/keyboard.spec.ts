/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Locator, Page } from '@playwright/test';
import { expect, test } from '../../lib/fixtures/standard';

// More than the number of tab stops on the Settings page.
const MAX_TABS = 80;

test.describe('severity-2 #smoke', () => {
  test(
    'Settings can be edited with only the keyboard',
    { tag: '@C1818989' },
    async ({
      target,
      pages: { page, displayName, settings, signin },
      testAccountTracker,
    }) => {
      const { email, password } = await testAccountTracker.signUp();
      await page.goto(target.contentServerUrl);
      await signin.fillOutEmailFirstForm(email);
      await signin.fillOutPasswordForm(password);
      await expect(settings.settingsHeading).toBeVisible();

      await test.step('open and close the account menu', async () => {
        await tabTo(page, settings.avatarDropDownMenuToggle);
        await page.keyboard.press('Enter');
        await expect(settings.avatarDropDownMenu).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(settings.avatarDropDownMenu).toBeHidden();
      });

      await test.step('add a display name', async () => {
        await tabTo(page, settings.displayName.addButton);
        await page.keyboard.press('Enter');
        await expect(displayName.displayNameHeading).toBeVisible();
        await tabTo(page, displayName.displayNameTextbox);
        await page.keyboard.type('Keyboard User');
        await page.keyboard.press('Enter');
        await expect(settings.displayName.status).toHaveText('Keyboard User');
      });

      await test.step('turn off data collection', async () => {
        const toggle = page.getByTestId('metrics-opt-out');
        await expect(toggle).toHaveAttribute('aria-checked', 'true');
        await tabTo(page, toggle);
        await page.keyboard.press('Space');
        await expect(toggle).toHaveAttribute('aria-checked', 'false');
      });
    }
  );
});

async function tabTo(page: Page, target: Locator) {
  await expect(target).toBeVisible();
  for (let i = 0; i < MAX_TABS; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) {
      return;
    }
    await page.keyboard.press('Tab');
  }
  throw new Error(`No keyboard focus on ${target} after ${MAX_TABS} tabs`);
}
