/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import Badge from '.';

const icon = <svg data-testid="badge-icon" />;

describe('Badge', () => {
  it('renders a default badge with its label and no icon', () => {
    renderWithLocalizationProvider(<Badge label="Easiest" />);
    const badge = screen.getByText('Easiest');
    expect(badge).toHaveClass('border-[color:var(--fxa-badge-border-color)]');
    expect(badge.querySelector('svg')).not.toBeInTheDocument();
  });

  it('renders the leading icon when one is given', () => {
    renderWithLocalizationProvider(<Badge label="Easiest" icon={icon} />);
    expect(screen.getByTestId('badge-icon')).toBeInTheDocument();
  });

  it.each([
    ['beta', 'Beta', 'border-[color:var(--fxa-badge-border-color)]'],
    ['new', 'New', 'bg-[color:var(--fxa-badge-background-color-new)]'],
  ] as const)('renders the fixed label for %s', (type, text, className) => {
    renderWithLocalizationProvider(
      <Badge type={type} label="Ignored" dataTestId="badge" />
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveTextContent(text);
    expect(badge).toHaveClass(className);
  });

  it('always renders the warning icon for a warning badge', () => {
    renderWithLocalizationProvider(
      <Badge
        type="warning"
        label="Unconfirmed"
        icon={icon}
        dataTestId="badge"
      />
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveTextContent('Unconfirmed');
    expect(badge).toHaveClass(
      'bg-[color:var(--fxa-badge-background-color-warning)]'
    );
    expect(badge.querySelector('svg')).toHaveTextContent('warning.min.svg');
    expect(screen.queryByTestId('badge-icon')).not.toBeInTheDocument();
  });
});
