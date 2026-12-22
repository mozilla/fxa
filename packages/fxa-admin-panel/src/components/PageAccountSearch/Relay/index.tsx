/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { RelayAccountDto } from 'fxa-admin-server/src/types';
import { HIDE_ROW } from '../../../../constants';
import { getFormattedDate } from '../../../lib/utils';
import ResultBoolean from '../../ResultBoolean';
import { TableRowYHeader, TableYHeaders } from '../../TableYHeaders';

const TIER_LABELS: Record<NonNullable<RelayAccountDto['tier']>, string> = {
  free: 'Free',
  email: 'Relay Premium',
  phone: 'Relay Premium with phone',
  bundle: 'VPN + Relay bundle',
};

// A row hides itself on falsy children, so a zero count has to reach it as a
// string. Only an absent value should drop the row.
const count = (value?: number) => (value === undefined ? HIDE_ROW : `${value}`);

const Relay = ({
  status,
  createdAt,
  state,
  totalMasks,
  randomMasks,
  domainMasks,
  forwardedCount,
  blockedCount,
  repliedCount,
  tier,
  hasPhoneMask,
}: RelayAccountDto) => {
  if (status === 'disabled') {
    return (
      <p className="result-none" data-testid="relay-disabled">
        Relay lookup is not enabled.
      </p>
    );
  }

  if (status === 'none') {
    return (
      <p className="result-none" data-testid="relay-none">
        This account doesn't have a Relay account.
      </p>
    );
  }

  if (status === 'error') {
    return (
      <p className="result-none" data-testid="relay-error">
        Relay details are currently unavailable.
      </p>
    );
  }

  return (
    <TableYHeaders testId="relay-details">
      <TableRowYHeader
        header="Created at"
        children={createdAt ? getFormattedDate(createdAt) : HIDE_ROW}
      />
      <TableRowYHeader header="State" children={state ?? HIDE_ROW} />
      <TableRowYHeader
        header="Subscription tier"
        children={tier ? TIER_LABELS[tier] : HIDE_ROW}
      />

      <TableRowYHeader header="Total masks" children={count(totalMasks)} />
      <TableRowYHeader header="Random masks" children={count(randomMasks)} />
      <TableRowYHeader header="Domain masks" children={count(domainMasks)} />

      <TableRowYHeader
        header="Emails forwarded"
        children={count(forwardedCount)}
      />
      <TableRowYHeader header="Emails blocked" children={count(blockedCount)} />
      <TableRowYHeader header="Emails replied" children={count(repliedCount)} />

      <TableRowYHeader
        header="Has phone mask"
        children={
          hasPhoneMask === undefined ? (
            HIDE_ROW
          ) : (
            <ResultBoolean isTruthy={hasPhoneMask} format={false} />
          )
        }
      />
    </TableYHeaders>
  );
};

export default Relay;
