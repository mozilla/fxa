/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen } from '@testing-library/react';
import { RelayAccountDto, RelayTier } from 'fxa-admin-server/src/types';
import { getFormattedDate } from '../../../lib/utils';
import Relay from '.';

const CREATED_AT = new Date('2026-01-15T00:00:00Z').getTime();

const FOUND: RelayAccountDto = {
  status: 'found',
  createdAt: CREATED_AT,
  state: 'active',
  totalMasks: 14,
  randomMasks: 11,
  domainMasks: 3,
  forwardedCount: 482,
  blockedCount: 97,
  repliedCount: 6,
  tier: 'phone',
  hasPhoneMask: true,
};

it('tells the user there is no Relay account', () => {
  render(<Relay status="none" />);

  expect(screen.getByTestId('relay-none')).toHaveTextContent(
    "This account doesn't have a Relay account."
  );
  expect(screen.queryByTestId('relay-details')).not.toBeInTheDocument();
});

it('says Relay is not enabled when no lookup was attempted', () => {
  render(<Relay status="disabled" />);

  expect(screen.getByTestId('relay-disabled')).toHaveTextContent(
    'Relay lookup is not enabled.'
  );
  expect(screen.queryByTestId('relay-none')).not.toBeInTheDocument();
  expect(screen.queryByTestId('relay-details')).not.toBeInTheDocument();
});

it('reports a failed lookup separately from an absent account', () => {
  render(<Relay status="error" />);

  expect(screen.getByTestId('relay-error')).toHaveTextContent(
    'Relay details are currently unavailable.'
  );
  expect(screen.queryByTestId('relay-none')).not.toBeInTheDocument();
});

it('renders the details table when an account is found', () => {
  render(<Relay {...FOUND} />);

  expect(screen.getByTestId('relay-details')).toBeInTheDocument();
});

it('renders the creation date in the display format', () => {
  render(<Relay {...FOUND} />);

  expect(
    screen.getByRole('row', {
      name: `Created at ${getFormattedDate(CREATED_AT)}`,
    })
  ).toBeInTheDocument();
});

it.each([
  { tier: 'free' as RelayTier, label: 'Free' },
  { tier: 'email' as RelayTier, label: 'Relay Premium' },
  { tier: 'phone' as RelayTier, label: 'Relay Premium with phone' },
  { tier: 'bundle' as RelayTier, label: 'VPN + Relay bundle' },
])('labels the $tier tier as "$label"', ({ tier, label }) => {
  render(<Relay {...FOUND} tier={tier} />);

  expect(
    screen.getByRole('row', { name: `Subscription tier ${label}` })
  ).toBeInTheDocument();
});

it('shows a zero count rather than hiding the row', () => {
  render(<Relay {...FOUND} blockedCount={0} />);

  expect(
    screen.getByRole('row', { name: 'Emails blocked 0' })
  ).toBeInTheDocument();
});

it('hides rows whose value is absent', () => {
  render(<Relay status="found" totalMasks={4} />);

  expect(
    screen.getByRole('row', { name: 'Total masks 4' })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('row', { name: /Subscription tier/ })
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole('row', { name: /Emails forwarded/ })
  ).not.toBeInTheDocument();
});

it('renders the phone mask flag as a yes/no result', () => {
  render(<Relay {...FOUND} hasPhoneMask={false} />);

  expect(
    screen.getByRole('row', { name: 'Has phone mask No' })
  ).toBeInTheDocument();
});
