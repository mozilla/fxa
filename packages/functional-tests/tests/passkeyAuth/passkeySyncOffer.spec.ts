/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*
 * The passwordless Sync offer that follows the creation of a passkey in
 * Settings: accept it with the password, then sign in to Sync with the passkey
 * and no password.
 *
 * Wrong password, dismissed prompt, reload and no-PRF branches are unit tested
 * in fxa-settings.
 */

import {
  Page,
  expect,
  closeSyncBrowser,
  newPagesForSync,
  test,
} from '../../lib/fixtures/standard';
import { FirefoxCommand } from '../../lib/channels';
import {
  gotoSyncSession,
  requestBrowserSignedInUser,
} from '../../lib/sync-helpers';
import { OLDSYNC_SCOPE } from '../../lib/scopes';
import { BaseTarget, Credentials } from '../../lib/targets/base';
import { TestAccountTracker } from '../../lib/testAccountTracker';
import { SettingsPage } from '../../pages/settings';
import { SigninPage } from '../../pages/signin';
import { VirtualAuthenticator } from '@fxa/accounts/passkey/testing';
import type { VirtualCredential } from '@fxa/accounts/passkey/testing';
import type { PublicKeyCredentialJSON } from 'fxa-auth-client/lib/client';
import { openWrapEnvelope } from 'fxa-settings/src/lib/passkey-crypto';

async function signInToSettings({
  target,
  page,
  settings,
  signin,
  testAccountTracker,
}: {
  target: BaseTarget;
  page: Page;
  settings: SettingsPage;
  signin: SigninPage;
  testAccountTracker: TestAccountTracker;
}): Promise<Credentials> {
  const credentials = await testAccountTracker.signUp();
  await page.goto(target.contentServerUrl);
  await signin.fillOutEmailFirstForm(credentials.email);
  await signin.fillOutPasswordForm(credentials.password);
  await page.waitForURL(/settings/);
  await expect(settings.settingsHeading).toBeVisible();
  return credentials;
}

/** `kB` as the password derives it, hex. */
async function kbFromPassword(
  target: BaseTarget,
  { email, password }: Credentials
): Promise<string> {
  const { keyFetchToken, unwrapBKey } = await target.authClient.signIn(
    email,
    password,
    { keys: true }
  );
  const { kB } = await target.authClient.accountKeys(
    keyFetchToken as string,
    unwrapBKey as string
  );
  return kB;
}

/**
 * `kB` as a passkey sign-in recovers it from the stored wrap, hex. Runs the
 * ceremony through the API with the passkey the browser created.
 */
async function kbFromPasskeyWrap(
  target: BaseTarget,
  credential: VirtualCredential
): Promise<string> {
  const options = await target.authClient.beginPasskeyAuthentication({
    keysRequired: true,
  });
  const response = VirtualAuthenticator.createAssertionResponse(credential, {
    challenge: options.challenge,
    origin: new URL(target.contentServerUrl).origin,
    rpId: options.rpId as string,
    extensions: options.extensions,
  });
  const prfOut = (
    response.clientExtensionResults as {
      prf?: { results?: { first?: string } };
    }
  ).prf?.results?.first;
  expect(prfOut, 'the passkey should return a PRF output').toBeDefined();

  const credentialId = credential.id.toString('base64url');
  const { uid, mfaToken } =
    await target.authClient.completePasskeyAuthentication(
      response as unknown as PublicKeyCredentialJSON,
      options.challenge,
      { keysRequired: true, prfSupported: true }
    );
  const kB = await openWrapEnvelope({
    envelope: await target.authClient.getPasskeyWrap(mfaToken, credentialId),
    prfOut: Uint8Array.from(Buffer.from(prfOut as string, 'base64url')),
    uid,
    credentialId,
  });
  return Buffer.from(kB).toString('hex');
}

