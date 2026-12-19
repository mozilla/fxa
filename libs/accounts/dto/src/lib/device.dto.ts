/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { convertedNumber, HEX_STRING } from './primitives';

// The lookahead rejects names that reach Object.prototype when used as a key.
const DEVICE_COMMAND_NAME =
  /^(?!(?:__proto__|constructor|prototype)$)[a-zA-Z0-9._/\-:]{1,100}$/;
// DISPLAY_SAFE_UNICODE in primitives, plus non-BMP characters.
export const DISPLAY_SAFE_UNICODE_WITH_NON_BMP =
  /^(?:[^\u0000-\u001F\u007F\u0080-\u009F\u2028-\u2029\uE000-\uF8FF\uFFF9-\uFFFC\uFFFE-\uFFFF])*$/;
// RFC 3986 characters, so a URL that Joi uri() rejects fails here too.
const URI_CHAR = "[\\w\\-.~:/?@!$&'()*+,;=%]";
const HTTPS_URI = new RegExp(`^https://${URI_CHAR}+(?:#${URI_CHAR}*)?$`);

/** Port of the auth server's isValidUrl: the URL must survive a parse unchanged. */
function isCanonicalUrl(value: string) {
  // Firefox desktop registers push URLs with :443, which new URL() drops.
  const url = value.replace(/^(https:\/\/[a-zA-Z0-9._-]+):443(?=$|\/)/, '$1');
  try {
    const parsed = new URL(url);
    return parsed.href === url || parsed.origin === url;
  } catch {
    return false;
  }
}

export const deviceId = z.string().length(32).regex(HEX_STRING);
const deviceName = z
  .string()
  .min(1)
  .max(255)
  .regex(DISPLAY_SAFE_UNICODE_WITH_NON_BMP);
// Devices once registered with any unicode name, so responses skip the regex.
const deviceNameResponse = z.string().max(255);
const deviceType = z.string().min(1).max(16);
/** The auth server adds its `push.allowedServerRegex` check. */
export const pushCallback = z.union([
  z.literal(''),
  z.string().max(255).regex(HTTPS_URI).refine(isCanonicalUrl),
]);
const pushPublicKey = z
  .string()
  .max(88)
  .regex(/^[A-Za-z0-9_-]*$/);
const pushAuthKey = z
  .string()
  .max(24)
  .regex(/^[A-Za-z0-9_-]*$/);
const commandBundle = z.string().min(1).max(2048);
// Joi with stripUnknown drops a key with a bad command name, not the request.
const availableCommandsRequest = z
  .record(z.string(), z.unknown())
  .transform((commands) =>
    Object.fromEntries(
      Object.entries(commands).filter(([name]) =>
        DEVICE_COMMAND_NAME.test(name)
      )
    )
  )
  .pipe(z.record(z.string(), commandBundle));
const availableCommandsResponse = z.record(
  z.string().regex(DEVICE_COMMAND_NAME),
  commandBundle
);
// Empty strings are not valid location values.
const locationField = z.string().min(1).nullable().optional();
export const deviceLocation = z.strictObject({
  city: locationField,
  country: locationField,
  state: locationField,
  stateCode: locationField,
});
// A free-form object, such as a command or push payload.
const jsonObject = z.record(z.string(), z.unknown());
const timestamp = z.number().min(0);

// Joi .and(): every key is present, or none is.
const allOrNone =
  (keys: string[]) =>
  (value: Record<string, unknown>): boolean => {
    const present = keys.filter((key) => value[key] !== undefined).length;
    return present === 0 || present === keys.length;
  };
const PUSH_KEYS = ['pushCallback', 'pushPublicKey', 'pushAuthKey'];

/** POST /account/device */
export const deviceRequestSchema = z
  .object({
    id: deviceId.optional(),
    name: deviceName.optional(),
    type: deviceType.optional(),
    pushCallback: pushCallback.optional(),
    pushPublicKey: pushPublicKey.optional(),
    pushAuthKey: pushAuthKey.optional(),
    availableCommands: availableCommandsRequest.optional(),
    // Some versions of Firefox desktop send an empty array; the server ignores it.
    capabilities: z.array(z.unknown()).length(0).optional(),
  })
  .refine(allOrNone(PUSH_KEYS));
export type DeviceRequest = z.input<typeof deviceRequestSchema>;

