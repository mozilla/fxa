/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import GleanMetrics from '../glean';
import { goToScanQr } from './scan-qr-redirect';

jest.mock('../glean', () => ({
  __esModule: true,
  default: { cadFireFox: { scanQrRedirect: jest.fn() } },
}));

describe('goToScanQr', () => {
  it('records the event and switches to the scanner with the current query', () => {
    window.history.replaceState({}, '', '/connect_another_device?x=1');
    const switchIntegration = jest.fn();

    goToScanQr(switchIntegration, 'password_login');

    expect(GleanMetrics.cadFireFox.scanQrRedirect).toHaveBeenCalledWith({
      event: { reason: 'password_login' },
    });
    expect(switchIntegration).toHaveBeenCalledWith(
      '/pair/authority/scan_qr?x=1'
    );
  });
});
