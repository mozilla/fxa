/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import path from 'path';
import { Page, expect, test } from '../../lib/fixtures/standard';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { SettingsPage } from '../../pages/settings';
import { SigninPage } from '../../pages/signin';

const AVATAR_IMAGE_PATH = path.resolve(
  __dirname,
  '../../pages/settings/avatar.png'
);

test.describe('severity-1 #smoke', () => {
  test('open and close avatar drop-down menu', async ({
    target,
    pages: { page, settings, signin },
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

    await expect(settings.avatarDropDownMenu).toBeHidden();

    await settings.avatarDropDownMenuToggle.click();

    await expect(settings.avatarDropDownMenu).toBeVisible();
    await expect(settings.avatarDropDownMenu).toContainText(email);

    await settings.settingsHeading.click(); // Click anywhere outside menu

    await expect(settings.avatarDropDownMenu).toBeHidden();
  });

  test('sign out from the avatar drop-down menu', async ({
    target,
    pages: { page, settings, signin },
    testAccountTracker,
    gleanEventsHelper,
  }) => {
    const credentials = await testAccountTracker.signUp();
    await signInAccount(target, page, settings, signin, credentials);

    await settings.signOut();

    await expect(signin.emailTextbox).toBeVisible();
    await gleanEventsHelper.waitForEvent('account_pref_signout_success');
  });

  test(
    'upload and remove avatar profile photo',
    { tag: '@C1819631' },
    async ({
      target,
      pages: { avatar, page, settings, signin },
      testAccountTracker,
      gleanEventsHelper,
    }) => {
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);

      await settings.goto();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.avatar.photo).toHaveAttribute('src', /avatar/);
      await expect(settings.avatarDropDownMenuPhoto).toHaveAttribute(
        'src',
        /avatar/
      );

      await settings.avatar.addButton.click();

      await expect(avatar.profilePictureHeading).toBeVisible();
      await expect(avatar.photo).toHaveAttribute('src', /avatar/);
      await expect(avatar.saveButton).toBeDisabled();

      await avatar.addPhoto(AVATAR_IMAGE_PATH);
      await avatar.saveButton.click();

      await expect(settings.settingsHeading).toBeVisible();
      await gleanEventsHelper.waitForEvent(
        'account_pref_avatar_upload_success'
      );
      gleanEventsHelper.assertEventOrder([
        'account_pref_avatar_view',
        'account_pref_avatar_upload_success',
      ]);
      await expect(settings.avatar.photo).not.toHaveAttribute('src', /avatar/);
      await expect(settings.avatarDropDownMenuPhoto).not.toHaveAttribute(
        'src',
        /avatar/
      );

      // Refresh to drop the avatar ID (/v1/profile omits it). waitUntil 'commit'
      // since the heading assertion below gates readiness, avoiding a hang when a
      // background request stalls the `load` event.
      await page.reload({ waitUntil: 'commit' });
      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.avatar.photo).not.toHaveAttribute('src', /avatar/);

      await settings.avatar.changeButton.click();

      await expect(avatar.profilePictureHeading).toBeVisible();
      await expect(avatar.photo).not.toHaveAttribute('src', /avatar/);

      await avatar.removePhotoButton.click();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.avatar.photo).toHaveAttribute('src', /avatar/);
      await expect(settings.avatarDropDownMenuPhoto).toHaveAttribute(
        'src',
        /avatar/
      );

      // Verify removal persists after refresh
      await page.reload();
      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.avatar.photo).toHaveAttribute('src', /avatar/);
      await expect(settings.avatarDropDownMenuPhoto).toHaveAttribute(
        'src',
        /avatar/
      );
    }
  );
});

test.describe('severity-2 #smoke', () => {
  test(
    'take avatar profile photo with the camera',
    { tag: '@C1819630' },
    async ({
      target,
      pages: { avatar, page, settings, signin },
      testAccountTracker,
    }) => {
      await useFakeCamera(page);
      const credentials = await testAccountTracker.signUp();
      await signInAccount(target, page, settings, signin, credentials);

      await settings.goto();
      await expect(settings.avatar.photo).toHaveAttribute('src', /avatar/);
      await settings.avatar.addButton.click();

      // The first click starts the camera, the second one takes the photo.
      await avatar.takePhotoButton.click();
      await expect(avatar.cameraPreview).toBeVisible();
      await avatar.takePhotoButton.click();
      await avatar.saveButton.click();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.avatar.photo).not.toHaveAttribute('src', /avatar/);
      await expect(settings.avatarDropDownMenuPhoto).not.toHaveAttribute(
        'src',
        /avatar/
      );
    }
  );
});

// Replaces the camera with a canvas stream, so no permission prompt or device is needed.
async function useFakeCamera(page: Page) {
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 720;
      const context = canvas.getContext('2d') as CanvasRenderingContext2D;
      let hue = 0;
      setInterval(() => {
        context.fillStyle = `hsl(${(hue += 10)}, 80%, 50%)`;
        context.fillRect(0, 0, canvas.width, canvas.height);
      }, 50);
      return canvas.captureStream(20);
    };
  });
}

async function signInAccount(
  target: BaseTarget,
  page: Page,
  settings: SettingsPage,
  signin: SigninPage,
  credentials: Credentials
): Promise<Credentials> {
  await page.goto(target.contentServerUrl);
  await signin.fillOutEmailFirstForm(credentials.email);
  await signin.fillOutPasswordForm(credentials.password);
  await page.waitForURL(/settings/);
  //Verify logged in on Settings page
  await expect(settings.settingsHeading).toBeVisible();

  return credentials;
}
