/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import 'reflect-metadata';

import fs from 'fs';
import path from 'path';
import { Knex } from 'knex';

import { BOUNCE_SUB_TYPES, BOUNCE_TYPES, EmailBounce } from './email-bounce';
import { defaultOpts, testDatabaseSetup } from '../../testing/helpers';
import { randomGuid } from '../../testing/models/auth/helpers';

const DIAGNOSTIC_CODE = 'smtp; 550 5.1.1 user unknown';

function bounce(overrides: Record<string, unknown>): any {
  return {
    email: 'test@example.com',
    templateName: 'verify',
    bounceType: 'Permanent',
    bounceSubType: 'General',
    diagnosticCode: DIAGNOSTIC_CODE,
    ...overrides,
  };
}

describe('EmailBounce', () => {
  let knex: Knex;

  beforeAll(async () => {
    knex = await testDatabaseSetup({
      ...defaultOpts,
      auth: true,
      oauth: false,
      profile: false,
    });
    await knex.raw(
      fs.readFileSync(
        path.join(__dirname, '../../testing/models/auth/sp_emailBounces.sql'),
        'utf8'
      )
    );
  }, 20000);

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await knex?.destroy();
  });

  async function roundTrip(overrides: Record<string, unknown>) {
    const email = `${randomGuid()}@example.com`;
    await EmailBounce.create(bounce({ email, ...overrides }));
    const rows = await EmailBounce.findByEmail(email);
    expect(rows).toHaveLength(1);
    return rows[0];
  }

  it('stores and reads back a Permanent General bounce', async () => {
    const row = await roundTrip({});
    expect((row as EmailBounce & { emailType: string }).emailType).toBe(
      'verify'
    );
    expect(row.bounceType).toBe(BOUNCE_TYPES.Permanent);
    expect(row.bounceSubType).toBe(BOUNCE_SUB_TYPES.General);
    expect(row.diagnosticCode).toBe(DIAGNOSTIC_CODE);
  });

  it.each(Object.keys(BOUNCE_TYPES))(
    'stores bounceType %s',
    async (bounceType) => {
      const row = await roundTrip({ bounceType });
      expect(row.bounceType).toBe(
        BOUNCE_TYPES[bounceType as keyof typeof BOUNCE_TYPES]
      );
    }
  );

  it.each(Object.keys(BOUNCE_SUB_TYPES))(
    'stores bounceSubType %s',
    async (bounceSubType) => {
      const row = await roundTrip({ bounceSubType });
      expect(row.bounceSubType).toBe(
        BOUNCE_SUB_TYPES[bounceSubType as keyof typeof BOUNCE_SUB_TYPES]
      );
    }
  );

  it('stores an empty diagnosticCode when it is missing', async () => {
    const row = await roundTrip({ diagnosticCode: undefined });
    expect(row.diagnosticCode).toBe('');
  });

  it('stores a 300 character diagnosticCode truncated to 255', async () => {
    const row = await roundTrip({ diagnosticCode: 'x'.repeat(300) });
    expect(row.diagnosticCode).toBe('x'.repeat(255));
  });

  // fetchEmailBounces_4 inner joins emailTypes, so it hides a NULL emailTypeId.
  it('stores a NULL emailTypeId that findByEmail hides when templateName is missing', async () => {
    const email = `${randomGuid()}@example.com`;
    await EmailBounce.create(bounce({ email, templateName: undefined }));
    const stored = await EmailBounce.query().where({ email });
    expect(stored).toHaveLength(1);
    expect(stored[0].emailTypeId).toBeNull();
    expect(await EmailBounce.findByEmail(email)).toEqual([]);
  });

  it('resolves when SQS delivers the same bounce twice', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(1700000000000);
    const email = `${randomGuid()}@example.com`;
    await EmailBounce.create(bounce({ email }));
    await EmailBounce.create(bounce({ email }));
    expect(await EmailBounce.findByEmail(email)).toHaveLength(1);
  });
});
