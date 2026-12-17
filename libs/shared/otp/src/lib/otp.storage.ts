/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Redis } from 'ioredis';

/**
 * A general interface for storing data
 */
export interface OtpStorage {
  del: (key: string) => Promise<number>;
  /** Deletes the key only if it still holds `value`. Returns the number of keys removed. */
  delIfEqual: (key: string, value: string) => Promise<number>;
  get: (key: string) => Promise<string | null>;
  set: (key: string, value: string) => Promise<void>;
}

/** Compare-and-delete in one atomic Redis step. */
export const DEL_IF_EQUAL_SCRIPT =
  "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) else return 0 end";

/**
 * An implementation of OtpStorage that uses redis a backing store
 */
export class OtpRedisStorage implements OtpStorage {
  constructor(private readonly redis: Redis) {}

  async del(key: string) {
    return this.redis.del(key);
  }
  async delIfEqual(key: string, value: string) {
    return (await this.redis.eval(
      DEL_IF_EQUAL_SCRIPT,
      1,
      key,
      value
    )) as number;
  }
  async get(key: string) {
    return await this.redis.get(key);
  }
  async set(key: string, value: string) {
    await this.redis.set(key, value);
  }
}
