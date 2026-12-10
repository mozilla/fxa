/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AuthUiErrors } from '../../auth-errors/auth-errors';
import { kbFromPassword } from './kb-from-password';

type KbAuthClient = Parameters<typeof kbFromPassword>[0];
type Reauthed = Awaited<ReturnType<KbAuthClient['sessionReauth']>>;

const MOCK_SESSION_TOKEN = 'deadbeef';
const MOCK_EMAILS = {
  original: 'signup@example.com',
  primary: 'user@example.com',
};
const MOCK_KB_HEX = '07'.repeat(32);
const MOCK_REAUTHED = {
  uid: 'abc123',
  emailVerified: true,
  sessionVerified: true,
  metricsEnabled: true,
  verified: true,
  unwrapBKey: 'unwrap',
} satisfies Reauthed;

const authClient = (): jest.Mocked<KbAuthClient> => ({
  accountEmails: jest.fn().mockResolvedValue(MOCK_EMAILS),
  sessionReauth: jest
    .fn()
    .mockResolvedValue({ ...MOCK_REAUTHED, keyFetchToken: 'kft' }),
  sessionReauthWithAuthPW: jest.fn(),
  accountKeys: jest.fn().mockResolvedValue({ kA: 'aa', kB: MOCK_KB_HEX }),
});

describe('kbFromPassword', () => {
  it('returns kB as bytes', async () => {
    const kB = await kbFromPassword(authClient(), MOCK_SESSION_TOKEN, 'pw');

    expect(kB).toEqual(new Uint8Array(32).fill(7));
  });

  it('reauthenticates with the password and asks for keys', async () => {
    const client = authClient();

    await kbFromPassword(client, MOCK_SESSION_TOKEN, 'pw');

    expect(client.sessionReauth).toHaveBeenCalledWith(
      MOCK_SESSION_TOKEN,
      MOCK_EMAILS,
      'pw',
      { keys: true, reason: 'passkey_wrap' }
    );
  });

  it('fetches the keys with the tokens of the reauth', async () => {
    const client = authClient();

    await kbFromPassword(client, MOCK_SESSION_TOKEN, 'pw');

    expect(client.accountKeys).toHaveBeenCalledWith('kft', 'unwrap');
  });

  it('rejects with the auth error when the password is wrong', async () => {
    const client = authClient();
    client.sessionReauth.mockRejectedValue(AuthUiErrors.INCORRECT_PASSWORD);

    await expect(
      kbFromPassword(client, MOCK_SESSION_TOKEN, 'wrong')
    ).rejects.toBe(AuthUiErrors.INCORRECT_PASSWORD);
    expect(client.accountKeys).not.toHaveBeenCalled();
  });

  it('rejects and starts no reauth when the emails cannot be read', async () => {
    const client = authClient();
    client.accountEmails.mockRejectedValue(AuthUiErrors.INVALID_TOKEN);

    await expect(kbFromPassword(client, MOCK_SESSION_TOKEN, 'pw')).rejects.toBe(
      AuthUiErrors.INVALID_TOKEN
    );
    expect(client.sessionReauth).not.toHaveBeenCalled();
  });

  it('rejects and fetches no keys when the reauth returns no key material', async () => {
    const client = authClient();
    client.sessionReauth.mockResolvedValue(MOCK_REAUTHED);

    await expect(
      kbFromPassword(client, MOCK_SESSION_TOKEN, 'pw')
    ).rejects.toThrow('Reauth returned no keyFetchToken or unwrapBKey');
    expect(client.accountKeys).not.toHaveBeenCalled();
  });

  it('rejects with the error of the key fetch', async () => {
    const client = authClient();
    client.accountKeys.mockRejectedValue(AuthUiErrors.THROTTLED);

    await expect(kbFromPassword(client, MOCK_SESSION_TOKEN, 'pw')).rejects.toBe(
      AuthUiErrors.THROTTLED
    );
  });
});
