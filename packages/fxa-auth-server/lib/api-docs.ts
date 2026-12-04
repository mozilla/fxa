/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// One Swagger 2.0 document for every route, Joi and Zod alike, in the shape
// that hapi-swagger wrote.
import Joi from 'joi';
import joiToJson from 'joi-to-json';
import { z } from 'zod';

type Schema = Record<string, any>;

const SUCCESS = 'Successful';
const JSON_TYPES = [
  'string',
  'number',
  'integer',
  'boolean',
  'array',
  'object',
];

// Values, not schemas: copy them as they are.
const LITERALS = ['default', 'example', 'examples', 'enum', 'const'];

const isForbidden = (s: any) =>
  !!s && typeof s === 'object' && s.not && !Object.keys(s.not).length;

function toJsonSchema(
  value: unknown,
  io: 'input' | 'output'
): Schema | undefined {
  if (!value || typeof value === 'boolean') return undefined;
  const zodSchema = (value as any).zodSchema;
  if (zodSchema instanceof z.ZodType) {
    return z.toJSONSchema(zodSchema, {
      target: 'draft-4',
      io,
      unrepresentable: 'any',
    }) as Schema;
  }
  if (Joi.isSchema(value)) {
    return stripJoiFlags(joiToJson(value, 'json-draft-04'));
  }
  // Hapi also accepts a plain object of Joi schemas.
  if (typeof value === 'object') {
    return stripJoiFlags(
      joiToJson(Joi.object(value as Schema), 'json-draft-04')
    );
  }
  return undefined;
}

// joi-to-json writes a regex with flags as `^a$/i`; JSON Schema has no flags.
function stripJoiFlags(schema: any): any {
  if (Array.isArray(schema)) return schema.map(stripJoiFlags);
  if (!schema || typeof schema !== 'object') return schema;
  return Object.fromEntries(
    Object.entries(schema).map(([key, value]) => {
      if (key === 'properties' || key === 'patternProperties') {
        const entries = Object.entries(value as Schema);
        return [
          key,
          Object.fromEntries(entries.map(([k, v]) => [k, stripJoiFlags(v)])),
        ];
      }
      if (LITERALS.includes(key)) return [key, value];
      if (key === 'pattern' && typeof value === 'string') {
        return [key, value.replace(/\/[gimsuy]+$/, '')];
      }
      return [key, stripJoiFlags(value)];
    })
  );
}

// Swagger 2.0 has no null type, anyOf or oneOf. Like hapi-swagger, keep the
// first alternative and list the rest under x-alternatives.
export function toSwagger(schema: any): any {
  if (Array.isArray(schema)) return schema.map(toSwagger);
  if (!schema || typeof schema !== 'object') return schema;
  const out: Schema = {};
  for (const [key, value] of Object.entries(schema)) {
    if (['$schema', 'nullable', 'id', 'allOf'].includes(key)) continue;
    if (key === 'additionalProperties' && typeof value === 'boolean') continue;
    if (LITERALS.includes(key)) {
      out[key] = value;
      continue;
    }
    // Joi `.pattern()`: Swagger 2.0 has no patternProperties.
    if (key === 'patternProperties') {
      out.additionalProperties = toSwagger(Object.values(value as Schema)[0]);
      continue;
    }
    out[key] =
      key === 'properties'
        ? Object.fromEntries(
            Object.entries(value as Schema)
              // A forbidden key (`not: {}`) is not part of the contract.
              .filter(([k, v]) => !isForbidden(v) && !/^\/.*\/$/.test(k))
              .map(([k, v]) => [k, toSwagger(v)])
          )
        : toSwagger(value);
  }
  if (out.properties && schema.properties) {
    const forbidden = Object.keys(schema.properties).filter((k) =>
      isForbidden(schema.properties[k])
    );
    if (out.required) {
      out.required = out.required.filter((k: string) => !forbidden.includes(k));
    }
    if (!Object.keys(out.properties).length) delete out.properties;
  }
  if (Array.isArray(out.type)) {
    const types = out.type.filter((t: string) => t !== 'null');
    // Joi `.any()` lists every type; hapi-swagger shows it as a string.
    out.type = types.length === 1 ? types[0] : 'string';
  }
  // Custom Joi types (for example `scope`) have no JSON Schema type.
  if (typeof out.type === 'string' && !JSON_TYPES.includes(out.type)) {
    out.type = 'string';
  }
  if ('const' in out) {
    out.enum = [out.const];
    delete out.const;
  }
  for (const key of ['anyOf', 'oneOf']) {
    // Skip the options that Joi `.when()`, `.and()` and `.or()` add: they
    // carry only a constraint or "any type", not a shape.
    const options = (schema[key] ?? [])
      .filter(
        (o: Schema) =>
          !isForbidden(o) &&
          !Array.isArray(o.type) &&
          (o.type || o.properties || o.enum) &&
          !(o.type === 'null' || o.enum?.every((e: any) => e === null))
      )
      .map(toSwagger);
    if (!out[key]) continue;
    delete out[key];
    if (!options.length) continue;
    const [first, ...rest] = options;
    Object.assign(out, { ...first, ...out });
    if (rest.length) out['x-alternatives'] = rest;
  }
  if (out.enum) out.enum = out.enum.filter((e: unknown) => e !== null);
  if (out.required && !out.required.length) delete out.required;
  return out;
}