/** POST /account/device */
export const deviceResponseSchema = z
  .strictObject({
    id: deviceId,
    createdAt: z.number().positive().optional(),
    name: deviceNameResponse.optional(),
    type: deviceType.optional(),
    pushCallback: pushCallback.optional(),
    pushPublicKey: pushPublicKey.optional(),
    pushAuthKey: pushAuthKey.optional(),
    pushEndpointExpired: z.boolean().optional(),
    availableCommands: availableCommandsResponse.optional(),
  })
  .refine(allOrNone(PUSH_KEYS));
export type DeviceResponse = z.infer<typeof deviceResponseSchema>;

/** GET /account/device/commands */
export const deviceCommandsQuerySchema = z.object({
  index: convertedNumber(z.number()).optional(),
  limit: convertedNumber(z.number().min(0).max(100)).default(100),
});
export type DeviceCommandsQuery = z.input<typeof deviceCommandsQuerySchema>;

/** GET /account/device/commands */
export const deviceCommandsResponseSchema = z
  .strictObject({
    index: z.number(),
    last: z.boolean().optional(),
    messages: z
      .array(
        z.strictObject({
          index: z.number(),
          data: z.strictObject({
            command: z.string().min(1).max(255),
            payload: jsonObject,
            sender: deviceId.optional(),
          }),
        })
      )
      .optional(),
  })
  .refine(allOrNone(['last', 'messages']));
export type DeviceCommandsResponse = z.infer<
  typeof deviceCommandsResponseSchema
>;

/** POST /account/devices/invoke_command */
export const deviceInvokeCommandRequestSchema = z.object({
  target: deviceId,
  command: z.string().min(1),
  payload: jsonObject,
  ttl: convertedNumber(z.number().int().min(0).max(10000000)).optional(),
});
export type DeviceInvokeCommandRequest = z.input<
  typeof deviceInvokeCommandRequestSchema
>;

/** POST /account/devices/invoke_command */
export const deviceInvokeCommandResponseSchema = z.strictObject({
  enqueued: z.boolean().optional(),
  notified: z.boolean().optional(),
  notifyError: z.string().min(1).optional(),
});
export type DeviceInvokeCommandResponse = z.infer<
  typeof deviceInvokeCommandResponseSchema
>;

const notifyFields = {
  _endpointAction: z.literal('accountVerify').optional(),
  payload: jsonObject,
  TTL: convertedNumber(z.number().int().min(0)).optional(),
};

/** POST /account/devices/notify */
export const devicesNotifyRequestSchema = z.union([
  z.object({
    to: z.literal('all'),
    excluded: z.array(deviceId).optional(),
    ...notifyFields,
  }),
  z.object({ to: z.array(deviceId), ...notifyFields }),
]);
export type DevicesNotifyRequest = z.input<typeof devicesNotifyRequestSchema>;

/** POST /account/devices/notify and /account/device/destroy */
export const deviceEmptyResponseSchema = z.strictObject({});
export type DeviceEmptyResponse = z.infer<typeof deviceEmptyResponseSchema>;

/** GET /account/devices */
export const devicesQuerySchema = z.object({
  filterIdleDevicesTimestamp: convertedNumber(z.number())
    .optional()
    .describe(
      'Filter device list to only show devices active since UTC timestamp.'
    ),
});
export type DevicesQuery = z.input<typeof devicesQuerySchema>;

/** One item of the GET /account/devices response. */
export const deviceListItemSchema = z
  .strictObject({
    id: deviceId,
    isCurrentDevice: z.boolean(),
    lastAccessTime: timestamp.nullable(),
    lastAccessTimeFormatted: z.string().optional(),
    approximateLastAccessTime: timestamp.optional(),
    approximateLastAccessTimeFormatted: z.string().optional(),
    location: deviceLocation.optional(),
    name: deviceNameResponse,
    type: deviceType,
    pushCallback: pushCallback.nullable().optional(),
    pushPublicKey: pushPublicKey.nullable().optional(),
    pushAuthKey: pushAuthKey.nullable().optional(),
    pushEndpointExpired: z.boolean().optional(),
    availableCommands: availableCommandsResponse.optional(),
  })
  .refine(allOrNone(['pushPublicKey', 'pushAuthKey']));
export type DeviceListItem = z.infer<typeof deviceListItemSchema>;

/** POST /account/device/destroy */
export const deviceDestroyRequestSchema = z.object({ id: deviceId });
export type DeviceDestroyRequest = z.input<typeof deviceDestroyRequestSchema>;
