/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * v2 pairing authority: Back after skipping the QR.
 *
 * Skip leaves scan_qr with a client-side navigation and Back returns the same
 * way, so the page is re-entered without the load that builds its integration.
 *
 * Authority only, driven over Marionette like `pairingFlowV2.spec.ts`, and
 * with the same prerequisites: a stack serving PAIRING_VERSION=2 and Firefox
 * Nightly. Skips without them, so it does not run in CI.
 */

import { findV2AuthorityBinary } from '../../lib/firefox-binary';
import { test, expect } from '../../lib/fixtures/pairing';
import { MarionetteClient } from '../../lib/marionette';
import { PAIR_V2_ROUTES, TIMEOUTS } from '../../lib/pairing-constants';
import {
  attachAuthorityDiagnostics,
  getServedPairingVersion,
  signInAuthorityViaMarionette,
  sleep,
  startPairingFlowV2,
  waitForUrlContaining,
} from '../../lib/pairing-helpers';

const ELIGIBLE_ENTRYPOINT_QS =
  'context=oauth_webchannel_v1&entrypoint=fxa_app_menu';

// The only neutral button on scan_qr; it has no test id.
const SKIP_BUTTON = 'button.cta-neutral[type="button"]';
const APP_ERROR = '[data-testid="error-loading-app"]';

// How long the error page gets to show up once Back has landed. In production
// it follows the navigation within tens of milliseconds.
const APP_ERROR_WINDOW_MS = 5_000;

// A real browser and an OAuth sign-in.
test.setTimeout(120_000);

test.describe('severity-2 #smoke', () => {
  test.describe('v2 pairing authority, Back after Skip', () => {
    let servedVersion = 1;

    // Baked in at server boot, so a test cannot change it.
    test.beforeAll(async ({ browser, target }) => {
      servedVersion = await getServedPairingVersion(browser, target);
    });

    test.beforeEach(() => {
      test.skip(
        !findV2AuthorityBinary(),
        'Firefox Nightly not found — install it, or set FIREFOX_BINARY to a v2-capable build'
      );
      test.skip(
        servedVersion !== 2,
        `Needs the stack to serve config.pairing.version=2 (serving ${servedVersion})`
      );
    });

    // Marionette drives the browser, so Playwright's own failure artifacts
    // capture nothing from it. Taken from the test body rather than as a hook
    // parameter, so the skip path above does not launch a browser.
    let authority: MarionetteClient | undefined;

    test.afterEach(async ({}, testInfo) => {
      if (!authority) return;
      await attachAuthorityDiagnostics(authority, testInfo, 'authority');
      authority = undefined;
    });

    test('Back from settings after skipping the QR does not show the app error page', async ({
      target,
      testAccountTracker,
      marionetteAuthority,
    }) => {
      const client = marionetteAuthority.client;
      authority = client;

      const creds = await testAccountTracker.signUp();
      await signInAuthorityViaMarionette(
        client,
        target.contentServerUrl,
        creds.email,
        creds.password
      );
      // Returns once the QR is on screen, so the page is past its TOTP check.
      await startPairingFlowV2(
        client,
        target.contentServerUrl,
        ELIGIBLE_ENTRYPOINT_QS
      );

      await client.clickElement(
        await client.findElement('css selector', SKIP_BUTTON)
      );
      await waitForUrlContaining(client, '/settings');

      await client.executeScript('window.history.back()');
      await waitForUrlContaining(client, PAIR_V2_ROUTES.AUTHORITY_SCAN_QR);

      let errorPages: string[] = [];
      const deadline = Date.now() + APP_ERROR_WINDOW_MS;
      while (errorPages.length === 0 && Date.now() < deadline) {
        errorPages = await client.findElements('css selector', APP_ERROR);
        await sleep(TIMEOUTS.POLL_INTERVAL);
      }
      expect(errorPages).toHaveLength(0);
    });
  });
});
