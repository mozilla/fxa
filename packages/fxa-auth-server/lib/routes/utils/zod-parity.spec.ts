/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Joi from 'joi';
import type { z } from 'zod';
import {
  createRecoveryKeyRequestSchema,
  recoveryCodeRequestSchema,
  recoveryCodesRequestSchema,
  recoveryKeyHintRequestSchema,
  recoveryPhoneCodeRequestSchema,
  recoveryPhoneCreateRequestSchema,
  recoveryPhoneGetResponseSchema,
  sessionVerifyTotpRequestSchema,
} from '@fxa/accounts/dto';

const validators = require('../validators');
const METRICS_CONTEXT_SCHEMA = require('../../metrics/context').schema;

// The Joi schemas the Zod DTOs replaced, rebuilt from the same validators.
const joiSchemas = {
  sessionVerifyTotp: Joi.object({
    code: Joi.string().max(32).regex(validators.DIGITS).required(),
    service: validators.service,
    metricsContext: METRICS_CONTEXT_SCHEMA,
  }),
  recoveryCode: Joi.object({
    code: validators.recoveryCode(20, validators.BASE_36),
  }),
  recoveryCodes: validators.recoveryCodes(8, 20),
  createRecoveryKey: Joi.object({
    recoveryKeyId: validators.recoveryKeyId,
    recoveryData: validators.recoveryData,
    enabled: Joi.boolean().default(true),
    replaceKey: Joi.boolean().default(false),
  }),
  recoveryKeyHint: Joi.object({ hint: validators.recoveryKeyHint }),
  recoveryPhoneCreate: Joi.object({
    phoneNumber: Joi.string().regex(validators.E164_NUMBER).required(),
  }),
  recoveryPhoneCode: Joi.object({ code: Joi.string().min(6).max(8) }),
  recoveryPhoneGet: Joi.object({
    exists: Joi.boolean().required(),
    phoneNumber: validators.maskedPhoneNumber,
    nationalFormat: validators.maskedPhoneNumber,
  }),
};

const flowId = 'a'.repeat(64);

const cases: [keyof typeof joiSchemas, z.ZodType, unknown[]][] = [
  [
    'sessionVerifyTotp',
    sessionVerifyTotpRequestSchema,
    [
      { code: '123456' },
      { code: '12a456' },
      { code: '1'.repeat(33) },
      {},
      { code: '123456', service: 'sync' },
      { code: '123456', service: 'bad service' },
      { code: '123456', metricsContext: { flowId, flowBeginTime: 1 } },
      { code: '123456', metricsContext: { flowId, flowBeginTime: '1' } },
      { code: '123456', metricsContext: { flowId } },
      { code: '123456', metricsContext: { flowBeginTime: 1 } },
      { code: '123456', metricsContext: { flowId, flowBeginTime: -1 } },
      { code: '123456', metricsContext: { flowId, flowBeginTime: 1.5 } },
      { code: '123456', metricsContext: { authMethod: 'injected' } },
      {
        code: '123456',
        metricsContext: {
          utmCampaign: 'page+referral+-+not+part+of+a+campaign',
          utmSource: 'a/b.c%d-e',
          entrypoint: 'x:y.z-w',
        },
      },
      { code: '123456', metricsContext: { utmSource: 'bad source' } },
      { code: '123456', metricsContext: { deviceId: 'a'.repeat(31) } },
    ],
  ],
  [
    'recoveryCode',
    recoveryCodeRequestSchema,
    [{}, { code: 'abcd1234' }, { code: 'abc' }, { code: 'abcd-1234' }],
  ],
  [
    'recoveryCodes',
    recoveryCodesRequestSchema(8),
    [
      { recoveryCodes: ['abcd1234'] },
      { recoveryCodes: [] },
      { recoveryCodes: ['abcd1234', 'abcd1234'] },
      { recoveryCodes: Array.from({ length: 9 }, (_, i) => `abcd123${i}`) },
      { recoveryCodes: ['short'] },
      {},
    ],
  ],
  [
    'createRecoveryKey',
    createRecoveryKeyRequestSchema,
    [
      { recoveryKeyId: 'ab'.repeat(16), recoveryData: 'data.1' },
      { recoveryKeyId: 'ab'.repeat(17), recoveryData: 'data' },
      { recoveryData: '!!!' },
      { recoveryData: '!a!' },
      { recoveryKeyId: 'ab', recoveryData: 'x', enabled: false },
      { recoveryKeyId: 'ab' },
    ],
  ],
  [
    'recoveryKeyHint',
    recoveryKeyHintRequestSchema,
    [{ hint: 'my hint' }, { hint: 'a\u0007b' }, { hint: 'x'.repeat(256) }, {}],
  ],
  [
    'recoveryPhoneCreate',
    recoveryPhoneCreateRequestSchema,
    [
      { phoneNumber: '+15555550100' },
      { phoneNumber: '5555550100' },
      { phoneNumber: '+0555' },
      {},
    ],
  ],
  [
    'recoveryPhoneCode',
    recoveryPhoneCodeRequestSchema,
    [{}, { code: '123456' }, { code: '12345' }, { code: '123456789' }],
  ],
  [
    'recoveryPhoneGet',
    recoveryPhoneGetResponseSchema,
    [
      { exists: false },
      { exists: true, phoneNumber: '+*******0100', nationalFormat: null },
      { exists: true, phoneNumber: '+15555550100' },
    ],
  ],
];

describe('Zod DTOs accept and reject the same input as the Joi schemas', () => {
  const rows = cases.flatMap(([name, zodSchema, inputs]) =>
    inputs.map(
      (input) => [name, JSON.stringify(input), zodSchema, input] as const
    )
  );

  it.each(rows)('%s %s', (name, _label, zodSchema, input) => {
    const joi = joiSchemas[name].validate(input, { stripUnknown: true });
    const zod = zodSchema.safeParse(input);
    expect(zod.success).toBe(!joi.error);
    if (zod.success) {
      expect(zod.data).toEqual(joi.value);
    }
  });
});
