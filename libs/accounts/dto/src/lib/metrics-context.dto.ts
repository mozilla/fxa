/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedNumber, hexString } from './primitives';

// Ports SCHEMA in fxa-auth-server/lib/metrics/context.js.
const entrypoint = z
  .string()
  .max(128)
  .regex(/^[\w.:-]+$/);
const utm = z
  .string()
  .max(128)
  .regex(/^[\w/.%-]+$/);

// Joi `.unknown(false)` rejects unknown keys even under `stripUnknown`, so a
// client cannot inject server-owned fields such as `authMethod`.
export const metricsContextSchema = z
  .strictObject({
    deviceId: hexString.length(32).optional(),
    entrypoint: entrypoint.optional(),
    entrypointExperiment: entrypoint.optional(),
    entrypointVariation: entrypoint.optional(),
    flowId: hexString.length(64).optional(),
    flowBeginTime: convertedNumber(z.number().int().positive()).optional(),
    utmCampaign: z
      .union([utm, z.literal('page+referral+-+not+part+of+a+campaign')])
      .optional(),
    utmContent: utm.optional(),
    utmMedium: utm.optional(),
    utmSource: utm.optional(),
    utmTerm: utm.optional(),
    productId: z.string().max(128).optional(),
    planId: z.string().max(128).optional(),
    clientId: hexString.length(16).optional(),
    service: z.string().max(128).optional(),
  })
  .superRefine((value, ctx) => {
    // Joi `.and('flowId', 'flowBeginTime')`: both or neither.
    if ((value.flowId === undefined) !== (value.flowBeginTime === undefined)) {
      ctx.addIssue({ code: 'custom', message: 'flowId needs flowBeginTime' });
    }
  });
export type MetricsContext = z.input<typeof metricsContextSchema>;
