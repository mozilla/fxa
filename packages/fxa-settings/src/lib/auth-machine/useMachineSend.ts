/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback, useRef } from 'react';
import { useMounted } from '../hooks/useMounted';
import type { AuthMachineContextValue } from './AuthMachineProvider';
import { useAuthMachine } from './useAuthMachine';

/** Returns a stable `send`. It drops the event when `active` is false or the page is gone at call time. */
export function useMachineSend(
  active: boolean
): AuthMachineContextValue['send'] {
  const machine = useAuthMachine();
  const mounted = useMounted();
  // Refs, because the page can change while a request is pending.
  const latestActive = useRef(active);
  latestActive.current = active;
  const latestSend = useRef(machine?.send);
  latestSend.current = machine?.send;

  return useCallback(
    async (event, secrets) => {
      if (!latestActive.current || !mounted.current || !latestSend.current) {
        return { handled: false };
      }
      return latestSend.current(event, secrets);
    },
    [mounted]
  );
}
