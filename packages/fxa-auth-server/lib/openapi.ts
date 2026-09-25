/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import { isZodValidator } from './routes/utils/zod';

// hapi-swagger can only read Joi (a Zod payload validator makes /swagger.json
// return 500), so routes validated with Zod are documented here instead.

type RouteLike = {
  path: string;
  method: string;
  options?: any;
  config?: any;
};

const toSchema = (schema: z.ZodType, io: 'input' | 'output') =>
  z.toJSONSchema(schema, {
    target: 'openapi-3.0',
    io,
    unrepresentable: 'any',
  }) as Record<string, any>;

function parameters(schema: z.ZodType | undefined, location: string) {
  if (!schema) return [];
  const json = toSchema(schema, 'input');
  const required: string[] = json.required ?? [];
  return Object.entries(json.properties ?? {}).map(([name, property]) => ({
    name,
    in: location,
    required: location === 'path' || required.includes(name),
    schema: property,
  }));
}

function zodParts(route: RouteLike) {
  const options = route.options ?? route.config ?? {};
  const pick = (value: unknown) =>
    isZodValidator(value) ? value.zodSchema : undefined;
  return {
    options,
    payload: pick(options.validate?.payload),
    query: pick(options.validate?.query),
    params: pick(options.validate?.params),
    response: pick(options.response?.schema),
  };
}

function mixesJoiAndZod(route: RouteLike) {
  if (!usesZod(route)) return false;
  const { options } = zodParts(route);
  const parts = [
    options.validate?.payload,
    options.validate?.query,
    options.validate?.params,
    options.response?.schema,
  ];
  return parts.some((part) => part && !isZodValidator(part));
}

export function usesZod(route: RouteLike) {
  const { payload, query, params, response } = zodParts(route);
  return !!(payload || query || params || response);
}

/**
 * Removes the hapi-swagger `api` tag from routes that validate with Zod, so
 * hapi-swagger skips them. Call before `server.route(routes)`.
 */
export function hideZodRoutesFromSwagger(routes: RouteLike[]) {
  const mixed = routes
    .filter(mixesJoiAndZod)
    .map((r) => `${r.method} ${r.path}`);
  if (mixed.length) {
    throw new Error(
      `Routes mix Joi and Zod validators, so part of each would go undocumented: ${mixed.join(', ')}`
    );
  }
  for (const route of routes) {
    if (!usesZod(route)) continue;
    const options = route.options ?? route.config;
    if (Array.isArray(options?.tags)) {
      options.tags = options.tags.filter((tag: string) => tag !== 'api');
    }
  }
}

/** Builds an OpenAPI 3.0 document for the routes that validate with Zod. */
export function buildOpenApi(routes: RouteLike[], basePath = '/v1') {
  const paths: Record<string, Record<string, any>> = {};
  for (const route of routes) {
    if (!usesZod(route)) continue;
    const { options, payload, query, params, response } = zodParts(route);
    // Same rule as hapi-swagger: only routes tagged `api` are documented.
    if (!options.tags?.includes('api')) continue;
    const path = route.path.startsWith(basePath)
      ? route.path.slice(basePath.length)
      : route.path;
    const operation: Record<string, any> = {
      summary: options.description ?? path,
      description: [].concat(options.notes ?? []).join('\n') || undefined,
      tags: (options.tags ?? []).filter((tag: string) => tag !== 'api'),
      parameters: [
        ...parameters(params, 'path'),
        ...parameters(query, 'query'),
      ],
      responses: {
        200: {
          description: 'Successful',
          ...(response && {
            content: {
              'application/json': { schema: toSchema(response, 'output') },
            },
          }),
        },
      },
    };
    if (payload) {
      operation.requestBody = {
        required: true,
        content: {
          'application/json': { schema: toSchema(payload, 'input') },
        },
      };
    }
    paths[path] = { ...paths[path], [route.method.toLowerCase()]: operation };
  }
  return {
    openapi: '3.0.3',
    info: { title: 'Firefox Accounts API (Zod routes)', version: '1' },
    servers: [{ url: basePath }],
    paths,
  };
}
