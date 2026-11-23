/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { test } from '@playwright/test';
import { Twilio } from 'twilio';
import Redis from 'ioredis';
import { createHmac } from 'crypto';
import type { Redis as RedisType } from 'ioredis';
import { TargetName, getFromEnv, getFromEnvWithFallback } from './targets';

/** Remote targets select tests by severity label; #phone routes them to the serialized runner. */
const SEVERITY_LABEL = /severity-\d/;
const PHONE_TAG = /#phone\b/;

// Default test number, see Twilio test credentials phone numbers:
// https://www.twilio.com/docs/iam/test-credentials
export const TEST_NUMBER = '4159929960';

// Same defaults as the auth server's otp.hashKey and recoveryPhone.otp.digits.
const OTP_HASH_KEY = process.env.OTP_HASH_KEY || 'YOU MUST CHANGE ME';
const OTP_DIGITS = Math.max(
  Number(process.env.RECOVERY_PHONE__OTP__DIGITS || 6),
  6
);

/**
 * Redis holds only the HMAC of an SMS code, and Twilio test credentials send
 * no SMS. With the known local hash key, find the code by trying each one.
 * Keep the HMAC in sync with hashOtpCode in @fxa/shared/otp.
 */
function findCode(redisKey: string, codeHash: string) {
  for (let i = 0; i < 10 ** OTP_DIGITS; i++) {
    const code = String(i).padStart(OTP_DIGITS, '0');
    const hash = createHmac('sha256', OTP_HASH_KEY)
      .update(`${redisKey}:${code}`)
      .digest('hex');
    if (hash === codeHash) {
      return code;
    }
  }
  return undefined;
}

function wait() {
  return new Promise((r) => setTimeout(r, 500));
}

export class SmsClient {
  private readonly twilioClient?: Twilio;
  private readonly redisClient?: RedisType;
  private readonly uidCodes: Map<string, string>;
  private lastCode: string | undefined;
  private redisClientConnected = false;
  private hasLoggedRedisConnectionError = false;
  private _connecting = false;

  constructor(public readonly targetName: TargetName) {
    const accountSid = getFromEnv(
      'FUNCTIONAL_TESTS__TWILIO__ACCOUNT_SID',
      targetName
    );
    const apiKey = getFromEnv('FUNCTIONAL_TESTS__TWILIO__API_KEY', targetName);
    const apiSecret = getFromEnv(
      'FUNCTIONAL_TESTS__TWILIO__API_SECRET',
      targetName
    );
    const authToken = getFromEnv(
      'FUNCTIONAL_TESTS__TWILIO__ACCOUNT_AUTH_TOKEN',
      targetName
    );
    const enableRedis = getFromEnvWithFallback(
      'FUNCTIONAL_TESTS__REDIS__ENABLED',
      targetName,
      targetName === 'local' ? 'true' : 'false'
    );

    // When testing local or in CI pipe, we should enable redis.
    if (enableRedis === 'true') {
      this._connecting = true;
      this.redisClient = new Redis();
      this.redisClient.on('ready', () => {
        this._connecting = false;
        this.redisClientConnected = true;
        this.hasLoggedRedisConnectionError = false;
      });

      this.redisClient.on('error', (err: Error) => {
        this._connecting = false;
        if (!this.hasLoggedRedisConnectionError) {
          this.hasLoggedRedisConnectionError = true;
        }
        this.redisClientConnected = false;
      });
    } else {
      if (accountSid && apiKey && apiSecret) {
        this.twilioClient = new Twilio(apiKey, apiSecret, {
          accountSid,
        });
      } else if (accountSid && authToken) {
        this.twilioClient = new Twilio(apiKey, authToken);
      }
    }
    this.uidCodes = new Map();
  }

  isTwilioEnabled() {
    return !!this.twilioClient;
  }

  isRedisEnabled() {
    return !!this.redisClient;
  }

  usingRealTestPhoneNumber() {
    return this.getPhoneNumber() !== TEST_NUMBER;
  }

  /**
   * Gets the sent SMS code for an account uid. If no number is provided
   * `this.getPhoneNumber()` is used to get a default.
   * @returns
   */
  async getCode({
    uid,
    phoneNumber = this.getPhoneNumber(),
    timeout = 10000,
  }: {
    uid: string;
    phoneNumber?: string;
    timeout?: number;
  }) {
    this.assertSmsTestIsIsolated();

    if (this.isTwilioEnabled()) {
      return this._getCodeTwilio(phoneNumber);
    } else {
      return this._getCodeLocal(uid, timeout);
    }
  }

