/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AdminPanelFeature } from '@fxa/shared/guards';
import { AccountRiskBand } from 'fxa-admin-server/src/types';
import Guard from '../../Guard';
import { TableRowYHeader, TableYHeaders } from '../../TableYHeaders';
import { TableRowXHeader, TableXHeaders } from '../../TableXHeaders';
import { getFormattedDate } from '../../../lib/utils';
import { adminApi } from '../../../lib/api';

export const RiskBand = ({
  uid,
  riskBand,
  onCleared,
}: {
  uid: string;
  riskBand: AccountRiskBand | null;
  onCleared: () => void;
}) => {
  const handleSetOverride = async (computedAt: number) => {
    if (
      !window.confirm(
        'Mark this account "not fraud"? The override covers the signals listed in the breakdown.'
      )
    ) {
      return;
    }
    try {
      if (!(await adminApi.setRiskBandOverride(uid, computedAt))) {
        window.alert(
          'The risk band changed or was overridden since this page loaded. Review it again.'
        );
      }
      onCleared();
    } catch {
      window.alert('Error setting the override.');
    }
  };

  const handleRemoveOverride = async () => {
    if (!window.confirm('Remove the "not fraud" override?')) {
      return;
    }
    try {
      if (!(await adminApi.removeRiskBandOverride(uid))) {
        window.alert('This account has no override to remove.');
      }
      onCleared();
    } catch {
      window.alert('Error removing the override.');
    }
  };

  if (!riskBand) {
    return (
      <>
        <h3 className="header-lg">Fraud Risk</h3>
        <p className="result-none" data-testid="risk-band-clean">
          This account is clean.
        </p>
      </>
    );
  }

  const { band, breakdown, computedAt, overriddenAt, overrideBy } = riskBand;
  const overridden = overriddenAt != null;

  return (
    <>
      <TableYHeaders header="Fraud Risk">
        <TableRowYHeader
          header="Band"
          children={band}
          testId="risk-band-band"
        />
        <TableRowYHeader
          header="Computed At"
          children={getFormattedDate(computedAt)}
          testId="risk-band-computed-at"
        />
        <TableRowYHeader
          header="Not Fraud Override"
          children={
            <>
              {overridden
                ? `Set by ${overrideBy} at ${getFormattedDate(overriddenAt)}`
                : 'None'}
              <Guard features={[AdminPanelFeature.OverrideRiskBand]}>
                <button
                  className="p-1 ml-2 text-red-700 border-2 rounded border-grey-100 bg-grey-10 hover:border-grey-10 hover:bg-grey-50 hover:text-red-700"
                  type="button"
                  onClick={
                    overridden
                      ? handleRemoveOverride
                      : () => handleSetOverride(computedAt)
                  }
                >
                  {overridden ? 'Remove override' : 'Mark not fraud'}
                </button>
              </Guard>
            </>
          }
          testId="risk-band-override"
        />
      </TableYHeaders>
      <TableXHeaders rowHeaders={['Signal', 'Points', 'Source', 'Time']}>
        {breakdown.map((signal) => (
          <TableRowXHeader
            key={`${signal.key}-${signal.time}`}
            testId="risk-band-signal"
          >
            <>{signal.key}</>
            <>{signal.points}</>
            <>{signal.source}</>
            <>{getFormattedDate(Date.parse(signal.time))}</>
          </TableRowXHeader>
        ))}
      </TableXHeaders>
    </>
  );
};

export default RiskBand;
