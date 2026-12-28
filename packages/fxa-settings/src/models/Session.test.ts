/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Session } from './Session';
import {
  sessionToken as mockSessionToken,
  clearSignedInAccountUid,
} from '../lib/cache';
import {
  dispatchStorageEvent,
  getAccountData,
  setCurrentAccountUid,
  updateAccountData,
} from '../lib/account-storage';
import { ERRNO } from '@fxa/accounts/errors';
import AuthClient from 'fxa-auth-client/browser';

jest.mock('../lib/cache', () => {
  const actual = jest.requireActual('../lib/cache');
  return {
    ...actual,
    sessionToken: jest.fn(),
    clearSignedInAccountUid: jest.fn(),
  };
});

jest.mock('../lib/account-storage', () => ({
  ...jest.requireActual('../lib/account-storage'),
  dispatchStorageEvent: jest.fn(),
}));

describe('Session', () => {
  describe('with two accounts in local storage', () => {
    const SHOWN = { uid: 'shown-uid', sessionToken: 'shown-token' };
    const CURRENT = { uid: 'current-uid', sessionToken: 'current-token' };
    const VERIFIED = { verified: true, sessionVerified: true };
    const UNVERIFIED = { verified: false, sessionVerified: false };
    const authClient = {
      sessionVerifyCode: jest.fn(),
      sessionResendVerifyCode: jest.fn(),
    };
    const session = new Session(authClient as unknown as AuthClient);

    beforeEach(() => {
      jest.clearAllMocks();
      localStorage.clear();
      authClient.sessionVerifyCode.mockResolvedValue({});
      authClient.sessionResendVerifyCode.mockResolvedValue({});
      jest.mocked(mockSessionToken).mockReturnValue(CURRENT.sessionToken);
      updateAccountData({ ...SHOWN, ...UNVERIFIED }, SHOWN.uid);
      updateAccountData({ ...CURRENT, ...UNVERIFIED }, CURRENT.uid);
      setCurrentAccountUid(CURRENT.uid);
    });

    afterAll(() => localStorage.clear());

    it('verifies only the given account', async () => {
      await session.verifySession('123456', { service: 'sync' }, SHOWN);

      expect(authClient.sessionVerifyCode).toHaveBeenCalledWith(
        SHOWN.sessionToken,
        '123456',
        { service: 'sync' }
      );
      expect(getAccountData(SHOWN.uid)).toMatchObject(VERIFIED);
      expect(getAccountData(CURRENT.uid)).toMatchObject(UNVERIFIED);
      expect(dispatchStorageEvent).toHaveBeenCalledWith('isSignedIn');
    });

    it('does not mark a different stored session of the same account as verified', async () => {
      authClient.sessionVerifyCode.mockImplementation(async () => {
        updateAccountData({ sessionToken: 'newer-token' }, SHOWN.uid);
      });

      await session.verifySession('123456', {}, SHOWN);

      expect(getAccountData(SHOWN.uid)).toMatchObject({
        verified: true,
        sessionVerified: false,
        sessionToken: 'newer-token',
      });
    });

    it('verifies the current account when no account is given', async () => {
      await session.verifySession('123456');

      expect(authClient.sessionVerifyCode).toHaveBeenCalledWith(
        CURRENT.sessionToken,
        '123456',
        {}
      );
      expect(getAccountData(CURRENT.uid)).toMatchObject(VERIFIED);
      expect(getAccountData(SHOWN.uid)).toMatchObject(UNVERIFIED);
    });

    it('leaves both accounts unverified when the code is rejected', async () => {
      authClient.sessionVerifyCode.mockRejectedValue(new Error('invalid code'));

      await expect(session.verifySession('123456', {}, SHOWN)).rejects.toThrow(
        'invalid code'
      );

      expect(getAccountData(SHOWN.uid)).toMatchObject(UNVERIFIED);
      expect(getAccountData(CURRENT.uid)).toMatchObject(UNVERIFIED);
    });

    it('resends the code with the given token, or the current one', async () => {
      await session.sendVerificationCode(SHOWN.sessionToken);
      await session.sendVerificationCode();

      expect(authClient.sessionResendVerifyCode.mock.calls).toEqual([
        [SHOWN.sessionToken],
        [CURRENT.sessionToken],
      ]);
    });
  });

  describe('destroy', () => {
    let session: Session;
    let mockAuthClient: jest.Mocked<AuthClient>;
    const mockedSessionToken = jest.mocked(mockSessionToken);
    const mockedClearSignedInAccountUid = jest.mocked(clearSignedInAccountUid);
    const mockedDispatchStorageEvent = jest.mocked(dispatchStorageEvent);

    beforeEach(() => {
      jest.clearAllMocks();
      mockAuthClient = { sessionDestroy: jest.fn() } as any;
      session = new Session(mockAuthClient);
    });

    it('destroys the server session and clears local state', async () => {
      mockedSessionToken.mockReturnValue('valid-token');
      mockAuthClient.sessionDestroy.mockResolvedValue({});

      await session.destroy();

      expect(mockAuthClient.sessionDestroy).toHaveBeenCalledWith('valid-token');
      expect(mockedClearSignedInAccountUid).toHaveBeenCalled();
      expect(mockedDispatchStorageEvent).toHaveBeenCalledWith('isSignedIn');
    });

    it('treats errno 110 (INVALID_TOKEN) as already-destroyed and clears local state', async () => {
      mockedSessionToken.mockReturnValue('stale-token');
      mockAuthClient.sessionDestroy.mockRejectedValue({
        code: 401,
        errno: ERRNO.INVALID_TOKEN,
        message: 'Invalid authentication token in request signature',
      });

      await expect(session.destroy()).resolves.toBeUndefined();

      expect(mockedClearSignedInAccountUid).toHaveBeenCalled();
      expect(mockedDispatchStorageEvent).toHaveBeenCalledWith('isSignedIn');
    });

    it('rethrows non-INVALID_TOKEN errors and skips local cleanup', async () => {
      mockedSessionToken.mockReturnValue('valid-token');
      const networkError = new Error('Network request failed');
      mockAuthClient.sessionDestroy.mockRejectedValue(networkError);

      await expect(session.destroy()).rejects.toThrow('Network request failed');

      expect(mockedClearSignedInAccountUid).not.toHaveBeenCalled();
      expect(mockedDispatchStorageEvent).not.toHaveBeenCalled();
    });

    it('destroys the browser session token after the stored one', async () => {
      mockedSessionToken.mockReturnValue('valid-token');
      mockAuthClient.sessionDestroy.mockResolvedValue({});

      await session.destroy('browser-token');

      expect(mockAuthClient.sessionDestroy.mock.calls).toEqual([
        ['valid-token'],
        ['browser-token'],
      ]);
    });

    it('clears local state when destroying the browser session token fails', async () => {
      mockedSessionToken.mockReturnValue('valid-token');
      mockAuthClient.sessionDestroy
        .mockResolvedValueOnce({})
        .mockRejectedValueOnce(new Error('Network request failed'));

      await expect(session.destroy('browser-token')).resolves.toBeUndefined();

      expect(mockedClearSignedInAccountUid).toHaveBeenCalled();
      expect(mockedDispatchStorageEvent).toHaveBeenCalledWith('isSignedIn');
    });

    it('keeps the browser session token when destroying the stored one fails', async () => {
      mockedSessionToken.mockReturnValue('valid-token');
      mockAuthClient.sessionDestroy.mockRejectedValue(
        new Error('Network request failed')
      );

      await expect(session.destroy('browser-token')).rejects.toThrow(
        'Network request failed'
      );

      expect(mockAuthClient.sessionDestroy).toHaveBeenCalledTimes(1);
    });

    it('skips the server call when there is no session token', async () => {
      mockedSessionToken.mockReturnValue(undefined);

      await session.destroy();

      expect(mockAuthClient.sessionDestroy).not.toHaveBeenCalled();
      expect(mockedClearSignedInAccountUid).toHaveBeenCalled();
      expect(mockedDispatchStorageEvent).toHaveBeenCalledWith('isSignedIn');
    });
  });
});
