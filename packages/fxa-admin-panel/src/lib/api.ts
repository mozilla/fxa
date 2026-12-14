/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { config, getExtraHeaders } from './config';
import type {
  Account,
  Email,
  BlockStatus,
  RelyingPartyDto,
  RelyingPartyUpdateDto,
  RelyingPartyCreatedDto,
  RotateSecretDto,
  AccountDeleteResponse,
  AccountDeleteTaskStatus,
  AccountDisableResponse,
  AccountResetResponse,
  DisableMatchingJob,
  EmailBlocklistEntry,
  WafBypassTokenDto,
  WafBypassTokenCreateDto,
  DomainBlocklistEntry,
  DomainBlocklistSyncResult,
  OAuthScopeDto,
  OAuthScopeCreateDto,
  FeatureFlagHistoryDto,
  FeatureFlagListDto,
  FeatureFlagUpsertDto,
} from 'fxa-admin-server/src/types';

function baseUrl() {
  return config.servers.admin.url;
}

function buildHeaders(): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    ...getExtraHeaders(config),
  };
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl()}${path}`, {
    ...options,
    headers: {
      ...buildHeaders(),
      ...(options?.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`API error ${res.status}: ${text}`);
  }
  return res.json();
}

function buildQs(params: Record<string, string | undefined>): string {
  const parts = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v!)}`);
  return parts.length ? '?' + parts.join('&') : '';
}

