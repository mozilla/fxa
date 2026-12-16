/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Mock only randomInt for deterministic codes; timingSafeEqual stays real so
// the length-mismatch crash path is actually exercised.
jest.mock('crypto', () => ({
  ...jest.requireActual('crypto'),
  randomInt: jest.fn().mockImplementation((_, __, cb) => {
    cb(undefined, 1999);
  }),
}));
import * as crypto from 'crypto';
import { hashOtpCode, OtpManager } from './otp';

const storageAdapter = (() => {
  const values: Record<string, string> = {};

  return {
    set: jest
      .fn()
      .mockImplementation((key: string, val: string) => (values[key] = val)),
    get: jest.fn().mockImplementation((key: string) => values[key]),
    del: jest.fn().mockImplementation((key: string) => {
      const count = key in values ? 1 : 0;
      delete values[key];
      return count;
    }),
    delIfEqual: jest.fn().mockImplementation((key: string, val: string) => {
      if (values[key] !== val) {
        return 0;
      }
      delete values[key];
      return 1;
    }),
  };
})();

describe('hashOtpCode', () => {
  it('returns the hex HMAC-SHA256 of key and code', () => {
    expect(hashOtpCode('k', 'otp:testo:u', '123456')).toBe(
      'a2b6bf07f4c81b741738357ededb44f2370f3947d67b556237d2b660da35d61a'
    );
  });
});

describe('OtpManager', () => {
  const otpManager = new OtpManager(
    { digits: 6, kind: 'testo', hashKey: 'test-hash-key' },
    storageAdapter
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('calls crypto.randomInt to generate the value', async () => {
      await otpManager.create('user_1987');
      expect(crypto.randomInt).toHaveBeenCalledTimes(1);
    });

    it('returns a numeric string with configured number of digits', async () => {
      const code = await otpManager.create('user_1987');
      expect(code).toMatch(/^\d{6}$/);
    });

    it('stores the HMAC of the code, not the code', async () => {
      const code = await otpManager.create('user_1987');
      expect(storageAdapter.set).toHaveBeenCalledTimes(1);
      expect(storageAdapter.set).toHaveBeenCalledWith(
        'otp:testo:user_1987',
        hashOtpCode('test-hash-key', 'otp:testo:user_1987', code)
      );
      expect(storageAdapter.set.mock.calls[0][1]).not.toContain(code);
    });
  });

  describe('isValid', () => {
    it('returns true when the supplied code matches the stored code', async () => {
      const code = await otpManager.create('cheese9000');
      expect(await otpManager.isValid('cheese9000', code)).toBe(true);
    });

    it('returns false when the stored code differs but is the same length', async () => {
      await otpManager.create('cheese9000');
      expect(await otpManager.isValid('cheese9000', '001998')).toBe(false);
    });

    it('returns false without throwing when the supplied code length differs from the stored code', async () => {
      await otpManager.create('cheese9000');
      await expect(otpManager.isValid('cheese9000', '12345')).resolves.toBe(
        false
      );
    });

    it('returns false when the code is not found', async () => {
      const actual = await otpManager.isValid('cheese9001', '929291');
      expect(storageAdapter.get).toHaveBeenCalledTimes(1);
      expect(storageAdapter.get).toHaveBeenCalledWith('otp:testo:cheese9001');
      expect(actual).toBe(false);
    });
  });

  describe('consume', () => {
    it('accepts a valid code once and rejects a second use', async () => {
      const code = await otpManager.create('spyro');
      expect(await otpManager.consume('spyro', code)).toBe(true);
      expect(await otpManager.consume('spyro', code)).toBe(false);
    });

    it('removes the stored code it accepted', async () => {
      const code = await otpManager.create('spyro');
      expect(await otpManager.consume('spyro', code)).toBe(true);
      expect(storageAdapter.delIfEqual).toHaveBeenCalledWith(
        'otp:testo:spyro',
        hashOtpCode('test-hash-key', 'otp:testo:spyro', code)
      );
      expect(await otpManager.isValid('spyro', code)).toBe(false);
    });

    it('does not remove the stored code when the code is wrong', async () => {
      const code = await otpManager.create('spyro');
      expect(await otpManager.consume('spyro', '001998')).toBe(false);
      expect(storageAdapter.delIfEqual).not.toHaveBeenCalled();
      expect(await otpManager.consume('spyro', code)).toBe(true);
    });

    it('returns false without a delete when no code is stored', async () => {
      expect(await otpManager.consume('nobody', '001999')).toBe(false);
      expect(storageAdapter.delIfEqual).not.toHaveBeenCalled();
    });

    it('rejects the old code and keeps the new one when a resend lands between the read and the delete', async () => {
      const oldCode = await otpManager.create('spyro');
      const newHash = hashOtpCode('test-hash-key', 'otp:testo:spyro', '424242');
      storageAdapter.delIfEqual.mockImplementationOnce(async () => {
        await storageAdapter.set('otp:testo:spyro', newHash);
        return 0;
      });

      expect(await otpManager.consume('spyro', oldCode)).toBe(false);
      expect(storageAdapter.get('otp:testo:spyro')).toBe(newHash);
    });

    it('gives exactly one success for concurrent submissions of a valid code', async () => {
      const code = await otpManager.create('spyro');
      const results = await Promise.all([
        otpManager.consume('spyro', code),
        otpManager.consume('spyro', code),
      ]);
      expect(results.filter(Boolean)).toHaveLength(1);
    });
  });

  describe('delete', () => {
    it('deletes the value with the storage adapter', async () => {
      await otpManager.delete('crashbandicoot');
      expect(storageAdapter.del).toHaveBeenCalledTimes(1);
      expect(storageAdapter.del).toHaveBeenCalledWith(
        'otp:testo:crashbandicoot'
      );
    });
  });
});
