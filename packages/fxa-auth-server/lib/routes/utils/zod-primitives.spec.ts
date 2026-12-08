/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { metricsContext, service } from '@fxa/accounts/dto';

const joiMetricsContext = require('../../metrics/context').schema;
const validators = require('../validators');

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
});
