/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { z } from 'zod';
import {
  avatarResponseSchema,
  avatarUploadResponseSchema,
  displayNameRequestSchema,
  profileResponseSchema,
} from '../../../../libs/accounts/dto/src/lib/profile.dto';
import profileRoute from './profile';
import avatarGetRoute from './avatar/get';
import avatarUploadRoute from './avatar/upload';
import displayNamePostRoute from './display_name/post';

// fxa-settings types these routes from @fxa/accounts/dto, but profile-server
// still validates with Joi, so a rename on either side must fail here.
function joiKeys(schema: any) {
  const keys = schema.describe().keys;
  return Object.fromEntries(
    Object.entries(keys).map(([k, v]: [string, any]) => [
      k,
      v.flags?.presence === 'required',
    ])
  );
}

function zodKeys(schema: z.ZodObject) {
  return Object.fromEntries(
    Object.entries(schema.shape).map(([k, v]) => [
      k,
      !(v as z.ZodType).safeParse(undefined).success,
    ])
  );
}

describe('profile-server Joi schemas match @fxa/accounts/dto', () => {
  it.each([
    ['GET /v1/profile', profileRoute.response.schema, profileResponseSchema],
    ['GET /v1/avatar', avatarGetRoute.response.schema, avatarResponseSchema],
    [
      'POST /v1/avatar/upload',
      avatarUploadRoute.response.schema,
      avatarUploadResponseSchema,
    ],
    [
      'POST /v1/display_name',
      displayNamePostRoute.validate.payload,
      displayNameRequestSchema,
    ],
  ])('%s has the same keys and required keys', (_route, joi, zod) => {
    expect(zodKeys(zod as z.ZodObject)).toEqual(joiKeys(joi));
  });
});
