/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { recoveryPhoneGetResponseSchema } from './recovery-phone.dto';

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
