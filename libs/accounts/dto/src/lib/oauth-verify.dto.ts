/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { oauthAccessToken } from './primitives';

/** POST /v1/verify on the OAuth host */
export const oauthVerifyRequestSchemaFor = ({ token }: { token: number }) =>
  z.object({ token: oauthAccessToken(token) });

/** POST /v1/verify on the OAuth host */
export const oauthVerifyResponseSchema = z.strictObject({
  user: z.string().min(1),
  client_id: z.string().min(1),
  scope: z.array(z.unknown()).optional(),
  generation: z.number().min(0).optional(),
  profile_changed_at: z.number().min(0).optional(),
});
