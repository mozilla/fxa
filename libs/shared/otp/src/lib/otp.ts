/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { createHmac, randomInt } from 'crypto';
import { bufferEqualsConstantTime } from '@fxa/shared/crypto';
import { OtpStorage } from './otp.storage';
import { OtpManagerConfig } from './otp.config';

/**
 * HMAC of an otp code, bound to its storage key. Store this, never the code:
 * a plain hash of a 6 to 8 digit code is reversed offline in milliseconds.
 */
export function hashOtpCode(hashKey: string, key: string, code: string) {
  return createHmac('sha256', hashKey).update(`${key}:${code}`).digest('hex');
}

/** Manages creation and storage of otp codes. */
export class OtpManager {
  kind: OtpManagerConfig['kind'];
  digits: number;
  max: number;
  storage: OtpStorage;
  private hashKey: string;

  constructor(options: OtpManagerConfig, storage: OtpStorage) {
    this.kind = options.kind;
    this.hashKey = options.hashKey;
    this.digits = Math.max(options.digits, 6);
    this.max = Math.pow(10, this.digits);
    this.storage = storage;
  }

  private getStorageKey(key: string) {
    return `otp:${this.kind}:${key}`;
  }

  /**
   * Generates an otp code. Note that the calling code will be responsible for storing the code.
   * @returns An otpCode
   */
  public async generateCode() {
    const randInt = await new Promise((resolve, reject) => {
      randomInt(0, this.max, (err, value) => {
        if (err) reject(err);
        resolve(value);
      });
    });
    return String(randInt).padStart(this.digits, '0');
  }

  /**
   * Creates and stores an otp code.
   * @param key A unique key for the code
   * @returns An otp code
   */
  async create(key: string) {
    const storageKey = this.getStorageKey(key);
    const code = await this.generateCode();
    await this.storage.set(
      storageKey,
      hashOtpCode(this.hashKey, storageKey, code)
    );
    return code;
  }

  /**
   * Validates a previously created code.
   * @param key The key
   * @param code  The code's value
   * @returns True if code is valid
   */
  async isValid(key: string, code: string) {
    const storageKey = this.getStorageKey(key);
    const storedVal = await this.storage.get(storageKey);
    return this.matches(storageKey, storedVal, code);
  }

  private matches(
    storageKey: string,
    storedVal: string | null,
    code: string
  ): storedVal is string {
    return (
      !!storedVal &&
      bufferEqualsConstantTime(
        hashOtpCode(this.hashKey, storageKey, code),
        String(storedVal)
      )
    );
  }

  /**
   * Validates a code and removes it, so it can be used only once. A wrong
   * code leaves the stored code in place.
   * @param key The key
   * @param code The code's value
   * @returns True only for the one caller whose delete removed the code
   */
  async consume(key: string, code: string) {
    const storageKey = this.getStorageKey(key);
    const storedVal = await this.storage.get(storageKey);
    if (!this.matches(storageKey, storedVal, code)) {
      return false;
    }
    // Deletes only the value just checked, so a code a resend wrote in between survives.
    return (await this.storage.delIfEqual(storageKey, storedVal)) === 1;
  }

  /**
   * Removes a code from the store
   * @param key Key to fetch code.
   * @returns The number of codes removed
   */
  async delete(key: string) {
    return await this.storage.del(this.getStorageKey(key));
  }
}
