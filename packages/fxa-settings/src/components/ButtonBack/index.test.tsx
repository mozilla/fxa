/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import ButtonBack from '.';

it('renders inline with the deemphasized text color', () => {
  renderWithLocalizationProvider(<ButtonBack />);
  const button = screen.getByRole('button', { name: 'Back' });
  expect(button).toHaveAttribute('title', 'Back');
  expect(button).toHaveClass('text-deemphasized');
  expect(button.className).not.toMatch(/absolute/);
});

it('moves its start padding outside the content edge in Nova', () => {
  renderWithLocalizationProvider(<ButtonBack />);
  expect(screen.getByRole('button', { name: 'Back' })).toHaveClass(
    'nova:-ms-2'
  );
});
