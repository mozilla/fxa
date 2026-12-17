/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AccountRiskBand } from 'fxa-admin-server/src/types';

export const mockRiskBand: AccountRiskBand = {
  band: 'high',
  breakdown: [
    {
      key: 'attacker_domain',
      points: 50,
      source: 'fraud_bot_findings',
      time: '2026-12-14T10:00:00Z',
    },
    {
      key: 'rate_limit_ban',
      points: 60,
      source: 'rate_limit_checks_v2',
      time: '2026-12-14T11:00:00Z',
    },
  ],
  computedAt: 1797246000000,
  overriddenAt: null,
  overrideBy: null,
};

export const mockOverriddenRiskBand: AccountRiskBand = {
  ...mockRiskBand,
  overriddenAt: 1797256000000,
  overrideBy: 'support@mozilla.com',
};
