/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import GleanMetrics from '../glean';
import type { PairGleanReason } from '../glean/pair-reasons';
import type { useSwitchIntegration } from '../../models/hooks';

/**
 * Sends a pairing v2 browser to the scan QR screen. The switch rebuilds the
 * integration as a PairingAuthorityIntegration.
 */
export function goToScanQr(
  switchIntegration: ReturnType<typeof useSwitchIntegration>,
  reason?: PairGleanReason
) {
  GleanMetrics.cadFireFox.scanQrRedirect({ event: { reason } });
  switchIntegration(`/pair/authority/scan_qr${window.location.search}`);
}
