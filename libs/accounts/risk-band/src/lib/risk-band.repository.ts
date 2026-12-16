/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { AccountDatabase, AccountRiskBand } from '@fxa/shared/db/mysql/account';

export type AccountRiskBandData = Omit<
  AccountRiskBand,
  'overriddenAt' | 'overrideBy'
>;

export async function getAccountRiskBand(
  db: AccountDatabase,
  uid: Buffer
): Promise<AccountRiskBand | undefined> {
  return db
    .selectFrom('accountRiskBands')
    .selectAll()
    .where('uid', '=', uid)
    .executeTakeFirst();
}

/**
 * Leaves the override columns unchanged. Throws if the account doesn't exist.
 */
export async function upsertAccountRiskBand(
  db: AccountDatabase,
  data: AccountRiskBandData
): Promise<void> {
  const values = {
    band: data.band,
    breakdown: JSON.stringify(data.breakdown),
    weightsVersion: data.weightsVersion,
    computedAt: data.computedAt,
  };
  await db
    .insertInto('accountRiskBands')
    .values({ uid: data.uid, ...values })
    .onDuplicateKeyUpdate(values)
    .execute();
}

/** Also deletes the override. */
export async function deleteAccountRiskBand(
  db: AccountDatabase,
  uid: Buffer
): Promise<boolean> {
  const result = await db
    .deleteFrom('accountRiskBands')
    .where('uid', '=', uid)
    .executeTakeFirst();
  return result.numDeletedRows === BigInt(1);
}
