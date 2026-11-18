/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { authenticator as otplibAuthenticator } from 'otplib';

const STEP_SECONDS = 30;
// The server accepts each time step once per account, also across a new
// secret (setup, then replace), so never hand out a step twice per account key.
const lastSteps = new Map<string, number>();

/**
 * Generate a TOTP code matching server settings (hex-encoded secret)
 */
export async function getTotpCode(
  secretHex: string,
  stateKey = secretHex
): Promise<string> {
  const lastStep = Math.max(
    lastSteps.get(stateKey) ?? 0,
    lastSteps.get(secretHex) ?? 0
  );
  const now = Math.floor(Date.now() / 1000 / STEP_SECONDS);
  // The server window also accepts the next step's code.
  const step = Math.max(now, lastStep + 1);
  if (step > now + 1) {
    await new Promise((resolve) =>
      setTimeout(resolve, (step - 1) * STEP_SECONDS * 1000 - Date.now() + 100)
    );
  }
  lastSteps.set(stateKey, step).set(secretHex, step);

  const auth = new otplibAuthenticator.Authenticator();
  auth.options = Object.assign({}, otplibAuthenticator.options, {
    encoding: 'hex',
    epoch: step * STEP_SECONDS,
  });
  return auth.generate(secretHex);
}
