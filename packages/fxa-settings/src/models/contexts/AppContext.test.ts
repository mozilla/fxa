/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import AuthClient from 'fxa-auth-client/browser';
import { initializeAppContext } from './AppContext';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { navigateWithQuery } from '../../lib/utilities';
import { updateExtendedAccountState } from '../../lib/account-storage';
import { currentAccount } from '../../lib/cache';
import { setStoredSignedInStatus } from '../Session';

jest.mock('fxa-auth-client/browser', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('../../lib/config', () => ({
  __esModule: true,
  ...jest.requireActual('../../lib/config'),
  readConfigMeta: jest.fn(),
}));
jest.mock('../../lib/utilities', () => ({
  ...jest.requireActual('../../lib/utilities'),
  navigateWithQuery: jest.fn(),
}));
jest.mock('../../lib/account-storage', () => ({
  ...jest.requireActual('../../lib/account-storage'),
  updateExtendedAccountState: jest.fn(),
}));
jest.mock('../../lib/cache', () => ({
  ...jest.requireActual('../../lib/cache'),
  currentAccount: jest.fn(),
}));
jest.mock('../Session', () => ({
  ...jest.requireActual('../Session'),
  setStoredSignedInStatus: jest.fn(),
}));

const storedAccount = {
  email: 'user@example.com',
  sessionToken: 'session-token',
  uid: 'abc123',
  verified: true,
};

function captureErrorHandler(): (error: unknown) => Promise<never> {
  initializeAppContext();
  const [, options] = (AuthClient as unknown as jest.Mock).mock.calls[0];
  return options.errorHandler;
}

function authError(errno: number) {
  return Object.assign(new Error('auth error'), { errno });
}

beforeEach(() => {
  jest.clearAllMocks();
  (currentAccount as jest.Mock).mockReturnValue(storedAccount);
  window.history.pushState({}, '', '/settings');
});

describe('initializeAppContext errorHandler', () => {
  it('sends INSUFFICIENT_AAL on a settings path to the TOTP step-up and rethrows', async () => {
    const errorHandler = captureErrorHandler();
    const error = authError(AuthUiErrors.INSUFFICIENT_AAL.errno!);

    await expect(errorHandler(error)).rejects.toBe(error);

    expect(updateExtendedAccountState).toHaveBeenCalledWith({ totp: null });
    expect(navigateWithQuery).toHaveBeenCalledWith('/signin_totp_code', {
      state: { ...storedAccount, isSessionAALUpgrade: true },
    });
    expect(
      (updateExtendedAccountState as jest.Mock).mock.invocationCallOrder[0]
    ).toBeLessThan(
      (navigateWithQuery as jest.Mock).mock.invocationCallOrder[0]
    );
    expect(setStoredSignedInStatus).not.toHaveBeenCalled();
  });

  it('does not navigate for INSUFFICIENT_AAL off a settings path', async () => {
    window.history.pushState({}, '', '/signin');
    const errorHandler = captureErrorHandler();
    const error = authError(AuthUiErrors.INSUFFICIENT_AAL.errno!);

    await expect(errorHandler(error)).rejects.toBe(error);

    expect(updateExtendedAccountState).not.toHaveBeenCalled();
    expect(navigateWithQuery).not.toHaveBeenCalled();
  });

  it('marks the user signed out for INVALID_TOKEN on a settings path', async () => {
    const errorHandler = captureErrorHandler();
    const error = authError(AuthUiErrors.INVALID_TOKEN.errno!);

    await expect(errorHandler(error)).rejects.toBe(error);

    expect(setStoredSignedInStatus).toHaveBeenCalledWith(false);
    expect(navigateWithQuery).not.toHaveBeenCalled();
  });

  it('rethrows an error that is not an AuthUiError untouched', async () => {
    const errorHandler = captureErrorHandler();
    const error = new Error('network down');

    await expect(errorHandler(error)).rejects.toBe(error);

    expect(updateExtendedAccountState).not.toHaveBeenCalled();
    expect(navigateWithQuery).not.toHaveBeenCalled();
    expect(setStoredSignedInStatus).not.toHaveBeenCalled();
  });
});
