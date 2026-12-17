/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { z } from 'zod';

type Detail = {
  message: string;
  path: (string | number)[];
  type: string;
  context: { key?: string | number; label: string };
};

// Joi-shaped so Hapi and AppError.translate produce the same errno 107/108
// responses as the Joi routes. Messages omit input values (they may be PII).
class ZodValidationError extends Error {
  isJoi = true;
  constructor(public details: Detail[]) {
    super(details.map((d) => d.message).join('. '));
  }
}

// On the prototype, because lib/server.js checks `__proto__.name` to log
// response validation failures.
ZodValidationError.prototype.name = 'ValidationError';

function valueAt(input: unknown, path: PropertyKey[]): unknown {
  let current: any = input;
  for (const key of path) {
    if (current === null || typeof current !== 'object') return undefined;
    current = current[key as any];
  }
  return current;
}

// Joi's label format: users[0].secret
function labelOf(path: (string | number)[]): string {
  return path
    .map((segment, i) => {
      if (typeof segment === 'number') return `[${segment}]`;
      return i === 0 ? segment : `.${segment}`;
    })
    .join('');
}

function toDetails(error: z.ZodError, input: unknown): Detail[] {
  return error.issues.flatMap((issue): Detail | Detail[] => {
    const path = issue.path.filter(
      (p): p is string | number => typeof p !== 'symbol'
    );
    // Zod puts undeclared keys in `keys`; Joi gives one detail per key.
    if (issue.code === 'unrecognized_keys') {
      return issue.keys.map((key) => {
        const label = labelOf([...path, key]);
        return {
          message: `"${label}" is not allowed`,
          path: [...path, key],
          type: 'object.unknown',
          context: { key, label },
        };
      });
    }
    const label = labelOf(path) || 'value';
    // Zod reports an omitted enum or literal as invalid_value.
    const missing =
      (issue.code === 'invalid_type' || issue.code === 'invalid_value') &&
      valueAt(input, path) === undefined;
    return {
      message: missing ? `"${label}" is required` : `"${label}" is invalid`,
      path,
      type: missing ? 'any.required' : `zod.${issue.code}`,
      context: { key: path[path.length - 1], label },
    };
  });
}

/**
 * Wraps a Zod schema so Hapi can use it in `validate.*` and `response.schema`.
 */
export function zodValidator<T extends z.ZodType>(schema: T) {
  // Like Joi, report only the first issue unless Hapi sets abortEarly: false.
  const unwrap = (
    result: z.ZodSafeParseResult<z.output<T>>,
    value: unknown,
    options?: { abortEarly?: boolean }
  ): z.output<T> => {
    if (!result.success) {
      const details = toDetails(result.error, value);
      throw new ZodValidationError(
        options?.abortEarly === false ? details : details.slice(0, 1)
      );
    }
    return result.data;
  };
  // Hapi takes the return value as the validated value and a throw as failure.
  // lib/api-docs.ts reads `zodSchema` to document the route.
  return {
    validate: (value: unknown, options?: { abortEarly?: boolean }) =>
      unwrap(schema.safeParse(value), value, options),
    validateAsync: async (value: unknown, options?: { abortEarly?: boolean }) =>
      unwrap(await schema.safeParseAsync(value), value, options),
    zodSchema: schema,
  };
}

function isZodValidator(
  value: unknown
): value is ReturnType<typeof zodValidator> {
  return !!value && typeof value === 'object' && 'zodSchema' in value;
}

const VALIDATE_KEYS = ['payload', 'query', 'params', 'headers', 'state'];

/**
 * Throws when a route mixes Joi and Zod, so each route has one contract.
 */
export function assertNoMixedValidators(routes: any[]) {
  for (const route of routes) {
    const options = route.options ?? route.config ?? {};
    const validators: unknown[] = [
      ...VALIDATE_KEYS.map((key) => options.validate?.[key]),
      options.response?.schema,
      ...Object.values(options.response?.status ?? {}),
    ].filter((v) => !!v && typeof v === 'object');
    const zodCount = validators.filter(isZodValidator).length;
    if (zodCount > 0 && zodCount < validators.length) {
      throw new Error(
        `${route.method} ${route.path} mixes Joi and Zod validators`
      );
    }
  }
}

/**
 * For OAuth routes where client credentials go in the Authorization header
 * or the body, never both: picks the payload schema from the request headers.
 */
export function zodClientAuthPayloadValidator(
  withoutBasicAuth: z.ZodType,
  withBasicAuth: z.ZodType
) {
  const without = zodValidator(withoutBasicAuth);
  const withAuth = zodValidator(withBasicAuth);
  type Options = {
    abortEarly?: boolean;
    context?: { headers?: { authorization?: string } };
  };
  const pick = (options?: Options) =>
    options?.context?.headers?.authorization ? withAuth : without;
  return {
    ...without,
    validate: (value: unknown, options?: Options) =>
      pick(options).validate(value, options),
    validateAsync: (value: unknown, options?: Options) =>
      pick(options).validateAsync(value, options),
  };
}