  /**
   * Against a real Twilio number the code lookup returns the newest message sent to that
   * number, whoever triggered it, so two concurrent SMS flows steal each other's codes.
   * Stage and production select tests by severity label, so a labelled test must also be
   * #phone to reach the serialized runner. Checked on every target so local catches it first.
   *
   * Only covers reads. A labelled test that sends to the shared number without ever calling
   * this would still overwrite the message a #phone test is waiting on; none exist today.
   */
  private assertSmsTestIsIsolated() {
    const title = test.info().titlePath.join(' ');
    if (SEVERITY_LABEL.test(title) && !PHONE_TAG.test(title)) {
      throw new Error(
        `Test reads an SMS code and carries a severity label, so it will run on stage and
production alongside other SMS tests and can consume their codes. Tag it #phone to put it on
the serialized runner, or drop the severity label to keep it local.
  Test: ${title}`
      );
    }
  }

  /**
   * Important! Twilio does not allow you to fetch messages when using test
   * credentials. Twilio also does not allow you to send messages to magic
   * test numbers with real credentials.
   *
   * Therefore, if a 'magic' test number is configured, then we need to
   * use redis to peek at codes sent out, and if a 'real' testing phone
   * number is being being used, then we need to check the Twilio API for
   * the message sent out and look at the code within.
   *
   * Two conditions are checked:
   *  - If a `real` number is configured and Twilio is NOT enabled
   *  - If a `fake` number is configured and Redis is NOT enabled
   *
   * An error is thrown if either condition is met.
   *
   * Usage:
   * ``` typescript
   * test.describe('phone number tests', () => {
   *    test.beforeAll(({target}) => {
   *       // call in beforeAll to ensure proper configuration
   *       target.smsClient.guardTestPhoneNumber();
   *    });
   * })
   * ```
   */
  guardTestPhoneNumber() {
    const usingRealNumber = this.usingRealTestPhoneNumber();
    const isTwilioEnabled = this.isTwilioEnabled();
    const isRedisEnabled = this.isRedisEnabled();

    if (usingRealNumber && !isTwilioEnabled) {
      throw new Error('Twilio must be enabled when using a real test number.');
    }
    if (!usingRealNumber && !isRedisEnabled) {
      throw new Error('Redis must be enabled when using a test number.');
    }
  }

  /**
   * Checks the process env for a configured twilio test phone number. Defaults
   * to generic magic test number if one is not provided.
   * @param targetName The test target name. eg local, stage, prod.
   * @returns
   */
  getPhoneNumber() {
    if (this.targetName === 'local') {
      return TEST_NUMBER;
    }
    return getFromEnvWithFallback(
      'FUNCTIONAL_TESTS__TWILIO__TEST_NUMBER',
      this.targetName,
      TEST_NUMBER
    );
  }

  async _getCodeTwilio(
    recipientNumber: string,
    limit = 1,
    codeRegex = /\b\d{6}\b/,
    timeout = 10000,
    startTime = Date.now() - 1000
  ): Promise<string> {
    if (!this.twilioClient) {
      throw new Error('Twilio API not enabled');
    }

    const expires = Date.now() + timeout;

    while (Date.now() < expires) {
      const messages = await this.twilioClient.messages.list({
        to: recipientNumber,
        dateSentAfter: new Date(startTime),
        limit,
      });

      if (!messages.length) {
        await wait();
        continue;
      }

      const lastMessage = messages[0];
      const match = lastMessage.body.match(codeRegex);

      if (!match) {
        await wait();
        continue;
      }

      const code = match[0];
      if (code === this.lastCode) {
        await wait();
        continue;
      }

      this.lastCode = code;
      return code;
    }

    throw new Error('Timeout: No new code found within the specified time');
  }

  /**
   * Get the code stored in redis that was sent to the user via SMS.
   *
   * @param uid
   * @param timeout
   */
  async _getCodeLocal(uid: string, timeout = 10000): Promise<string> {
    while (this._connecting) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    if (!this.redisClient) {
      throw new Error('Not connected to Redis');
    }
    if (!this.redisClientConnected) {
      throw new Error('Not connected to Redis');
    }

    const redisKey = `recovery-phone:sms-attempt:${uid}`;
    const expires = Date.now() + timeout;

    while (Date.now() < expires) {
      const valueRaw = await this.redisClient.get(redisKey);

      let codeHash: string | undefined;
      if (valueRaw !== null) {
        try {
          codeHash = JSON.parse(valueRaw).codeHash;
        } catch (err) {
          // Retry on a malformed record.
        }
      }

      // If no usable record is found, or it is the same code as the last
      // one, wait and try again.
      if (typeof codeHash !== 'string' || this.uidCodes.get(uid) === codeHash) {
        await wait();
        continue;
      }

      const code = findCode(redisKey, codeHash);
      if (code === undefined) {
        throw new Error('No code matches the stored hash. Check OTP_HASH_KEY.');
      }
      this.uidCodes.set(uid, codeHash);
      return code;
    }

    throw new Error('KeyTimeout');
  }
}
