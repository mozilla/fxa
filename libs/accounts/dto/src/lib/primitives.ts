/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';

// Patterns match fxa-auth-server/lib/routes/validators.js.
export const hexString = z.string().regex(/^(?:[a-fA-F0-9]{2})+$/);
export const digits = z.string().regex(/^[0-9]+$/);
export const service = z
  .string()
  .max(16)
  .regex(/^[a-zA-Z0-9-]*$/);
export const e164PhoneNumber = z.string().regex(/^\+[1-9]\d{1,14}$/);
// At most four digits, so a full number can never pass.
export const maskedPhoneNumber = z
  .string()
  .regex(/^(?:\D*\d){0,4}\D*$/)
  .nullable()
  .optional();
export const BASE_36 = /^[a-zA-Z0-9]*$/;
export const displaySafeUnicode = z
  .string()
  .regex(
    /^(?:[^\u0000-\u001F\u007F\u0080-\u009F\u2028-\u2029\uD800-\uDFFF\uE000-\uF8FF\uFFF9-\uFFFC\uFFFE-\uFFFF])*$/
  );

/**
 * A number that also accepts a numeric string, as Joi does with `convert`.
 * `z.coerce.number()` is broader (it turns `''` and `null` into 0).
 */
export const convertedNumber = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) =>
      typeof value === 'string' && value.trim() !== '' && !isNaN(Number(value))
        ? Number(value)
        : value,
    schema
  );

/** Shared `{ success }` response. */
export const successResponseSchema = z.strictObject({
  success: z.boolean(),
});
export type SuccessResponse = z.infer<typeof successResponseSchema>;
