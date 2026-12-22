/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect, test } from '../../lib/fixtures/standard';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { SettingsPage } from '../../pages/settings';
import { SigninPage } from '../../pages/signin';

test.describe('severity-1 #smoke', () => {
  test('settings help link', async ({
    target,
    page,
    pages: { signin, settings },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();
    await signInAccount(target, page, settings, signin, credentials);

    await settings.goto();

    // Assert the href rather than opening the link. support.mozilla.org is
    // behind Fastly, which rate limits CI egress IPs with a 429 and a 600s
    // retry-after, and the error response never fires a 'load' event.
    await expect(settings.helpLink).toHaveAttribute(
      'href',
      /^https:\/\/support\.mozilla\.org/
    );
  });
});

test.describe('severity-2 #smoke', () => {
  test('open and close bento drop-down menu', async ({
    target,
    page,
    pages: { signin, settings },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();
    await signInAccount(target, page, settings, signin, credentials);

    await settings.goto();

    await expect(settings.bentoDropDownMenu).toBeHidden();

    await settings.bentoDropDownMenuToggle.click();

    await expect(settings.bentoDropDownMenu).toBeVisible();

    await settings.settingsHeading.click(); // Click anywhere outside menu

    await expect(settings.bentoDropDownMenu).toBeHidden();
  });

  test('header drop-down menus return focus to their toggle on close', async ({
    target,
    page,
    pages: { signin, settings },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();
    await signInAccount(target, page, settings, signin, credentials);

    await settings.goto();

    for (const [toggle, menu] of [
      [settings.bentoDropDownMenuToggle, settings.bentoDropDownMenu],
      [settings.avatarDropDownMenuToggle, settings.avatarDropDownMenu],
    ]) {
      await toggle.click();
      await expect(menu).toBeVisible();
      await settings.settingsHeading.click(); // Click anywhere outside menu
      await expect(menu).toBeHidden();
      await expect(toggle).toBeFocused();

      await toggle.click();
      await page.keyboard.press('Tab');
      await expect(toggle).not.toBeFocused();
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(toggle).toBeFocused();
    }
  });

  test('unknown settings route shows the 404 page', async ({
    target,
    page,
    pages: { signin, settings, fourOhFour },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();
    await signInAccount(target, page, settings, signin, credentials);

    await page.goto(`${target.contentServerUrl}/settings/no-such-route`);

    await expect(fourOhFour.header).toBeVisible();
  });

  test('paid subscriptions link shows for an account with no subscriptions', async ({
    target,
    page,
    pages: { signin, settings },
    testAccountTracker,
  }) => {
    const credentials = await testAccountTracker.signUp();
    await signInAccount(target, page, settings, signin, credentials);

    await expect(settings.paidSubscriptionsLink).toBeVisible();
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
