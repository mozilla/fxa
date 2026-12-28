/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { AppContext } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { AuthUiErrors } from '../auth-errors/auth-errors';
import { getDefault } from '../config';
import { AuthMachineProvider } from './AuthMachineProvider';
import type { EffectEnv } from './effects';
import type { AuthMachineSlice } from './types';
import { useMachineSend } from './useMachineSend';

const error = AuthUiErrors.UNEXPECTED_ERROR;
const event = { type: 'SUBMIT' };
const secrets = { sessionToken: 'st' };
const env = {} as EffectEnv;

const slice = {
  name: 'fake',
  flows: ['signin'],
  stateFromRoute: () => ({ name: 'enterPassword' }),
  reduce: jest.fn(),
  execute: jest.fn(),
} as unknown as jest.Mocked<Required<AuthMachineSlice>>;
const slices = [slice];
const config = {
  ...getDefault(),
  featureFlags: { authStateMachineFlows: ['signin'] },
};

let sendToMachine: ReturnType<typeof useMachineSend>;
const Page = ({ active }: { active: boolean }) => {
  sendToMachine = useMachineSend(active);
  return null;
};

const inProvider = (page: React.ReactNode) => (
  <AppContext.Provider value={mockAppContext({ config })}>
    <MemoryRouter initialEntries={['/signin']}>
      <AuthMachineProvider slices={slices} env={env}>
        {page}
      </AuthMachineProvider>
    </MemoryRouter>
  </AppContext.Provider>
);

describe('useMachineSend', () => {
  beforeEach(() => {
    slice.reduce.mockReset().mockReturnValue({
      state: { name: 'tokenCode' },
      effects: [],
    });
    slice.execute.mockReset().mockResolvedValue({ error });
  });

  it('sends the event and the secrets and returns the result', async () => {
    render(inProvider(<Page active />));

    await act(async () => {
      expect(await sendToMachine(event, secrets)).toEqual({
        error,
        handled: true,
      });
    });

    expect(slice.execute).toHaveBeenCalledWith(
      { state: { name: 'tokenCode' }, effects: [] },
      event,
      secrets,
      env
    );
  });

  it('keeps its identity and reads the latest active value', async () => {
    const { rerender } = render(inProvider(<Page active />));
    const first = sendToMachine;

    rerender(inProvider(<Page active={false} />));
    expect(sendToMachine).toBe(first);
    expect(await first(event)).toEqual({ handled: false });
    expect(slice.reduce).not.toHaveBeenCalled();

    rerender(inProvider(<Page active />));
    await act(async () => {
      expect(await first(event)).toEqual({ error, handled: true });
    });
  });

  it('does not send after the page unmounts', async () => {
    const { rerender } = render(inProvider(<Page active />));

    rerender(inProvider(null));

    expect(await sendToMachine(event)).toEqual({ handled: false });
    expect(slice.reduce).not.toHaveBeenCalled();
  });

  it('returns handled: false without a provider', async () => {
    render(<Page active />);

    expect(await sendToMachine(event)).toEqual({ handled: false });
  });
});