export const adminApi = {
  // ---- Account ----

  getAccountByEmail(email: string, autoCompleted = false): Promise<Account[]> {
    return apiFetch(
      `/api/account/by-email?email=${encodeURIComponent(email)}&autoCompleted=${autoCompleted}`
    );
  },

  getAccountByUid(uid: string): Promise<Account | null> {
    return apiFetch(`/api/account/by-uid?uid=${encodeURIComponent(uid)}`);
  },

  getAccountByPhone(
    phoneNumber: string,
    autoCompleted = false
  ): Promise<Account[]> {
    return apiFetch(
      `/api/account/by-recovery-phone?phoneNumber=${encodeURIComponent(phoneNumber)}&autoCompleted=${autoCompleted}`
    );
  },

  getEmailsLike(search: string): Promise<Email[]> {
    return apiFetch(
      `/api/account/emails-like?search=${encodeURIComponent(search)}`
    );
  },

  getPhonesLike(search: string): Promise<{ phoneNumber: string }[]> {
    return apiFetch(
      `/api/account/recovery-phones-like?search=${encodeURIComponent(search)}`
    );
  },

  getDeleteStatus(taskNames: string[]): Promise<AccountDeleteTaskStatus[]> {
    const qs = taskNames
      .map((t) => `taskNames=${encodeURIComponent(t)}`)
      .join('&');
    return apiFetch(`/api/account/delete-status?${qs}`);
  },

  remove2FA(uid: string): Promise<boolean> {
    return apiFetch('/api/account/remove-2fa', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  unverifyEmail(email: string): Promise<boolean> {
    return apiFetch('/api/account/unverify-email', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  disableAccount(uid: string): Promise<boolean> {
    return apiFetch('/api/account/disable', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  enableAccount(uid: string): Promise<boolean> {
    return apiFetch('/api/account/enable', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  editLocale(uid: string, locale: string): Promise<boolean> {
    return apiFetch('/api/account/edit-locale', {
      method: 'POST',
      body: JSON.stringify({ uid, locale }),
    });
  },

  deleteRecoveryPhone(uid: string): Promise<boolean> {
    return apiFetch('/api/account/delete-recovery-phone', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  removePasskeys(uid: string): Promise<boolean> {
    return apiFetch('/api/account/remove-passkeys', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  removePasskey(uid: string, credentialId: string): Promise<boolean> {
    return apiFetch('/api/account/remove-passkey', {
      method: 'POST',
      body: JSON.stringify({ uid, credentialId }),
    });
  },

  removePasskeyWrap(uid: string, credentialId: string): Promise<boolean> {
    return apiFetch('/api/account/remove-passkey-wrap', {
      method: 'POST',
      body: JSON.stringify({ uid, credentialId }),
    });
  },

  recordSecurityEvent(uid: string, name: string): Promise<boolean> {
    return apiFetch('/api/account/record-security-event', {
      method: 'POST',
      body: JSON.stringify({ uid, name }),
    });
  },

  unlinkAccount(uid: string): Promise<boolean> {
    return apiFetch('/api/account/unlink', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  unsubscribeFromMailingLists(uid: string): Promise<boolean> {
    return apiFetch('/api/account/unsubscribe-mailing-lists', {
      method: 'POST',
      body: JSON.stringify({ uid }),
    });
  },

  deleteAccounts(locators: string[]): Promise<AccountDeleteResponse[]> {
    return apiFetch('/api/account/delete', {
      method: 'POST',
      body: JSON.stringify({ locators }),
    });
  },

  resetAccounts(
    locators: string[],
    notificationEmail: string
  ): Promise<AccountResetResponse[]> {
    return apiFetch('/api/account/reset', {
      method: 'POST',
      body: JSON.stringify({ locators, notificationEmail }),
    });
  },

  disableAccounts(locators: string[]): Promise<AccountDisableResponse[]> {
    return apiFetch('/api/account/bulk-disable', {
      method: 'POST',
      body: JSON.stringify({ locators }),
    });
  },

  // ---- Email bounce ----

  clearEmailBounce(email: string): Promise<boolean> {
    return apiFetch('/api/email-bounce/clear', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  // ---- Rate limiting ----

  getRateLimits(params: {
    ip?: string;
    email?: string;
    uid?: string;
  }): Promise<BlockStatus[]> {
    return apiFetch(`/api/rate-limits${buildQs(params)}`);
  },

  clearRateLimits(params: {
    ip?: string;
    email?: string;
    uid?: string;
  }): Promise<number> {
    return apiFetch('/api/rate-limits/clear', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  },

  // ---- Relying parties ----

  getRelyingParties(): Promise<RelyingPartyDto[]> {
    return apiFetch('/api/relying-parties');
  },

  createRelyingParty(
    relyingParty: RelyingPartyUpdateDto
  ): Promise<RelyingPartyCreatedDto> {
    return apiFetch('/api/relying-parties', {
      method: 'POST',
      body: JSON.stringify(relyingParty),
    });
  },

  updateRelyingParty(
    id: string,
    relyingParty: RelyingPartyUpdateDto
  ): Promise<boolean> {
    return apiFetch(`/api/relying-parties/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(relyingParty),
    });
  },

  deleteRelyingParty(id: string): Promise<boolean> {
    return apiFetch(`/api/relying-parties/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  rotateRelyingPartySecret(id: string): Promise<RotateSecretDto> {
    return apiFetch(
      `/api/relying-parties/${encodeURIComponent(id)}/rotate-secret`,
      {
        method: 'POST',
      }
    );
  },

  deletePreviousRelyingPartySecret(id: string): Promise<boolean> {
    return apiFetch(
      `/api/relying-parties/${encodeURIComponent(id)}/previous-secret`,
      { method: 'DELETE' }
    );
  },

  // ---- Email blocklist ----

  getEmailBlocklist(): Promise<EmailBlocklistEntry[]> {
    return apiFetch('/api/email-blocklist');
  },

  addEmailBlocklistEntries(regexes: string[]): Promise<{ ok: boolean }> {
    return apiFetch('/api/email-blocklist/add', {
      method: 'POST',
      body: JSON.stringify({ regexes }),
    });
  },

  disableEmailBlocklistMatches(regexes: string[]): Promise<DisableMatchingJob> {
    return apiFetch('/api/email-blocklist/disable-matching', {
      method: 'POST',
      body: JSON.stringify({ regexes }),
    });
  },

  getEmailBlocklistDisableJob(): Promise<DisableMatchingJob> {
    return apiFetch('/api/email-blocklist/disable-matching');
  },

  removeEmailBlocklistEntry(regex: string): Promise<{ removed: boolean }> {
    return apiFetch('/api/email-blocklist', {
      method: 'DELETE',
      body: JSON.stringify({ regex }),
    });
  },

  deleteAllEmailBlocklistEntries(): Promise<{ ok: boolean }> {
    return apiFetch('/api/email-blocklist/all', { method: 'DELETE' });
  },

  // ---- WAF bypass tokens ----

  getWafTokens(): Promise<WafBypassTokenDto[]> {
    return apiFetch('/api/waf-tokens');
  },

  createWafToken(data: WafBypassTokenCreateDto): Promise<WafBypassTokenDto> {
    return apiFetch('/api/waf-tokens', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  rotateWafToken(id: string): Promise<WafBypassTokenDto> {
    return apiFetch(`/api/waf-tokens/${encodeURIComponent(id)}/rotate`, {
      method: 'POST',
    });
  },

  deleteWafToken(id: string): Promise<boolean> {
    return apiFetch(`/api/waf-tokens/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  // ---- Domain blocklist ----

  getDomainBlocklist(): Promise<DomainBlocklistEntry[]> {
    return apiFetch('/api/domain-blocklist');
  },

  addDomainBlocklistEntries(domains: string[]): Promise<{ ok: boolean }> {
    return apiFetch('/api/domain-blocklist/add', {
      method: 'POST',
      body: JSON.stringify({ domains }),
    });
  },

  disableDomainBlocklistMatches(
    domains: string[]
  ): Promise<DisableMatchingJob> {
    return apiFetch('/api/domain-blocklist/disable-matching', {
      method: 'POST',
      body: JSON.stringify({ domains }),
    });
  },

  getDomainBlocklistDisableJob(): Promise<DisableMatchingJob> {
    return apiFetch('/api/domain-blocklist/disable-matching');
  },

  removeDomainBlocklistEntry(domain: string): Promise<{ removed: boolean }> {
    return apiFetch('/api/domain-blocklist', {
      method: 'DELETE',
      body: JSON.stringify({ domain }),
    });
  },

  deleteAllDomainBlocklistEntries(): Promise<{ ok: boolean }> {
    return apiFetch('/api/domain-blocklist/all', { method: 'DELETE' });
  },

  syncDomainBlocklist(url: string): Promise<DomainBlocklistSyncResult> {
    return apiFetch('/api/domain-blocklist/sync', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  },

  // ---- Feature flags ----

  getFeatureFlags(): Promise<FeatureFlagListDto> {
    return apiFetch('/api/feature-flags');
  },

  getFeatureFlagHistory(name: string): Promise<FeatureFlagHistoryDto[]> {
    return apiFetch(
      `/api/feature-flags/history?name=${encodeURIComponent(name)}`
    );
  },

  upsertFeatureFlag(flag: FeatureFlagUpsertDto): Promise<{ ok: boolean }> {
    return apiFetch('/api/feature-flags', {
      method: 'PUT',
      body: JSON.stringify(flag),
    });
  },

  deleteFeatureFlag(name: string): Promise<{ removed: boolean }> {
    return apiFetch('/api/feature-flags', {
      method: 'DELETE',
      body: JSON.stringify({ name }),
    });
  },

  // ---- OAuth scopes ----

  getOAuthScopes(): Promise<OAuthScopeDto[]> {
    return apiFetch('/api/oauth-scopes');
  },

  createOAuthScope(data: OAuthScopeCreateDto): Promise<OAuthScopeDto> {
    return apiFetch('/api/oauth-scopes', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  deleteOAuthScope(id: number): Promise<boolean> {
    return apiFetch(`/api/oauth-scopes/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
