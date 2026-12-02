/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  disconnectWithRetry,
  getSyncCapableDevices,
  leavesDevicesSignedIn,
} from './utils';
import { MOCK_SYNC_CLIENTS } from '../DataCollection/mocks';

const [macBook, iPhone] = MOCK_SYNC_CLIENTS;

describe('getSyncCapableDevices', () => {
  it('merges clients that share a name into one row holding all of them', () => {
    const oauthSession = {
      ...macBook,
      deviceId: null,
      isSyncCapable: false,
      isCurrentSession: false,
    };

    expect(getSyncCapableDevices([macBook, oauthSession])).toEqual([
      {
        name: macBook.name,
        deviceType: 'desktop',
        isCurrentSession: true,
        clients: [macBook, oauthSession],
      },
    ]);
  });

  it('marks the row as the current device when any client in it is', () => {
    const olderSession = { ...iPhone, isSyncCapable: false };
    const currentSession = {
      ...iPhone,
      isSyncCapable: false,
      isCurrentSession: true,
    };

    expect(
      getSyncCapableDevices([iPhone, olderSession, currentSession])[0]
        .isCurrentSession
    ).toBe(true);
  });

  it('drops names where no client holds the Sync key', () => {
    expect(
      getSyncCapableDevices([{ ...iPhone, isSyncCapable: false }])
    ).toEqual([]);
  });

  it('keeps a device named like an Object property', () => {
    const client = { ...iPhone, name: 'constructor' };
    expect(getSyncCapableDevices([client])).toEqual([
      {
        name: 'constructor',
        deviceType: 'mobile',
        isCurrentSession: false,
        clients: [client],
      },
    ]);
  });
});

describe('leavesDevicesSignedIn', () => {
  const devices = getSyncCapableDevices(MOCK_SYNC_CLIENTS);

  it('is false when every sync-capable device is signed out', () => {
    expect(leavesDevicesSignedIn(devices, MOCK_SYNC_CLIENTS)).toBe(false);
  });

  it.each([
    ['no devices are chosen', []],
    ['only this device is chosen', [macBook]],
    ['every device but this one is chosen', MOCK_SYNC_CLIENTS.slice(1)],
  ])('is true when %s', (_, signOutClients) => {
    expect(leavesDevicesSignedIn(devices, signOutClients)).toBe(true);
  });
});

describe('disconnectWithRetry', () => {
  const lostResponse = new Error('response lost');

  it('disconnects once when the first attempt succeeds', async () => {
    const disconnect = jest.fn().mockResolvedValue(undefined);
    await disconnectWithRetry(disconnect, iPhone);
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('retries once after a failure', async () => {
    const disconnect = jest
      .fn()
      .mockRejectedValueOnce(lostResponse)
      .mockResolvedValueOnce(undefined);
    await disconnectWithRetry(disconnect, iPhone);
    expect(disconnect).toHaveBeenCalledTimes(2);
    expect(disconnect).toHaveBeenNthCalledWith(2, iPhone);
  });

  it('throws when the retry fails too', async () => {
    const disconnect = jest.fn().mockRejectedValue(lostResponse);
    await expect(disconnectWithRetry(disconnect, iPhone)).rejects.toBe(
      lostResponse
    );
    expect(disconnect).toHaveBeenCalledTimes(2);
  });

  it('treats an invalid token on the retry for this device as signed out', async () => {
    const disconnect = jest
      .fn()
      .mockRejectedValueOnce(lostResponse)
      .mockRejectedValueOnce({ errno: 110 });
    await expect(disconnectWithRetry(disconnect, macBook)).resolves.toBe(
      undefined
    );
  });

  // The session was already invalid, so nothing was signed out.
  it('throws an invalid token on the first attempt without retrying', async () => {
    const invalidToken = { errno: 110 };
    const disconnect = jest.fn().mockRejectedValue(invalidToken);
    await expect(disconnectWithRetry(disconnect, macBook)).rejects.toBe(
      invalidToken
    );
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  describe('when the retry finds the device already deleted', () => {
    const unknownDevice = { errno: 123 };

    it('revokes the refresh token the first attempt may have left', async () => {
      const client = { ...iPhone, refreshTokenId: 'r'.repeat(64) };
      const disconnect = jest
        .fn()
        .mockRejectedValueOnce(lostResponse)
        .mockRejectedValueOnce(unknownDevice)
        .mockResolvedValueOnce(undefined);
      await disconnectWithRetry(disconnect, client);
      expect(disconnect).toHaveBeenCalledTimes(3);
      expect(disconnect).toHaveBeenLastCalledWith({
        ...client,
        deviceId: null,
        sessionTokenHandle: null,
      });
    });

    it('throws when revoking the refresh token fails', async () => {
      const client = { ...iPhone, refreshTokenId: 'r'.repeat(64) };
      const disconnect = jest
        .fn()
        .mockRejectedValueOnce(lostResponse)
        .mockRejectedValueOnce(unknownDevice)
        .mockRejectedValueOnce(lostResponse);
      await expect(disconnectWithRetry(disconnect, client)).rejects.toBe(
        lostResponse
      );
    });

    it('is signed out when the device had no refresh token', async () => {
      const client = { ...iPhone, refreshTokenId: null };
      const disconnect = jest
        .fn()
        .mockRejectedValueOnce(lostResponse)
        .mockRejectedValueOnce(unknownDevice);
      await expect(disconnectWithRetry(disconnect, client)).resolves.toBe(
        undefined
      );
      expect(disconnect).toHaveBeenCalledTimes(2);
    });
  });

  // Another device's sign-out is sent with this session, so an invalid token
  // means this session ended, not that the other device signed out.
  it('throws an invalid token on the retry for another device', async () => {
    const invalidToken = { errno: 110 };
    const disconnect = jest
      .fn()
      .mockRejectedValueOnce(lostResponse)
      .mockRejectedValueOnce(invalidToken);
    await expect(disconnectWithRetry(disconnect, iPhone)).rejects.toBe(
      invalidToken
    );
  });
});
