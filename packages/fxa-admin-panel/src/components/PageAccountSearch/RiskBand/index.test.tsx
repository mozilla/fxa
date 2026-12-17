/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { AdminPanelGroup, AdminPanelGuard, GuardEnv } from '@fxa/shared/guards';
import { AccountRiskBand } from 'fxa-admin-server/src/types';
import { adminApi } from '../../../lib/api';
import { getFormattedDate } from '../../../lib/utils';
import { RiskBand } from './index';

const mockGuard = new AdminPanelGuard(GuardEnv.Prod);
let mockGroup = mockGuard.getGroup(AdminPanelGroup.SupportAgentProd);

jest.mock('../../../hooks/UserContext.ts', () => ({
  useUserContext: () => ({
    user: { email: 'test@mozilla.com', group: mockGroup },
    setUser: () => {},
  }),
}));

jest.mock('../../../hooks/GuardContext.ts', () => ({
  useGuardContext: () => ({ guard: mockGuard }),
}));

jest.mock('../../../lib/api', () => ({
  adminApi: {
    setRiskBandOverride: jest.fn(),
    removeRiskBandOverride: jest.fn(),
  },
}));

const UID = 'ca1c61239f2448b2af618f0b50226cde';

const riskBand: AccountRiskBand = {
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

const overridden: AccountRiskBand = {
  ...riskBand,
  overriddenAt: 1797256000000,
  overrideBy: 'support@mozilla.com',
};

beforeEach(() => {
  mockGroup = mockGuard.getGroup(AdminPanelGroup.SupportAgentProd);
  jest.spyOn(window, 'confirm').mockReturnValue(true);
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.clearAllMocks();
});

it('shows no risk signals when the account has no band', () => {
  render(<RiskBand uid={UID} riskBand={null} onCleared={jest.fn()} />);

  expect(screen.getByText('No risk signals.')).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('shows the band, computed time and each signal', () => {
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={jest.fn()} />);

  expect(screen.getByTestId('risk-band-band')).toHaveTextContent('high');
  expect(screen.getByTestId('risk-band-computed-at')).toHaveTextContent(
    getFormattedDate(riskBand.computedAt)
  );
  const rows = screen.getAllByTestId('risk-band-signal');
  expect(rows).toHaveLength(2);
  expect(rows[0]).toHaveTextContent('attacker_domain');
  expect(rows[0]).toHaveTextContent('50');
  expect(rows[0]).toHaveTextContent('fraud_bot_findings');
  expect(rows[1]).toHaveTextContent('rate_limit_ban');
});

it('shows only the Mark not fraud button when no override is set', () => {
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={jest.fn()} />);

  expect(screen.getByTestId('risk-band-override').textContent).toBe(
    'Mark not fraud'
  );
});

it('shows who set the override', () => {
  render(<RiskBand uid={UID} riskBand={overridden} onCleared={jest.fn()} />);

  expect(screen.getByTestId('risk-band-override')).toHaveTextContent(
    `Marked not fraud by support@mozilla.com at ${getFormattedDate(overridden.overriddenAt)}`
  );
});

it('sets the override and refreshes', async () => {
  (adminApi.setRiskBandOverride as jest.Mock).mockResolvedValue(true);
  const onCleared = jest.fn();
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={onCleared} />);

  await userEvent.click(screen.getByRole('button', { name: 'Mark not fraud' }));

  expect(adminApi.setRiskBandOverride).toHaveBeenCalledWith(
    UID,
    riskBand.computedAt
  );
  await waitFor(() => expect(onCleared).toHaveBeenCalled());
  expect(window.alert).not.toHaveBeenCalled();
});

it('does not set the override when the confirm is cancelled', async () => {
  (window.confirm as jest.Mock).mockReturnValue(false);
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={jest.fn()} />);

  await userEvent.click(screen.getByRole('button', { name: 'Mark not fraud' }));

  expect(adminApi.setRiskBandOverride).not.toHaveBeenCalled();
});

it('alerts and refreshes when the band changed since the page loaded', async () => {
  (adminApi.setRiskBandOverride as jest.Mock).mockResolvedValue(false);
  const onCleared = jest.fn();
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={onCleared} />);

  await userEvent.click(screen.getByRole('button', { name: 'Mark not fraud' }));

  await waitFor(() => expect(onCleared).toHaveBeenCalled());
  expect(window.alert).toHaveBeenCalledWith(
    'The risk band changed or was overridden since this page loaded. Review it again.'
  );
});

it('alerts when setting the override fails', async () => {
  (adminApi.setRiskBandOverride as jest.Mock).mockRejectedValue(
    new Error('API error 500')
  );
  const onCleared = jest.fn();
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={onCleared} />);

  await userEvent.click(screen.getByRole('button', { name: 'Mark not fraud' }));

  await waitFor(() =>
    expect(window.alert).toHaveBeenCalledWith('Error setting the override.')
  );
  expect(onCleared).not.toHaveBeenCalled();
});

it('removes the override and refreshes', async () => {
  (adminApi.removeRiskBandOverride as jest.Mock).mockResolvedValue(true);
  const onCleared = jest.fn();
  render(<RiskBand uid={UID} riskBand={overridden} onCleared={onCleared} />);

  await userEvent.click(
    screen.getByRole('button', { name: 'Remove override' })
  );

  expect(adminApi.removeRiskBandOverride).toHaveBeenCalledWith(UID);
  await waitFor(() => expect(onCleared).toHaveBeenCalled());
  expect(window.alert).not.toHaveBeenCalled();
});

it('alerts and refreshes when there is no override to remove', async () => {
  (adminApi.removeRiskBandOverride as jest.Mock).mockResolvedValue(false);
  const onCleared = jest.fn();
  render(<RiskBand uid={UID} riskBand={overridden} onCleared={onCleared} />);

  await userEvent.click(
    screen.getByRole('button', { name: 'Remove override' })
  );

  await waitFor(() => expect(onCleared).toHaveBeenCalled());
  expect(window.alert).toHaveBeenCalledWith(
    'This account has no override to remove.'
  );
});

it('alerts when removing the override fails', async () => {
  (adminApi.removeRiskBandOverride as jest.Mock).mockRejectedValue(
    new Error('API error 500')
  );
  const onCleared = jest.fn();
  render(<RiskBand uid={UID} riskBand={overridden} onCleared={onCleared} />);

  await userEvent.click(
    screen.getByRole('button', { name: 'Remove override' })
  );

  await waitFor(() =>
    expect(window.alert).toHaveBeenCalledWith('Error removing the override.')
  );
  expect(onCleared).not.toHaveBeenCalled();
});

it('hides the override buttons from a group without OverrideRiskBand', () => {
  mockGroup = mockGuard.getGroup(AdminPanelGroup.ReadOnlyProd);
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={jest.fn()} />);

  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('hides the override row from a group without OverrideRiskBand when no override is set', () => {
  mockGroup = mockGuard.getGroup(AdminPanelGroup.ReadOnlyProd);
  render(<RiskBand uid={UID} riskBand={riskBand} onCleared={jest.fn()} />);

  expect(screen.queryByTestId('risk-band-override')).not.toBeInTheDocument();
});
