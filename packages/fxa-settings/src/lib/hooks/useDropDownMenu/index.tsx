/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useRef, useState } from 'react';
import { useClickOutsideEffect } from 'fxa-react/lib/hooks';
import { useEscKeydownEffect } from '../useEscKeydownEffect';

/** State for a header menu that returns focus to its toggle button on close. */
export function useDropDownMenu() {
  const [isRevealed, setRevealed] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const toggleRevealed = () => setRevealed(!isRevealed);

  const closeAndRefocus = () => {
    if (!isRevealed) return;
    setRevealed(false);
    toggleRef.current?.focus();
  };
  useEscKeydownEffect(closeAndRefocus);

  const insideRef = useClickOutsideEffect<HTMLDivElement>(() => {
    if (!isRevealed) return;
    setRevealed(false);
    // The browser moves focus after mousedown. Wait for that, and leave focus
    // alone if another element took it.
    setTimeout(() => {
      if (document.activeElement === document.body) {
        toggleRef.current?.focus();
      }
    });
  });

  return { isRevealed, toggleRevealed, closeAndRefocus, insideRef, toggleRef };
}
