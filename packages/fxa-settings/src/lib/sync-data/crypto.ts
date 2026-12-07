/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { hkdf } from 'fxa-auth-client/lib/crypto';
import {
  hexToUint8,
  uint8ToBase64Url,
  uint8ToHex,
} from 'fxa-auth-client/lib/utils';

export type KeyBundle = { encKey: Uint8Array; hmacKey: Uint8Array };
export type SyncKeys = KeyBundle & { clientState: string };
export type RecordWrite = { id: string; payload: string };

const encoder = new TextEncoder();

// A loop, because String.fromCharCode(...bytes) overflows the stack on a large record.
const toBase64 = (bytes: Uint8Array) => {
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
};

const fromBase64 = (value: string) =>
  Uint8Array.from(atob(value), (c) => c.charCodeAt(0));

const aesKey = (key: Uint8Array, usage: 'encrypt' | 'decrypt') =>
  crypto.subtle.importKey('raw', key, 'AES-CBC', false, [usage]);

async function hmac(key: Uint8Array, text: string) {
  const hmacKey = await crypto.subtle.importKey(
    'raw',
    key,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return new Uint8Array(
    await crypto.subtle.sign('HMAC', hmacKey, encoder.encode(text))
  );
}

export async function deriveSyncKeys(kB: Uint8Array): Promise<SyncKeys> {
  const kSync = await hkdf(
    kB,
    new Uint8Array(0),
    encoder.encode('identity.mozilla.com/picl/v1/oldsync'),
    64
  );
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', kB));
  return {
    encKey: kSync.slice(0, 32),
    hmacKey: kSync.slice(32),
    clientState: uint8ToBase64Url(hash.slice(0, 16)),
  };
}

export async function decryptRecord(
  payload: string,
  bundle: KeyBundle
): Promise<Record<string, unknown>> {
  const { ciphertext, IV, hmac: expectedHex } = JSON.parse(payload);
  if (typeof ciphertext !== 'string' || typeof IV !== 'string') {
    throw new Error('Bad record');
  }
  const actual = await hmac(bundle.hmacKey, ciphertext);
  let expected: Uint8Array;
  try {
    expected = hexToUint8(expectedHex);
  } catch {
    throw new Error('Bad HMAC');
  }
  // No early exit: the compare time must not depend on where the bytes differ.
  let diff = actual.length ^ expected.length;
  for (let i = 0; i < actual.length; i++) {
    diff |= actual[i] ^ expected[i];
  }
  if (diff !== 0) {
    throw new Error('Bad HMAC');
  }
  const cleartext = await crypto.subtle.decrypt(
    { name: 'AES-CBC', iv: fromBase64(IV) },
    await aesKey(bundle.encKey, 'decrypt'),
    fromBase64(ciphertext)
  );
  return JSON.parse(new TextDecoder().decode(cleartext));
}

export async function encryptRecord(
  cleartext: object,
  bundle: KeyBundle
): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const ciphertext = toBase64(
    new Uint8Array(
      await crypto.subtle.encrypt(
        { name: 'AES-CBC', iv },
        await aesKey(bundle.encKey, 'encrypt'),
        encoder.encode(JSON.stringify(cleartext))
      )
    )
  );
  return JSON.stringify({
    ciphertext,
    IV: toBase64(iv),
    hmac: uint8ToHex(await hmac(bundle.hmacKey, ciphertext)),
  });
}

/** Returns the key bundle for `collection` from the decrypted `crypto/keys` record. */
export function parseCryptoKeys(
  decrypted: Record<string, unknown>,
  collection?: string
): KeyBundle {
  const overrides = decrypted.collections as Record<string, unknown> | null;
  const pair = (collection && overrides?.[collection]) || decrypted.default;
  if (
    !Array.isArray(pair) ||
    pair.length !== 2 ||
    pair.some((key) => typeof key !== 'string')
  ) {
    throw new Error('Bad crypto/keys record');
  }
  const [encKey, hmacKey] = pair.map(fromBase64);
  if (encKey.length !== 32 || hmacKey.length !== 32) {
    throw new Error('Bad crypto/keys record');
  }
  return { encKey, hmacKey };
}

export async function tombstone(
  id: string,
  bundle: KeyBundle
): Promise<RecordWrite> {
  return { id, payload: await encryptRecord({ id, deleted: true }, bundle) };
}
