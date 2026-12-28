/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Page, expect } from '../../lib/fixtures/standard';

// The state comes from the route or the last event, so it does not prove that a page sent an event.
export async function expectMachineState(page: Page, state: string) {
  await expect(page.locator('html')).toHaveAttribute(
    'data-auth-machine-state',
    state
  );
}
