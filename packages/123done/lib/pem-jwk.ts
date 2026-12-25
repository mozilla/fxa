/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Vendored from the shared FxA lib (@fxa/shared/pem-jwk) so 123done stays
// self-contained and deployable without the monorepo.

import { createPrivateKey, createPublicKey, type JsonWebKey } from 'crypto';

// Callers add their own fields, such as iss and jku.
export type Jwk = JsonWebKey & Record<string, any>;

export function pem2jwk(pem: string, extras?: object): Jwk {
  if (pem.includes('PUBLIC')) {
    return Object.assign(
      createPublicKey({ key: pem }).export({ format: 'jwk' }),
      extras || {}
    );
  }
  return Object.assign(
    createPrivateKey({ key: pem }).export({ format: 'jwk' }),
    extras || {}
  );
}

export function jwk2pem(jwk: Jwk): string {
  if (jwk.d) {
    return createPrivateKey({ key: jwk, format: 'jwk' })
      .export({
        format: 'pem',
        type: 'pkcs1',
      })
      .toString()
      .trim();
  }
  return createPublicKey({ key: jwk, format: 'jwk' })
    .export({
      format: 'pem',
      type: 'pkcs1',
    })
    .toString()
    .trim();
}
