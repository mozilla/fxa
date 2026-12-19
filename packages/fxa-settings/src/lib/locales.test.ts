/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { getAvailableLocales } from './locales';

describe('getAvailableLocales', () => {
  it('sorts by native name, the label the menus show', () => {
    const names = getAvailableLocales().map(({ nativeName }) => nativeName);

    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
