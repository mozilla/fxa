/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  idTokenVerifyRequestSchema,
  idTokenVerifyResponseSchema,
} from './oauth-id-token.dto';

const claims = {
  iss: 'http://localhost:9000',
  alg: 'RS256',
  aud: 'dcdb5ae7add825d2',
  sub: 'a1b2c3',
  exp: 1700000100,
  iat: 1700000000,
  amr: ['pwd', 'otp'],
  at_hash: '47DEQpj8HBSa-_TImW-5JA',
  acr: 'AAL2',
  'fxa-aal': 2,
};

describe('idTokenVerifyRequestSchema', () => {
  const request = {
    client_id: 'dcdb5ae7add825d2',
    id_token: 'header.body.sig',
  };

  it('defaults expiry_grace_period to 0', () => {
    expect(idTokenVerifyRequestSchema.parse(request)).toEqual({
      ...request,
      expiry_grace_period: 0,
    });
  });

  it('converts a form-encoded expiry_grace_period', () => {
    expect(
      idTokenVerifyRequestSchema.parse({
        ...request,
        expiry_grace_period: '600',
      }).expiry_grace_period
    ).toBe(600);
  });

  it('strips an unknown key', () => {
    expect(
      idTokenVerifyRequestSchema.parse({ ...request, extra: 'x' })
    ).not.toHaveProperty('extra');
  });

  it.each(['client_id', 'id_token'])('requires %s', (key) => {
    expect(
      idTokenVerifyRequestSchema.safeParse({ ...request, [key]: undefined })
        .success
    ).toBe(false);
  });
});

describe('idTokenVerifyResponseSchema', () => {
  it('accepts the named claims', () => {
    expect(idTokenVerifyResponseSchema.parse(claims)).toEqual(claims);
  });

  it('keeps an extra claim', () => {
    const withExtra = { ...claims, 'fxa-lastAuthAt': 1700000000 };
    expect(idTokenVerifyResponseSchema.parse(withExtra)).toEqual(withExtra);
  });

  it('accepts no claims', () => {
    expect(idTokenVerifyResponseSchema.safeParse({}).success).toBe(true);
  });

  it('rejects a non-string amr value', () => {
    expect(
      idTokenVerifyResponseSchema.safeParse({ ...claims, amr: [1] }).success
    ).toBe(false);
  });
});
