/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import nodeCrypto from 'crypto';
import {
  decryptRecord,
  deriveSyncKeys,
  encryptRecord,
  parseCryptoKeys,
  tombstone,
} from './crypto';

// Node's crypto is the independent implementation for the expected values.
const MOCK_KB = Buffer.from(Array.from({ length: 32 }, (_, i) => i));
const MOCK_ENC_KEY = Buffer.alloc(32, 0x11);
const MOCK_HMAC_KEY = Buffer.alloc(32, 0x22);
const MOCK_IV = Buffer.alloc(16, 0x33);
const MOCK_BUNDLE = {
  encKey: new Uint8Array(MOCK_ENC_KEY),
  hmacKey: new Uint8Array(MOCK_HMAC_KEY),
};
const MOCK_CLEARTEXT = { id: 'record-1', title: 'Example title ✓' };

const nodeHmac = (ciphertext: string) =>
  nodeCrypto
    .createHmac('sha256', MOCK_HMAC_KEY)
    .update(ciphertext)
    .digest('hex');

function nodeEncrypt(cleartext: object) {
  const cipher = nodeCrypto.createCipheriv(
    'aes-256-cbc',
    MOCK_ENC_KEY,
    MOCK_IV
  );
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(cleartext), 'utf8'),
    cipher.final(),
  ]).toString('base64');
  return {
    ciphertext,
    IV: MOCK_IV.toString('base64'),
    hmac: nodeHmac(ciphertext),
  };
}

function nodeDecrypt(payload: string) {
  const { ciphertext, IV, hmac } = JSON.parse(payload);
  expect(hmac).toBe(nodeHmac(ciphertext));
  const decipher = nodeCrypto.createDecipheriv(
    'aes-256-cbc',
    MOCK_ENC_KEY,
    Buffer.from(IV, 'base64')
  );
  return JSON.parse(
    Buffer.concat([
      decipher.update(Buffer.from(ciphertext, 'base64')),
      decipher.final(),
    ]).toString('utf8')
  );
}

describe('deriveSyncKeys', () => {
  const expectedKSync = Buffer.from(
    nodeCrypto.hkdfSync(
      'sha256',
      MOCK_KB,
      Buffer.alloc(0),
      'identity.mozilla.com/picl/v1/oldsync',
      64
    )
  );

  it('derives the AES key from bytes 0-31 of kSync', async () => {
    const { encKey } = await deriveSyncKeys(new Uint8Array(MOCK_KB));
    expect(Buffer.from(encKey)).toEqual(expectedKSync.subarray(0, 32));
  });

  it('derives the HMAC key from bytes 32-63 of kSync', async () => {
    const { hmacKey } = await deriveSyncKeys(new Uint8Array(MOCK_KB));
    expect(Buffer.from(hmacKey)).toEqual(expectedKSync.subarray(32));
  });

  it('derives clientState from the first 16 bytes of SHA-256(kB)', async () => {
    const { clientState } = await deriveSyncKeys(new Uint8Array(MOCK_KB));
    expect(clientState).toBe(
      nodeCrypto
        .createHash('sha256')
        .update(MOCK_KB)
        .digest()
        .subarray(0, 16)
        .toString('base64url')
    );
    expect(clientState).toMatch(/^[A-Za-z0-9_-]{22}$/);
  });
});

describe('decryptRecord', () => {
  it('decrypts a record that node encrypted', async () => {
    const payload = JSON.stringify(nodeEncrypt(MOCK_CLEARTEXT));
    await expect(decryptRecord(payload, MOCK_BUNDLE)).resolves.toEqual(
      MOCK_CLEARTEXT
    );
  });

  it('rejects a record with a changed ciphertext', async () => {
    const record = nodeEncrypt(MOCK_CLEARTEXT);
    const other = nodeEncrypt({ id: 'record-2' });
    const payload = JSON.stringify({ ...record, ciphertext: other.ciphertext });
    await expect(decryptRecord(payload, MOCK_BUNDLE)).rejects.toThrow(
      'Bad HMAC'
    );
  });

  it.each([
    { name: 'a wrong hmac', hmac: 'ab'.repeat(32) },
    { name: 'a short hmac', hmac: 'abcd' },
    { name: 'a hmac that is not hex', hmac: 'not hex' },
    { name: 'no hmac', hmac: undefined },
  ])('rejects a record with $name', async ({ hmac }) => {
    const payload = JSON.stringify({ ...nodeEncrypt(MOCK_CLEARTEXT), hmac });
    await expect(decryptRecord(payload, MOCK_BUNDLE)).rejects.toThrow(
      'Bad HMAC'
    );
  });

  it('rejects a record under a different HMAC key', async () => {
    const payload = JSON.stringify(nodeEncrypt(MOCK_CLEARTEXT));
    const bundle = { ...MOCK_BUNDLE, hmacKey: new Uint8Array(32).fill(0x44) };
    await expect(decryptRecord(payload, bundle)).rejects.toThrow('Bad HMAC');
  });
});