// hapi-swagger names a nested object after its key and a top-level one ModelN.
class Definitions {
  all: Record<string, Schema> = {};
  private byContent = new Map<string, string>();
  private counter = 0;

  ref(schema: Schema, key?: string): Schema {
    if (schema.type === 'object' && schema.properties) {
      const properties = Object.fromEntries(
        Object.entries(schema.properties).map(([k, v]) => [
          k,
          this.ref(v as Schema, k),
        ])
      );
      return this.store({ ...schema, properties }, key);
    }
    if (schema.type === 'array' && schema.items) {
      const items = this.ref(schema.items, key);
      return key ? { ...schema, items } : this.store({ ...schema, items });
    }
    return schema;
  }

  private store(schema: Schema, key?: string): Schema {
    const content = JSON.stringify(schema);
    let name = this.byContent.get(content);
    if (!name) {
      name = key && !this.all[key] ? key : this.nextModelName();
      this.all[name] = schema;
      this.byContent.set(content, name);
    }
    return { $ref: `#/definitions/${name}` };
  }

  // A property key can already hold a name such as `Model1`.
  private nextModelName(): string {
    let name: string;
    do {
      name = `Model${++this.counter}`;
    } while (this.all[name]);
    return name;
  }
}

function operationId(method: string, docPath: string) {
  const parts = docPath
    .split('/')
    .map((p) => p.replace(/[^A-Za-z0-9_]/g, ''))
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase());
  return method + parts.join('');
}

function parameters(value: unknown, location: string): Schema[] {
  const schema = toSwagger(toJsonSchema(value, 'input'));
  if (!schema?.properties) return [];
  const required: string[] = schema.required ?? [];
  return Object.entries(schema.properties).map(([name, property]) => ({
    ...(property as Schema),
    name,
    in: location,
    required: location === 'path' || required.includes(name),
  }));
}

export function buildSwagger(
  table: { path: string; method: string; settings: any }[],
  options: Schema,
  host: string
) {
  const basePath: string = options.basePath ?? '/v1';
  const definitions = new Definitions();
  const paths: Record<string, Record<string, Schema>> = {};
  const failures: string[] = [];

  for (const route of table) {
    const settings = route.settings;
    const tags: string[] = settings.tags ?? [];
    if (!tags.includes('api') || route.method === '*') continue;

    const docPath = (
      route.path.startsWith(basePath)
        ? route.path.slice(basePath.length)
        : route.path
    ).replace(/\{(\w+)\?\}/g, '{$1}');

    try {
      const validate = settings.validate ?? {};
      const params = [
        ...parameters(validate.headers, 'header'),
        ...parameters(validate.params, 'path'),
        ...parameters(validate.query, 'query'),
      ];
      const body = toSwagger(toJsonSchema(validate.payload, 'input'));
      if (body) {
        params.push({
          in: 'body',
          name: 'body',
          schema: definitions.ref(body),
        });
      }

      const ok = toSwagger(toJsonSchema(settings.response?.schema, 'output'));
      const plugin = settings.plugins?.['hapi-swagger'] ?? {};
      const documented = plugin.responses ?? {};
      const okSchema = ok ? definitions.ref(ok) : { type: 'string' };
      const okCode = ok || documented['200'] ? '200' : 'default';
      const responses: Schema = {
        [okCode]: { schema: okSchema, description: SUCCESS },
      };
      for (const [code, response] of Object.entries<Schema>(documented)) {
        responses[code] = { ...responses[code], ...response };
      }

      const notes = [].concat(settings.notes ?? []).join('<br/><br/>');
      paths[docPath] = {
        ...paths[docPath],
        [route.method]: {
          summary: settings.description ?? docPath,
          operationId: operationId(route.method, docPath),
          ...(notes ? { description: notes } : {}),
          ...(params.length ? { parameters: params } : {}),
          tags: tags.filter((tag) => tag !== 'api'),
          responses,
          ...Object.fromEntries(
            Object.entries(plugin).filter(
              ([key]) => key === 'deprecated' || key.startsWith('x-')
            )
          ),
        },
      };
    } catch (err) {
      failures.push(`${route.method.toUpperCase()} ${route.path}: ${err}`);
    }
  }

  return {
    document: {
      swagger: '2.0',
      host,
      basePath,
      schemes: options.schemes,
      info: { version: '0.0.1', ...options.info },
      tags: options.tags,
      'x-tagGroups': options['x-tagGroups'],
      paths,
      definitions: definitions.all,
    },
    failures,
  };
}
