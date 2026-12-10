/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import {
  convertedNumber,
  jwe,
  oauthClientId,
  scopeSet,
  service,
  uri,
} from './primitives';

/** POST /oauth/authorization */
export const oauthAuthorizationRequestSchema = z
  .object({
    response_type: z.literal('code').default('code'),
    client_id: oauthClientId,
    redirect_uri: uri(['http', 'https']).max(256).optional(),
    scope: scopeSet.optional(),
    state: z.string().min(1).max(512),
    access_type: z.enum(['offline', 'online']).default('online'),
    code_challenge_method: z.literal('S256').optional(),
    code_challenge: z
      .string()
      .length(43)
      .regex(/^[A-Za-z0-9_-]+$/)
      .optional(),
    keys_jwe: jwe.optional(),
    acr_values: z.string().min(1).max(256).nullable().optional(),
    max_age: convertedNumber(z.number().int().min(0)).nullable().optional(),
    assertion: z.never().optional(),
    resource: z.never().optional(),
    service: service.optional(),
    prompt: z.enum(['none', 'login', 'consent']).optional(),
  })
  // code_challenge and code_challenge_method come together or not at all.
  .superRefine((value, ctx) => {
    if (
      (value.code_challenge === undefined) !==
      (value.code_challenge_method === undefined)
    ) {
      ctx.addIssue({
        code: 'custom',
        message: 'code_challenge and code_challenge_method go together',
      });
    }
  });
export type OAuthAuthorizationRequest = z.input<
  typeof oauthAuthorizationRequestSchema
>;

/** POST /oauth/authorization */
export const oauthAuthorizationResponseSchema = z.strictObject({
  redirect: z.string().min(1).optional(),
  code: z.string().min(1).optional(),
  state: z.string().min(1).max(512).optional(),
  // The granted scope, sent even when the request names one. Firefox reads it.
  scope: z.string().min(1).optional(),
});
export type OAuthAuthorizationResponse = z.infer<
  typeof oauthAuthorizationResponseSchema
>;
