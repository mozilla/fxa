/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * The attributes we can count and block on. 'token' is a credential hash, for
 * actions checked before the account behind the credential is known. 'phone'
 * is an E.164 phone number.
 */
export type BlockOn =
  | 'ip'
  | 'email'
  | 'uid'
  | 'ip_email'
  | 'ip_uid'
  | 'token'
  | 'phone';

export function isBlockOn(value: unknown): value is BlockOn {
  return (
    value === 'ip' ||
    value === 'email' ||
    value === 'uid' ||
    value === 'ip_email' ||
    value === 'ip_uid' ||
    value === 'token' ||
    value === 'phone'
  );
}

/** Standard set of fields that can be blocked on. */
export type BlockOnOpts = Partial<Record<BlockOn, string>>;

/**
 * Controls how the block is applied.
 *  - block - only applies to the current action being checked, and is done in isolation.
 *  - ban - will apply to the current action and all other actions being checked for the given rules ip, email, or uid.
 **/
export type BlockPolicy = 'block' | 'ban' | 'report';
export type RateLimitKeyType = BlockPolicy | 'attempts';

export function isBlockPolicy(value: unknown): value is BlockPolicy {
  return value === 'block' || value === 'ban' || value === 'report';
}

/** Constant for the common error message, too-many-attempts. */
export const TOO_MANY_ATTEMPTS = 'too-many-attempts';

/** Reasons we might block. Currently only too-many-attempts is supported. */
export type BlockReason = 'too-many-attempts';

/** Represents a configuration rule that describes a block scenario. */
export type Rule = {
  /** The attribute to count on. */
  blockingOn: BlockOn;
  /** The max number of actions or attempts allowed before a block is created. */
  maxAttempts: number;
  /** The window of time over which attempts are counted. After the window ends, the count essentially goes back to 0. */
  windowDurationInSeconds: number;
  /** The amount of time a block lasts for once it has been created.  */
  blockDurationInSeconds: number;
  /**
   * The policy that controls how exactly the block goes into effect.
   * Be careful with 'ban'! See the 'BlockPolicy' type for more details.
   **/
  blockPolicy: BlockPolicy;
};

/** Represents a block held in redis. Not these objects will be stringified json.*/
export type BlockRecord = {
  /** The action that was blocked. */
  action: string;
  /** Indicates if the defacto default rule was used. True means the 'default' rule was used. False means an action specific rule was used. */
  usedDefaultRule: boolean;
  /** The attribute being checked. */
  blockingOn: BlockOn;
  /** The value of the attribute being checked. */
  blockedValue: string;
  /** The time the block was created. */
  startTime: number;
  /** The time the block is expected to expire. */
  duration: number;
  /** The underlying reason for the block. */
  reason: BlockReason;
  /** The attempt number when the block was added. */
  attempts: number;
  /** Blocking policy to applied */
  policy: BlockPolicy;
};

/** Reports back on the status of a check */
export type BlockStatus = {
  /** Duration that needs to elapse before action can be tried again. */
  retryAfter: number;
  /** Reason for blocking. */
  reason: BlockReason;
  /** The action that was being counted. */
  action: string;
  /** The attribute that exceeded max count and resulted in a block. */
  blockingOn: BlockOn;
  /** Time when block was created */
  startTime: number;
  /** How long block should last */
  duration: number;
  /** The attempt number when the block was added. */
  attempt: number;
  /** The type of block which occurred */
  policy: BlockPolicy;
};

export type SearchOpts = {
  ip?: string;
  email?: string;
  uid?: string;
};

/** Writer interface for emitting rate-limit check events (e.g. to BigQuery). */
export interface RateLimitEventWriter {
  write(event: RateLimitCheckEvent): void;
}

/**
 * Configuration for the RateLimit constructor.
 *
 * `rules` is a map of action name → Rule[]. Each rule string in config is
 * parsed into this structure by `parseRules` in config.ts. The DSL format is:
 *   action:blockOn:maxAttempts:windowDuration:blockDuration:policy
 *
 * A special "default" key provides fallback rules for actions without
 * explicit entries.
 */
export type RateLimitRulesConfig = {
  rules: Record<string, Rule[]>;
  ignoreIPs?: Array<string>;
  ignoreEmails?: Array<string>;
  ignoreUIDs?: Array<string>;
};

/** Event emitted for every RateLimit.check() call, sent to BigQuery for analytics. */
export type RateLimitCheckEvent = {
  /** When the check occurred */
  timestamp: number;
  /** The action being checked */
  action: string;
  /** Client IP address */
  ip?: string;
  /** User email */
  email?: string;
  /** User ID */
  uid?: string;
  /** Which attribute the matched rule counts on */
  blockingOn?: string;
  /** Max attempts allowed by the matched rule */
  ruleMaxAttempts?: number;
  /** Window duration (seconds) of the matched rule */
  ruleWindowSeconds?: number;
  /** Block duration (seconds) of the matched rule */
  ruleBlockSeconds?: number;
  /** Current attempt count at time of check */
  currentAttempts?: number;
  /** Whether this check resulted in a block or ban */
  wasBlocked: boolean;
  /** The policy that triggered (block, ban, report) */
  blockPolicy?: string;
  /** How long the block lasts (seconds) */
  blockDurationSeconds?: number;
  /** Whether the check was skipped due to ignore lists */
  wasSkipped: boolean;
  /** Whether the default rule was used instead of an action-specific rule */
  usedDefaultRule: boolean;
};
