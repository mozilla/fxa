/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useDropDownMenu } from '.';

const Subject = () => {
  const { isRevealed, toggleRevealed, insideRef, toggleRef } =
    useDropDownMenu();
  return (
    <>
      <div ref={insideRef}>
        <button ref={toggleRef} onClick={toggleRevealed}>
          Toggle
        </button>
        {isRevealed && <div role="menu" />}
      </div>
      <p>Outside text</p>
      <input aria-label="Outside input" />
    </>
  );
};

describe('useDropDownMenu', () => {
  beforeEach(async () => {
    render(<Subject />);
    await userEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('returns focus to the toggle after a click on plain content', async () => {
    await userEvent.click(screen.getByText('Outside text'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Toggle' })).toHaveFocus()
    );
  });

  it('leaves focus on another control that the click landed on', async () => {
    const input = screen.getByRole('textbox', { name: 'Outside input' });
    await userEvent.click(input);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    // Outlast the deferred refocus.
    await new Promise((resolve) => setTimeout(resolve));
    expect(input).toHaveFocus();
  });
});