test.describe('severity-2', () => {
  test.describe('passwordless Sync offer after passkey creation', () => {
    test.beforeEach(async ({ pages: { configPage } }) => {
      const config = await configPage.getConfig();
      test.skip(
        !config.featureFlags?.passkeysEnabled ||
          !config.featureFlags?.passkeyRegistrationEnabled ||
          !config.featureFlags?.passkeyAuthenticationEnabled ||
          !config.featureFlags?.passkeyPasswordlessSyncEnabled ||
          !config.featureFlags?.passkeyCreateSyncOfferEnabled,
        'The passwordless Sync offer after passkey creation is not enabled'
      );
    });

    test('accepts the offer, then signs in to Sync without the password', async ({
      target,
      syncOAuthBrowserPages: { page, signin, settings, settingsPasskeyAdd },
      testAccountTracker,
    }) => {
      const credentials = await signInToSettings({
        target,
        page,
        settings,
        signin,
        testAccountTracker,
      });
      await settingsPasskeyAdd.registerNewPasskeyToSyncOffer(
        settings,
        credentials.email
      );

      await settingsPasskeyAdd.syncOffer.passwordInput.fill(
        credentials.password
      );
      // The offer confirms with the passkey after it checks the password.
      await settingsPasskeyAdd.passkeyAuth.assertion(async () => {
        await settingsPasskeyAdd.syncOffer.submitButton.click();
        await page.waitForURL(/settings(?!\/passkeys)/);
      });
      await expect(settings.alertBar).toHaveText(
        'Passkey created and enabled for sync sign-in'
      );
      await expect(settings.passkey.status).toHaveText('Enabled');

      // The wrap the page stored opens to the same kB the password gives, so
      // Sync keys derived from it match the ones Sync already uses.
      const [passkey] = settingsPasskeyAdd.passkeyAuth.getCredentialObjects();
      expect(await kbFromPasskeyWrap(target, passkey)).toEqual(
        await kbFromPassword(target, credentials)
      );

      // A fresh Sync browser with the same passkey, as a synced passkey would
      // be on a second device.
      const second = await newPagesForSync(target, 'oauth_webchannel_v1');
      try {
        await second.settingsPasskeyAdd.initPasskeys(
          second.page,
          settingsPasskeyAdd.passkeyAuth.getCredentialObjects()
        );
        const visited: string[] = [];
        second.page.on('framenavigated', (frame) => visited.push(frame.url()));
        // keys_jwe without a fallback visit shows Sync keys were delivered
        // without the password.
        const authorization = second.page.waitForRequest(
          (request) =>
            request.url().endsWith('/oauth/authorization') &&
            request.method() === 'POST'
        );

        await gotoSyncSession(second.page, target);
        await second.page.waitForURL(/action=email/, { timeout: 15000 });
        await second.signin.fillOutEmailFirstForm(credentials.email);
        await second.settingsPasskeyAdd.passkeyAuth.assertion(async () => {
          await second.signin.clickPasskeySigninAfterEmailFirst();
          await authorization;
        });

        expect((await authorization).postDataJSON()).toHaveProperty('keys_jwe');
        await second.signin.checkWebChannelMessageScope(
          FirefoxCommand.OAuthLogin,
          OLDSYNC_SCOPE
        );
        await expect
          .poll(() => requestBrowserSignedInUser(second.page))
          .toMatchObject({ uid: credentials.uid, verified: true });
        expect(visited).not.toContainEqual(
          expect.stringContaining('signin_passkey_fallback')
        );
      } finally {
        await closeSyncBrowser(second);
      }
    });

    test('declines the offer and keeps the passkey', async ({
      target,
      pages: { page, signin, settings, settingsPasskeyAdd },
      testAccountTracker,
    }) => {
      const credentials = await signInToSettings({
        target,
        page,
        settings,
        signin,
        testAccountTracker,
      });
      await settingsPasskeyAdd.registerNewPasskeyToSyncOffer(
        settings,
        credentials.email
      );

      await settingsPasskeyAdd.syncOffer.notNowButton.click();

      await expect(settings.settingsHeading).toBeVisible();
      await expect(settings.alertBar).toHaveText('Passkey created');
      await expect(settings.passkey.status).toHaveText('Enabled');
    });
  });
});
