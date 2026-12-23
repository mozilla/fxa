/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Shared TypeScript types for fxa-admin-server REST API.
 * These replace the auto-generated GraphQL types previously in src/graphql.ts.
 * Imported by fxa-admin-panel.
 */

import type { RiskBand, RiskBandSignal } from '@fxa/shared/db/mysql/account';

export enum BounceType {
  unmapped,
  Permanent,
  Transient,
  Complaint,
  Undetermined,
}

export enum BounceSubType {
  unmapped,
  Undetermined,
  General,
  NoEmail,
  Suppressed,
  MailboxFull,
  MessageTooLarge,
  ContentRejected,
  AttachmentRejected,
  Abuse,
  AuthFailure,
  Fraud,
  NotSpam,
  Other,
  Virus,
  OnAccountSuppressionList,
}

export interface Email {
  email: string;
  isVerified: boolean;
  isPrimary: boolean;
  createdAt: number;
}

export interface EmailBounce {
  email: string;
  templateName: string;
  bounceType: string;
  bounceSubType: string;
  createdAt: number;
  diagnosticCode?: string;
}

export interface SecurityEvents {
  uid?: string;
  nameId?: number;
  verified?: boolean | null;
  ipAddrHmac?: string;
  createdAt?: number;
  tokenVerificationId?: string;
  name?: string;
  ipAddr?: string;
  additionalInfo?: string;
}

export interface AccountEvent {
  name?: string;
  createdAt?: number;
  eventType?: string;
  template?: string;
  flowId?: string;
  service?: string;
}

export interface Totp {
  verified: boolean;
  createdAt: number;
  enabled: boolean;
}

export interface RecoveryKeys {
  uid?: string;
  createdAt?: number;
  verifiedAt?: number;
  enabled?: boolean;
  hint?: string;
}

export interface BackupCodes {
  hasBackupCodes: boolean;
  count: number;
}

export interface RecoveryPhone {
  exists: boolean;
  lastFourDigits?: string;
}

export interface Passkey {
  name: string;
  credentialId: string;
  createdAt: number;
  lastUsedAt: number | null;
  aaguid: string;
  /**
   * Human-readable authenticator name resolved from the FIDO MDS by AAGUID.
   * Undefined when the AAGUID is all-zeros (privacy-preserving authenticator)
   * or the MDS has no entry for the given AAGUID.
   */
  authenticatorName?: string;
  backupState: boolean;
  prfEnabled: boolean;
  /**
   * True when a wrap row exists for the credential. Deleting the wrap
   * leaves the passkey usable for sign-in. See `passwordlessSyncStale`
   * for whether the wrap still works.
   */
  hasPasswordlessSync: boolean;
  /**
   * True when the wrap predates the account's last key change. The
   * auth-server rejects such a wrap, so the passkey cannot unlock Sync
   * without a password until the user re-enrols.
   */
  passwordlessSyncStale: boolean;
}

export interface AccountAuthorization {
  scope: string;
  service: string;
  clientId: string;
  firstAuthorizedTosAt: number;
  lastAuthorizedTosAt: number;
  // Null while the authorization is active. Deauthorized rows are kept for the ToS
  // record, so without this an admin cannot tell the two apart.
  deauthorizedAt: number | null;
}

export interface LinkedAccount {
  uid?: string;
  authAt?: number;
  providerId?: number;
  enabled?: boolean;
}

export interface Location {
  city?: string;
  country?: string;
  countryCode?: string;
  state?: string;
  stateCode?: string;
}

export interface AttachedClient {
  clientId?: string;
  deviceId?: string;
  sessionTokenId?: string;
  refreshTokenId?: string;
  isCurrentSession?: boolean;
  isSyncCapable?: boolean;
  deviceType?: string;
  name?: string;
  scope?: string[];
  location?: Location;
  userAgent?: string;
  os?: string;
  createdTime?: number;
  createdTimeFormatted?: string;
  lastAccessTime?: number;
  lastAccessTimeFormatted?: string;
  approximateLastAccessTime?: number;
  approximateLastAccessTimeFormatted?: string;
}

export interface MozSubscription {
  created: number;
  currentPeriodEnd: number;
  currentPeriodStart: number;
  cancelAtPeriodEnd: boolean;
  endedAt?: number;
  latestInvoice: string;
  manageSubscriptionLink?: string;
  planId: string;
  productName: string;
  productId: string;
  status: string;
  subscriptionId: string;
}

export interface TaxAddress {
  countryCode: string;
  postalCode: string;
}

export interface Cart {
  id: string;
  uid?: string;
  state: string;
  errorReasonId?: string;
  offeringConfigId: string;
  interval: string;
  experiment?: string;
  taxAddress?: TaxAddress;
  currency?: string;
  createdAt: number;
  updatedAt: number;
  couponCode?: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  amount: number;
  version: number;
  eligibilityStatus: string;
}

export interface AccountRiskBand {
  band: RiskBand;
  /** Signals that counted toward the score */
  breakdown: RiskBandSignal[];
  /** Epoch ms of the scoring run */
  computedAt: number;
  /** Epoch ms an admin marked the account "not fraud"; null if no override */
  overriddenAt: number | null;
  /** Admin panel user who set the override */
  overrideBy: string | null;
}

