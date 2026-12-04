/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { queryStringToGenericData } from '../../../lib/model-data';
import { SigninQueryParams } from './query-params';

/**
 * These tests spot check certain validation rules. We don't necessary want to revalidate that
 * the class-validator works, but there are certain params that we might want to keep an eye on
 * due to curve balls thrown in the past.
 */

describe('SigninQueryParams checks', function () {
  function validate(query: string) {
    return new SigninQueryParams(queryStringToGenericData(query)).tryValidate();
  }

  it('checks email', () => {
    expect(validate('email=test+test@gmail.com').isValid).toBeFalsy();
    expect(validate('email=test%2Btest%40gmail.com').isValid).toBeTruthy(); // supports uri encoding
    expect(validate('email=test%2Btest-gmail.com').isValid).toBeFalsy(); // missing @
  });

  it('accepts an email with a dot before the @', () => {
    expect(validate('email=first.last.%40gmail.com').isValid).toBe(true);
  });

  it.each([
    ['a space in the local part', 'email=first%20last%40gmail.com'],
    ['no TLD', 'email=user%40localhost'],
  ])('rejects an email with %s', (_shape, query) => {
    expect(validate(query).isValid).toBe(false);
  });

  it('checks redirect uri', () => {
    expect(
      validate('redirect_to=https://localhost:3030/app?foo=bar').isValid
    ).toBeTruthy();
    expect(
      validate('redirect_to=tps://localhost:3030/app?foo=bar').isValid
    ).toBeFalsy();
    expect(
      validate('redirect_to=urn:ietf:wg:oauth:2.0:oob:pair-auth-webchannel')
        .isValid
    ).toBeFalsy();
  });
});
