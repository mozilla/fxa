/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  convertedBoolean,
  convertedNumber,
  metricsContext,
  verificationMethod,
  newsletters,
  resourceUrl,
  scope,
  scopeSet,
  service,
  uri,
  url,
} from '@fxa/accounts/dto';
import Joi from 'joi';
import { z } from 'zod';

const joiMetricsContext = require('../../metrics/context').schema;
const validators = require('../validators');
const oauthValidators = require('../../oauth/validators');

const flowId = 'a'.repeat(64);

describe('Zod primitives parity with Joi', () => {
  it.each([
    ['missing', undefined],
    ['empty', {}],
    ['a flow', { flowId, flowBeginTime: 1 }],
    ['a flowId without flowBeginTime', { flowId }],
    ['a flowBeginTime without flowId', { flowBeginTime: 1 }],
    ['a short flowId', { flowId: 'ab', flowBeginTime: 1 }],
    ['a non-hex deviceId', { deviceId: 'z'.repeat(32) }],
    ['a deviceId', { deviceId: 'a'.repeat(32) }],
    ['a clientId', { clientId: 'b'.repeat(16) }],
    ['a zero flowBeginTime', { flowId, flowBeginTime: 0 }],
    ['a fractional flowBeginTime', { flowId, flowBeginTime: 1.5 }],
    ['a string flowBeginTime', { flowId, flowBeginTime: '1700000000000' }],
    ['a non-numeric flowBeginTime', { flowId, flowBeginTime: 'abc' }],
    ['a negative string flowBeginTime', { flowId, flowBeginTime: '-5' }],
    ['an entrypoint', { entrypoint: 'preferences:sync' }],
    ['a bad entrypoint', { entrypoint: 'a b' }],
    ['an empty entrypoint', { entrypoint: '' }],
    ['a utm value', { utmSource: 'a/b.c%d-e' }],
    ['a bad utm value', { utmSource: 'a+b' }],
    [
      'the referral utmCampaign',
      { utmCampaign: 'page+referral+-+not+part+of+a+campaign' },
    ],
    ['a long productId', { productId: 'p'.repeat(129) }],
    ['a service', { service: 'sync' }],
    ['an undeclared key', { foo: 'bar' }],
    ['a non-object', 'flow'],
  ])('metricsContext agrees on %s', (_, value) => {
    const joiValid = !joiMetricsContext.validate(value).error;
    expect(metricsContext.safeParse(value).success).toBe(joiValid);
  });

  it.each([
    'sync',
    'abc-123',
    '',
    'a'.repeat(16),
    'a'.repeat(17),
    'not valid!',
    'a_b',
  ])('service agrees on %p', (value) => {
    const joiValid = !validators.service.validate(value).error;
    expect(service.safeParse(value).success).toBe(joiValid);
  });

  // Joi's converted value, or 'invalid'.
  const joiOut = (schema: Joi.Schema, value: unknown) => {
    const { error, value: out } = schema.validate(value);
    return error ? 'invalid' : out;
  };
  const zodOut = (schema: any, value: unknown) => {
    const result = schema.safeParse(value);
    return result.success ? result.data : 'invalid';
  };

  it.each([
    'true',
    'false',
    'TRUE',
    'False',
    ' true',
    '1',
    '0',
    'yes',
    '',
    true,
    false,
    1,
    null,
  ])('convertedBoolean agrees on %p', (value) => {
    expect(zodOut(convertedBoolean, value)).toEqual(
      joiOut(Joi.boolean(), value)
    );
  });

  it.each([
    5,
    '5',
    ' 5 ',
    '5.0',
    '+5',
    '-5',
    '.5',
    '1e3',
    '',
    ' ',
    'abc',
    '5abc',
    '0x10',
    'Infinity',
    'NaN',
    '1e400',
    '9007199254740991',
    '9007199254740993',
    Number.MAX_SAFE_INTEGER + 2,
    true,
    null,
  ])('convertedNumber agrees on %p', (value) => {
    expect(zodOut(convertedNumber(z.number()), value)).toEqual(
      joiOut(Joi.number(), value)
    );
  });

  it.each(['1', '1.5', '0', '-5', 1.5])(
    'convertedNumber keeps int().positive() on %p',
    (value) => {
      expect(
        zodOut(convertedNumber(z.number().int().positive()), value)
      ).toEqual(joiOut(Joi.number().integer().positive(), value));
    }
  );

  it.each([
    undefined,
    [],
    ['mozilla-accounts', 'hubs'],
    ['spam'],
    [''],
    'hubs',
  ])('newsletters agrees on %p', (value) => {
    expect(zodOut(newsletters, value)).toEqual(
      joiOut(validators.newsletters, value)
    );
  });

  it.each(['email', 'email-otp', 'totp-2fa', 'sms', '', 1])(
    'verificationMethod agrees on %p',
    (value) => {
      expect(zodOut(verificationMethod, value)).toEqual(
        joiOut(validators.verificationMethod, value)
      );
    }
  );
  const scopeValues = (value: any) =>
    value === 'invalid' ? value : value.getScopeValues();

  it.each([
    'profile',
    'openid profile:email',
    'https://identity.mozilla.com/apps/oldsync',
    '',
    '  profile  ',
    'a"b',
    'https://example.com/a/../b',
    'a'.repeat(512),
    'a'.repeat(513),
    null,
    1,
  ])('scopeSet and scope agree with the OAuth scope on %p', (value) => {
    const joi = joiOut(oauthValidators.scope, value);
    expect(scopeValues(zodOut(scopeSet, value))).toEqual(scopeValues(joi));
    // The response form checks the same string and keeps it unchanged.
    expect(zodOut(scope, value)).toEqual(joi === 'invalid' ? joi : value);
  });

  it.each([
    'https://example.com',
    'https://example.com/',
    'http://localhost:3030/a?b=c#d',
    'https://user@example.com/',
    'http://[::1]:8080/',
    'http://127.0.0.1/',
    'https://EXAMPLE.com/',
    'https://example.com/a|b',
    'https://example.com/a b',
    'https:///a',
    'http:/a',
    'ftp://example.com/',
    'urn:ietf:wg:oauth:2.0:oob',
    'file:///etc/hosts',
    '/relative',
    '',
    `https://example.com/${'%'.repeat(250)}`,
  ])('uri, url and resourceUrl agree on %p', (value) => {
    expect(zodOut(uri(), value)).toEqual(joiOut(Joi.string().uri(), value));
    expect(zodOut(uri(['http', 'https']), value)).toEqual(
      joiOut(Joi.string().uri({ scheme: ['http', 'https'] }), value)
    );
    expect(zodOut(url, value)).toEqual(joiOut(validators.url(), value));
    expect(zodOut(resourceUrl, value)).toEqual(
      joiOut(validators.resourceUrl, value)
    );
  });
});
