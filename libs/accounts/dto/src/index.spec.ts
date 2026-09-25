/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import * as dto from './index';

// Joi response schemas reject undeclared keys, which stops a handler from
// leaking a field. Hapi does not strip keys from responses, so a Zod response
// schema must be strict to keep that guard.
const responseSchemas = Object.entries(dto).filter(([name]) =>
  name.endsWith('ResponseSchema')
);

describe('response schemas', () => {
  it('exports at least one response schema', () => {
    expect(responseSchemas.length).toBeGreaterThan(0);
  });

  it.each(responseSchemas)('%s rejects undeclared keys', (_name, schema) => {
    const def = (schema as any).def;
    const objectDef = def.type === 'array' ? def.element.def : def;
    expect(objectDef.type).toBe('object');
    expect(objectDef.catchall?.def.type).toBe('never');
  });
});
