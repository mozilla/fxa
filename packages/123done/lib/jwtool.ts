/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Vendored from the shared FxA lib (@fxa/vendored/jwtool) so 123done stays
// self-contained and deployable without the monorepo.

import crypto from 'crypto';
import fs from 'fs';

import { jwk2pem, pem2jwk, type Jwk } from './pem-jwk.ts';

type Claims = Record<string, any>;
type Jwt = { header: Claims; payload: Claims };
type JwkSet = Record<string, PublicJWK>;

const JWT_STRING = /^([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)$/;

function base64url(str: string | Buffer) {
  const base64 = Buffer.from(str as string).toString('base64');
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function sign(jwt: Jwt, pem: string) {
  const header = base64url(JSON.stringify(jwt.header));
  const payload = base64url(JSON.stringify(jwt.payload));
  const signed = header + '.' + payload;
  const s = crypto.createSign('RSA-SHA256');
  s.update(signed);
  const sig = base64url(s.sign(pem));
  return signed + '.' + sig;
}

function decode(str: string) {
  const match = JWT_STRING.exec(str);
  if (!match) {
    return null;
  }
  try {
    return {
      header: JSON.parse(Buffer.from(match[1], 'base64').toString()),
      payload: JSON.parse(Buffer.from(match[2], 'base64').toString()),
      signature: Buffer.from(match[3], 'base64'),
    };
  } catch (e) {
    return null;
  }
}

function verify(str: string, pem: string): Claims | false {
  const jwt = decode(str);
  if (!jwt) {
    return false;
  }
  const signed = str.split('.', 2).join('.');
  const v = crypto.createVerify('RSA-SHA256');
  v.update(signed);
  return v.verify(pem, jwt.signature) ? jwt.payload : false;
}

function addExtras(obj: Jwk, extras?: Claims) {
  extras = extras || {};
  Object.keys(extras).forEach((key) => {
    obj[key] = (extras as Claims)[key];
  });
  return obj;
}

class JWK {
  static fromPEM: (pem: string, extras?: Claims) => PrivateJWK | PublicJWK;
  static fromObject: (obj: Jwk, extras?: Claims) => PrivateJWK | PublicJWK;
  static fromFile: (
    filename: string,
    extras?: Claims
  ) => PrivateJWK | PublicJWK;

  jwk: Jwk;
  pem: string;

  constructor(jwk?: Jwk | null, pem?: string) {
    this.jwk = (jwk || (pem && pem2jwk(pem))) as Jwk;
    this.pem = pem || jwk2pem(jwk as Jwk);
  }

  toJSON() {
    return this.jwk;
  }
}

class PrivateJWK extends JWK {
  signSync(data?: Claims) {
    const payload = data || {};
    payload.iss = this.jwk.iss;
    return sign(
      {
        header: {
          alg: 'RS256',
          jku: this.jwk.jku,
          kid: this.jwk.kid,
        },
        payload: payload,
      },
      this.pem
    );
  }

  async sign(data?: Claims) {
    return Promise.resolve(this.signSync(data));
  }
}

class PublicJWK extends JWK {
  verifySync(str: string) {
    return verify(str, this.pem);
  }

  async verify(str: string) {
    return Promise.resolve(this.verifySync(str));
  }
}

// Attached after the subclasses are defined so the factories can reference them.
JWK.fromPEM = function (pem, extras) {
  const obj = pem2jwk(pem, extras);
  if (obj.d) {
    return new PrivateJWK(obj, pem);
  }
  return new PublicJWK(obj, pem);
};

JWK.fromObject = function (obj, extras) {
  obj = addExtras(obj, extras);
  if (obj.d) {
    return new PrivateJWK(obj);
  }
  return new PublicJWK(obj);
};

JWK.fromFile = function (filename, extras) {
  const file = fs.readFileSync(filename, 'utf8');
  if (file[0] === '{') {
    return JWK.fromObject(JSON.parse(file), extras);
  }
  return JWK.fromPEM(file, extras);
};

class JWTVerificationError extends Error {
  constructor(msg: string) {
    super(msg);
    this.name = 'JWTVerificationError';
    this.message = msg;
  }
}

async function getJwkSet(jku: string) {
  try {
    const res = await fetch(jku, {
      redirect: 'error',
    });
    const body = await res.text();
    const json = JSON.parse(body);
    const set: JwkSet = {};
    json.keys.forEach((key: Jwk) => {
      set[key.kid] = new PublicJWK(key);
    });
    return set;
  } catch (e) {
    throw new JWTVerificationError('bad jku');
  }
}

class JWTool {
  static JWK = JWK;
  static PublicJWK = PublicJWK;
  static PrivateJWK = PrivateJWK;
  static JWTVerificationError = JWTVerificationError;
  static unverify = decode;
  static verify = verify;
  static sign = sign;

  trusted: string[];
  jwkSets: Record<string, JwkSet>;

  constructor(trusted: string[]) {
    this.trusted = trusted;
    this.jwkSets = {};
  }

  async fetch(jku: string, kid: string) {
    let set = this.jwkSets[jku];
    if (set && set[kid]) {
      return set[kid];
    }
    set = await getJwkSet(jku);
    this.jwkSets[jku] = set;
    if (!set[kid]) {
      throw new JWTVerificationError('unknown kid');
    }
    return set[kid];
  }

  async verify(
    str: string,
    defaults?: { jku?: string; kid?: string }
  ): Promise<Claims> {
    defaults = defaults || {};
    const jwt = decode(str);
    if (!jwt) {
      throw new JWTVerificationError('malformed');
    }

    const jku = jwt.header.jku || defaults.jku;
    const kid = jwt.header.kid || defaults.kid;
    if (!this.trusted.includes(jku)) {
      throw new JWTVerificationError('untrusted');
    }
    const jwk = await this.fetch(jku, kid);
    const claims = await jwk.verify(str);
    if (!claims) {
      throw new JWTVerificationError('invalid');
    }
    return claims;
  }
}

export { JWK, PublicJWK, PrivateJWK, JWTVerificationError, JWTool };