export interface Account {
  uid: string;
  email: string;
  emailVerified: boolean;
  clientSalt?: string;
  createdAt: number;
  disabledAt?: number;
  locale?: string;
  lockedAt?: number;
  verifierSetAt?: number;
  emails: Email[];
  emailBounces: EmailBounce[];
  totp: Totp[];
  recoveryKeys: RecoveryKeys[];
  securityEvents: SecurityEvents[];
  attachedClients: AttachedClient[];
  subscriptions: MozSubscription[];
  linkedAccounts: LinkedAccount[];
  accountEvents: AccountEvent[];
  carts: Cart[];
  backupCodes: BackupCodes[];
  recoveryPhone: RecoveryPhone[];
  passkeys: Passkey[];
  accountAuthorizations: AccountAuthorization[];
  /**
   * Null when the account is clean. Undefined when risk bands are off or
   * the user can't view them.
   */
  riskBand?: AccountRiskBand | null;
  relay: RelayAccountDto | null;
}

/**
 * A user's Firefox Relay account.
 *
 * The detail fields are absent for every status but `found`, so `status` is
 * what separates "this account has no Relay presence" from "Relay was never
 * queried" and "the query failed". Collapsing those would have support staff
 * read an outage, or a switched-off feature, as an account without Relay.
 */
export interface RelayAccountDto {
  status: 'found' | 'none' | 'error' | 'disabled';
  createdAt?: number;
  state?: 'active' | 'disabled';
  totalMasks?: number;
  randomMasks?: number;
  domainMasks?: number;
  forwardedCount?: number;
  blockedCount?: number;
  repliedCount?: number;
  tier?: RelayTier;
  hasPhoneMask?: boolean;
}

/**
 * Relay's own plan vocabulary, matching Profile.plan in fx-private-relay.
 *
 * Relay derives this from a cached copy of the FxA profile, so it can lag the
 * live subscription state shown in the Subscriptions section.
 */
export type RelayTier = 'free' | 'email' | 'phone' | 'bundle';

export interface RelyingPartyUpdateDto {
  name: string;
  imageUri: string;
  redirectUri: string;
  canGrant: boolean;
  publicClient: boolean;
  trusted: boolean;
  allowedScopes: string;
  notes: string;
}

export interface RelyingPartyDto {
  id: string;
  createdAt: number;
  name: string;
  imageUri: string;
  redirectUri: string;
  canGrant: boolean;
  publicClient: boolean;
  trusted: boolean;
  allowedScopes: string;
  notes: string;
  hasSecret: boolean;
  hasPreviousSecret: boolean;
}

export interface RelyingPartyCreatedDto {
  id: string;
  secret: string;
}

export interface RotateSecretDto {
  secret: string;
}

export interface BlockStatus {
  retryAfter: number;
  reason: string;
  action: string;
  blockingOn: string;
  startTime: number;
  duration: number;
  attempt: number;
  policy: string;
}

export interface RateLimitRuleDto {
  blockingOn: string; // BlockOn from @fxa/accounts/rate-limit
  maxAttempts: number;
  windowDurationInSeconds: number;
  blockDurationInSeconds: number;
  blockPolicy: 'block' | 'ban' | 'report';
}

export interface RateLimitRulesResponse {
  rulesConfigured: boolean;
  hasDefaultRule: boolean;
  rules: Array<{
    action: string;
    routes: string[];
    checkedInternally: boolean;
    rules: RateLimitRuleDto[];
  }>;
  withoutRule: Array<{ action: string; routes: string[] }>;
}

export enum AccountDeleteStatus {
  Success = 'Success',
  Failure = 'Failure',
  NoAccount = 'No account found',
}

export interface AccountDeleteResponse {
  taskName: string;
  locator: string;
  status: AccountDeleteStatus;
}

export interface AccountDeleteTaskStatus {
  taskName: string;
  status: string;
}

export enum AccountResetStatus {
  Success = 'Success',
  Failure = 'Failure',
  NoAccount = 'No account found',
}

export interface AccountResetResponse {
  locator: string;
  status: AccountResetStatus;
}

export enum AccountDisableStatus {
  Success = 'Success',
  Failure = 'Failure',
  NoAccount = 'No account found',
}

export interface AccountDisableResponse {
  locator: string;
  status: AccountDisableStatus;
}

export interface EmailBlocklistEntry {
  regex: string;
  createdAt: number;
}

export interface WafBypassTokenDto {
  id: string;
  name: string;
  token: string;
  /** null for standalone tokens not tied to an OAuth client (e.g. FxA itself) */
  clientId: string | null;
  createdAt: number;
}

export interface WafBypassTokenCreateDto {
  name: string;
  /** omit for standalone tokens not tied to an OAuth client (e.g. FxA itself) */
  clientId?: string;
}

/** A blocklist page's background scan that disables the accounts matching its entries. */
export interface DisableMatchingJob {
  /** `idle`: no recent scan. `failed` also covers a scan whose process went away, e.g. in a deploy */
  status: 'idle' | 'running' | 'done' | 'failed';
  /** highest `emails` id scanned so far, out of `total` */
  scanned: number;
  total: number;
  disabled: number;
}

export interface DomainBlocklistEntry {
  domain: string;
  createdAt: number;
}

export interface DomainBlocklistSyncResult {
  ok: boolean;
  /** non-empty, non-comment lines read from the list */
  total: number;
  /** unique valid domains sent to the database; already-blocked ones are ignored there */
  submitted: number;
}

export interface OAuthScopeDto {
  id: number;
  scope: string;
  hasScopedKeys: boolean;
}

export type OAuthScopeCreateDto = Pick<
  OAuthScopeDto,
  'scope' | 'hasScopedKeys'
>;
