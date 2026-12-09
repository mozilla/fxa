/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  recoveryPhoneConfirmRequestSchema,
  recoveryPhoneConfirmResponseSchema,
  recoveryPhoneCreateRequestSchema,
  recoveryPhoneCreateResponseSchema,
  recoveryPhoneDeleteResponseSchema,
  recoveryPhoneGetResponseSchema,
  recoveryPhoneResetPasswordConfirmRequestSchema,
  recoveryPhoneStatusResponseSchema,
} from './recovery-phone.dto';

describe('recoveryPhoneGetResponseSchema', () => {
  // The rejection cases are the point: this is what enforces the masking.
  it.each([
    { value: '1234', label: 'the last 4 digits' },
    {
      value: '(\u2022\u2022\u2022) \u2022\u2022\u2022-1234',
      label: 'a masked national format',
    },
    {
      value: '+\u2022\u2022\u2022\u2022\u2022\u2022\u20221234',
      label: 'a masked E.164 number',
    },
    { value: null, label: 'null' },
    { value: undefined, label: 'no value' },
  ])('accepts $label in both fields', ({ value }) => {
    const response = {
      exists: true,
      phoneNumber: value,
      nationalFormat: value,
    };
    expect(recoveryPhoneGetResponseSchema.safeParse(response).success).toBe(
      true
    );
  });

  it.each([
    { value: '+14155551234', label: 'a full E.164 number' },
    { value: '(415) 555-1234', label: 'a full national format' },
    { value: '4155551234', label: 'bare unmasked digits' },
    { value: '12345', label: 'more than 4 digits' },
  ])('rejects $label', ({ value }) => {
    for (const field of ['phoneNumber', 'nationalFormat']) {
      const result = recoveryPhoneGetResponseSchema.safeParse({
        exists: true,
        [field]: value,
      });
      expect(result.error?.issues.map((issue) => issue.path)).toEqual([
        [field],
      ]);
    }
  });

  it('rejects a missing exists', () => {
    expect(recoveryPhoneGetResponseSchema.safeParse({}).success).toBe(false);
  });

  it('rejects an extra property', () => {
    const result = recoveryPhoneGetResponseSchema.safeParse({
      exists: true,
      fullNumber: '+14155551234',
    });
    expect(result.success).toBe(false);
  });
});

describe('recoveryPhoneCreateRequestSchema', () => {
  it('accepts an E.164 number and strips unknown keys', () => {
    expect(
      recoveryPhoneCreateRequestSchema.parse({
        phoneNumber: '+14155550123',
        extra: 1,
      })
    ).toEqual({ phoneNumber: '+14155550123' });
  });

  it.each([{}, { phoneNumber: '5550005555' }, { phoneNumber: '+0555' }])(
    'rejects %j',
    (value) => {
      expect(
        recoveryPhoneCreateRequestSchema
          .safeParse(value)
          .error?.issues.map((issue) => issue.path)
      ).toEqual([['phoneNumber']]);
    }
  );
});

describe('recoveryPhoneCreateResponseSchema', () => {
  it.each([
    { status: 'success', nationalFormat: '(555) 000-5555' },
    { status: 'success', nationalFormat: null },
    { status: 'failure' },
  ])('accepts %j', (value) => {
    expect(recoveryPhoneCreateResponseSchema.parse(value)).toEqual(value);
  });

  it.each([{ status: 'pending' }, { status: 'success', phoneNumber: '+1' }])(
    'rejects %j',
    (value) => {
      expect(recoveryPhoneCreateResponseSchema.safeParse(value).success).toBe(
        false
      );
    }
  );
});

describe('recoveryPhoneConfirmRequestSchema', () => {
  it.each([{ code: '123456' }, { code: '12345678' }, {}])(
    'accepts %j',
    (value) => {
      expect(recoveryPhoneConfirmRequestSchema.parse(value)).toEqual(value);
    }
  );

  it.each(['12345', '123456789', 123456])('rejects the code %p', (code) => {
    expect(recoveryPhoneConfirmRequestSchema.safeParse({ code }).success).toBe(
      false
    );
  });
});

describe('recoveryPhoneConfirmResponseSchema', () => {
  it.each([
    {
      status: 'success',
      phoneNumber: '+14155550123',
      nationalFormat: '(555) 000-5555',
    },
    { status: 'success', phoneNumber: '+14155550123' },
    { status: 'failure' },
  ])('accepts %j', (value) => {
    expect(recoveryPhoneConfirmResponseSchema.parse(value)).toEqual(value);
  });

  it.each([
    {},
    { status: 'success', nationalFormat: null },
    { status: 'success', uid: 'leak' },
  ])('rejects %j', (value) => {
    expect(recoveryPhoneConfirmResponseSchema.safeParse(value).success).toBe(
      false
    );
  });
});

describe('recoveryPhoneDeleteResponseSchema', () => {
  it('accepts an empty object and rejects an extra property', () => {
    expect(recoveryPhoneDeleteResponseSchema.parse({})).toEqual({});
    expect(
      recoveryPhoneDeleteResponseSchema.safeParse({ success: true }).success
    ).toBe(false);
  });
});

describe('recoveryPhoneResetPasswordConfirmRequestSchema', () => {
  it.each([{ code: '123456' }, { code: '1' }, {}])('accepts %j', (value) => {
    expect(recoveryPhoneResetPasswordConfirmRequestSchema.parse(value)).toEqual(
      value
    );
  });

  it('strips unknown keys and rejects a non-string code', () => {
    expect(
      recoveryPhoneResetPasswordConfirmRequestSchema.parse({
        code: '123456',
        extra: 1,
      })
    ).toEqual({ code: '123456' });
    expect(
      recoveryPhoneResetPasswordConfirmRequestSchema.safeParse({ code: 123456 })
        .success
    ).toBe(false);
  });
});

describe('recoveryPhoneStatusResponseSchema', () => {
  it.each([{ status: 'success' }, { status: 'failure' }])(
    'accepts %j',
    (value) => {
      expect(recoveryPhoneStatusResponseSchema.parse(value)).toEqual(value);
    }
  );

  it.each([{}, { status: 'pending' }, { status: 'success', uid: 'leak' }])(
    'rejects %j',
    (value) => {
      expect(recoveryPhoneStatusResponseSchema.safeParse(value).success).toBe(
        false
      );
    }
  );
});
