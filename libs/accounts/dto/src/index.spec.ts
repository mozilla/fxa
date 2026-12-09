/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { z } from 'zod';
import * as dto from './index';

// Hapi does not strip keys from responses, so only a strict object stops a
// handler from leaking an undeclared field, as Joi response schemas do.
function looseObjectPaths(schema: z.ZodType, at: string): string[] {
  const def = schema.def as any;
  const found: string[] = [];
  if (def.type === 'object' && def.catchall?.def.type !== 'never') {
    found.push(at);
  }
  const visit = (value: unknown, path: string) => {
    if (value instanceof z.ZodType) {
      found.push(...looseObjectPaths(value, path));
    } else if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        visit(child, `${path}.${key}`);
      }
    }
  };
  for (const [key, child] of Object.entries(def)) {
    if (key !== 'catchall') visit(child, `${at}.${key}`);
  }
  return found;
}

// Loose on purpose: the claims come from the ID token.
const LOOSE_RESPONSE_SCHEMA = 'idTokenVerifyResponseSchema';

// A factory takes a config value, such as recoveryCodesResponseSchema(count).
const responseSchemas = Object.entries(dto)
  .filter(
    ([name]) =>
      name.endsWith('ResponseSchema') && name !== LOOSE_RESPONSE_SCHEMA
  )
  .map(([name, value]) => [
    name,
    typeof value === 'function'
      ? (value as (n: number) => z.ZodType)(8)
      : value,
  ]) as [string, z.ZodType][];

describe('response schemas', () => {
  it('exports at least one response schema', () => {
    expect(responseSchemas.length).toBeGreaterThan(0);
  });

  it.each(responseSchemas)(
    '%s has only strict objects at every depth',
    (name, schema) => {
      expect(looseObjectPaths(schema, name)).toEqual([]);
    }
  );

  it('finds a loose object nested in a strict one', () => {
    const schema = z.strictObject({
      list: z.array(z.object({ id: z.string() })).optional(),
    });
    expect(looseObjectPaths(schema, 'schema')).toEqual([
      'schema.shape.list.innerType.element',
    ]);
  });
});

describe('totpExistsResponseSchema', () => {
  const valid = { exists: true, verified: false };
  const issuePaths = (response: unknown) =>
    dto.totpExistsResponseSchema
      .safeParse(response)
      .error?.issues.map((issue) => issue.path);

  it('accepts a valid response', () => {
    expect(dto.totpExistsResponseSchema.parse(valid)).toEqual(valid);
  });

  it.each(['exists', 'verified'])('rejects a missing %s', (field) => {
    const response: Record<string, boolean> = { ...valid };
    delete response[field];
    expect(issuePaths(response)).toEqual([[field]]);
  });

  it.each(['exists', 'verified'])('rejects a string %s', (field) => {
    const response = { ...valid, [field]: 'true' };
    expect(issuePaths(response)).toEqual([[field]]);
  });

  it('rejects an extra property', () => {
    const response = { ...valid, secret: 'leak' };
    expect(dto.totpExistsResponseSchema.safeParse(response).success).toBe(
      false
    );
  });
});