describe('encryptRecord', () => {
  it('makes a payload that node verifies and decrypts', async () => {
    const payload = await encryptRecord(MOCK_CLEARTEXT, MOCK_BUNDLE);
    expect(nodeDecrypt(payload)).toEqual(MOCK_CLEARTEXT);
  });

  it('uses a 16-byte IV', async () => {
    const { IV } = JSON.parse(await encryptRecord(MOCK_CLEARTEXT, MOCK_BUNDLE));
    expect(Buffer.from(IV, 'base64')).toHaveLength(16);
  });

  it('encrypts a record larger than the argument limit of a function call', async () => {
    const cleartext = { id: 'record-1', children: 'x'.repeat(300_000) };
    const payload = await encryptRecord(cleartext, MOCK_BUNDLE);
    expect(nodeDecrypt(payload)).toEqual(cleartext);
  });
});

describe('parseCryptoKeys', () => {
  const MOCK_OTHER_ENC_KEY = Buffer.alloc(32, 0x55);
  const MOCK_OTHER_HMAC_KEY = Buffer.alloc(32, 0x66);
  const MOCK_KEYS_RECORD = {
    id: 'keys',
    collection: 'crypto',
    default: [
      MOCK_ENC_KEY.toString('base64'),
      MOCK_HMAC_KEY.toString('base64'),
    ],
    collections: {
      tabs: [
        MOCK_OTHER_ENC_KEY.toString('base64'),
        MOCK_OTHER_HMAC_KEY.toString('base64'),
      ],
    },
  };

  it('returns the default bundle', () => {
    expect(parseCryptoKeys(MOCK_KEYS_RECORD)).toEqual(MOCK_BUNDLE);
  });

  it('returns the default bundle for a collection with no override', () => {
    expect(parseCryptoKeys(MOCK_KEYS_RECORD, 'history')).toEqual(MOCK_BUNDLE);
  });

  it('returns the override bundle for a collection that has one', () => {
    expect(parseCryptoKeys(MOCK_KEYS_RECORD, 'tabs')).toEqual({
      encKey: new Uint8Array(MOCK_OTHER_ENC_KEY),
      hmacKey: new Uint8Array(MOCK_OTHER_HMAC_KEY),
    });
  });

  it.each([
    { name: 'no default pair', record: { id: 'keys' } },
    { name: 'a pair with one key', record: { default: ['AAAA'] } },
    { name: 'keys that are not strings', record: { default: [1, 2] } },
    { name: 'keys of the wrong length', record: { default: ['AAAA', 'AAAA'] } },
  ])('throws on a record with $name', ({ record }) => {
    expect(() => parseCryptoKeys(record)).toThrow('Bad crypto/keys record');
  });
});

describe('tombstone', () => {
  it('returns the id with an encrypted { id, deleted: true } payload', async () => {
    const write = await tombstone('record-1', MOCK_BUNDLE);
    expect(write.id).toBe('record-1');
    expect(nodeDecrypt(write.payload)).toEqual({
      id: 'record-1',
      deleted: true,
    });
  });

  it('fits the 512-byte payload limit of the server for the longest id', async () => {
    const write = await tombstone('x'.repeat(64), MOCK_BUNDLE);
    expect(new TextEncoder().encode(write.payload).length).toBeLessThanOrEqual(
      512
    );
  });
});
