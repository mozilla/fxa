/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { Proc } from './base-auth';
import { EmailBounce } from './email-bounce';
import { MysqlErrors } from '../../mysql';

const NOW = 1700000000000;
const DIAGNOSTIC_CODE = 'smtp; 550 5.1.1 user unknown';

function bounce(overrides: Record<string, unknown>): any {
  return {
    email: 'test@example.com',
    templateName: 'verifyEmail',
    bounceType: 'Permanent',
    bounceSubType: 'General',
    diagnosticCode: DIAGNOSTIC_CODE,
    ...overrides,
  };
}

describe('EmailBounce.create', () => {
  let callProcedure: jest.SpyInstance;

  beforeEach(() => {
    jest.spyOn(Date, 'now').mockReturnValue(NOW);
    callProcedure = jest
      .spyOn(EmailBounce, 'callProcedure')
      .mockResolvedValue({ status: {}, rows: [] } as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('calls the CreateEmailBounce procedure with the mapped arguments', async () => {
    await EmailBounce.create(bounce({}));
    expect(callProcedure).toHaveBeenCalledTimes(1);
    expect(callProcedure).toHaveBeenCalledWith(
      Proc.CreateEmailBounce,
      'test@example.com',
      'verifyEmail',
      1,
      2,
      NOW,
      DIAGNOSTIC_CODE
    );
  });

  // Literal ids, because rows already in emailBounces store these numbers.
  it.each(
    Object.entries({
      Permanent: 1,
      Transient: 2,
      Complaint: 3,
      Undetermined: 4,
    })
  )('maps bounceType %s to id %i', async (bounceType, id) => {
    await EmailBounce.create(bounce({ bounceType }));
    expect(callProcedure.mock.calls[0][3]).toBe(id);
  });

  it.each(
    Object.entries({
      Undetermined: 1,
      General: 2,
      NoEmail: 3,
      Suppressed: 4,
      MailboxFull: 5,
      MessageTooLarge: 6,
      ContentRejected: 7,
      AttachmentRejected: 8,
      abuse: 9,
      'auth-failure': 10,
      fraud: 11,
      'not-spam': 12,
      other: 13,
      virus: 14,
      OnAccountSuppressionList: 15,
    })
  )('maps bounceSubType %s to id %i', async (bounceSubType, id) => {
    await EmailBounce.create(bounce({ bounceSubType }));
    expect(callProcedure.mock.calls[0][4]).toBe(id);
  });

  it.each([
    ['an unknown', 'SomethingNew'],
    ['a missing', undefined],
  ])('maps %s bounceType to __fxa__unmapped (0)', async (_, value) => {
    await EmailBounce.create(bounce({ bounceType: value }));
    expect(callProcedure.mock.calls[0][3]).toBe(0);
  });

  it.each([
    ['an unknown', 'SomethingNew'],
    ['a missing', undefined],
  ])('maps %s bounceSubType to __fxa__unmapped (0)', async (_, value) => {
    await EmailBounce.create(bounce({ bounceSubType: value }));
    expect(callProcedure.mock.calls[0][4]).toBe(0);
  });

  it.each([
    ['missing', undefined],
    ['null', null],
    ['empty', ''],
  ])('passes an empty diagnosticCode when it is %s', async (_, value) => {
    await EmailBounce.create(bounce({ diagnosticCode: value }));
    expect(callProcedure.mock.calls[0][6]).toBe('');
  });

  it('truncates a diagnosticCode longer than 255 characters', async () => {
    await EmailBounce.create(bounce({ diagnosticCode: 'x'.repeat(300) }));
    expect(callProcedure.mock.calls[0][6]).toBe('x'.repeat(255));
  });

  it('passes "unknown" when templateName is missing', async () => {
    await EmailBounce.create(bounce({ templateName: undefined }));
    expect(callProcedure.mock.calls[0][2]).toBe('unknown');
  });

  it('resolves on a duplicate delivery (ER_DUP_ENTRY)', async () => {
    callProcedure.mockRejectedValue({ errno: MysqlErrors.ER_DUP_ENTRY });
    await expect(EmailBounce.create(bounce({}))).resolves.toBeUndefined();
  });

  it('rethrows other database errors converted with a 500 status', async () => {
    callProcedure.mockRejectedValue({ errno: MysqlErrors.ER_LOCK_DEADLOCK });
    await expect(EmailBounce.create(bounce({}))).rejects.toMatchObject({
      errno: MysqlErrors.ER_LOCK_DEADLOCK,
      statusCode: 500,
    });
  });
});
