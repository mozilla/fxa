/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

// Port of the OAuth `validators.clientId` with the default oauthServer.unique.id
// of 8 bytes. Unlike the auth server's hexString, it accepts lowercase only.
const oauthClientId = z
  .string()
  .regex(/^(?:[0-9a-f]{2})+$/)
  .length(16);

/** GET /oauth/client/{client_id} */
export const oauthClientParamsSchema = z.object({ client_id: oauthClientId });
export type OAuthClientParams = z.infer<typeof oauthClientParamsSchema>;

/** GET /oauth/client/{client_id} */
export const oauthClientResponseSchema = z.strictObject({
  id: oauthClientId.optional(),
  name: z.string().min(1),
  trusted: z.boolean(),
  image_uri: z.string().nullish(),
  redirect_uri: z.string(),
});
export type OAuthClientResponse = z.infer<typeof oauthClientResponseSchema>;
