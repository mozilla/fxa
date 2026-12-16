/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { BaseAuthModel } from './base-auth';

export class AccountRiskBands extends BaseAuthModel {
  public static tableName = 'accountRiskBands';
  public static idColumn = 'uid';

  protected $uuidFields = ['uid'];

  uid!: string;
  band!: string;
  breakdown!: unknown;
  weightsVersion!: number;
  computedAt!: number;
  overriddenAt!: number | null;
  overrideBy!: string | null;

  $afterFind() {
    this.breakdown = JSON.parse(this.breakdown as string);
  }
}
