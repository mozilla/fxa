/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SyncEngines } from '../../lib/channels/firefox';
import { Constants } from '../../lib/constants';
import { ModelDataStore } from '../../lib/model-data';
import { Integration, IntegrationType } from './integration';
import {
  OAuthIntegrationOptions,
  OAuthWebIntegration,
  scopeStrToArray,
} from './oauth-web-integration';
import {
  OAUTH_SCOPE_OLD_SYNC,
  OAuthNativeClients,
  OAuthNativeServices,
} from '@fxa/accounts/oauth';

export function isOAuthNativeIntegration(integration: {
  type: IntegrationType;
}): integration is OAuthNativeIntegration {
  return (
    (integration as OAuthNativeIntegration).type === IntegrationType.OAuthNative
  );
}

export type OAuthIntegration = OAuthWebIntegration | OAuthNativeIntegration;

/**
 * Check if the integration is OAuth-based (OAuthWeb, OAuthNative, or Pairing)
 */
export function isOAuthIntegration(integration: {
  type: IntegrationType;
}): integration is OAuthIntegration {
  return (
    (integration as OAuthWebIntegration).type === IntegrationType.OAuthWeb ||
    (integration as OAuthNativeIntegration).type ===
      IntegrationType.OAuthNative ||
    integration.type === IntegrationType.PairingAuthority ||
    integration.type === IntegrationType.PairingSupplicant
  );
}

/**
 * A convenience function for the OAuthNativeIntegration type guard + isSync().
 */
export const isOAuthNativeIntegrationSync = (
  integration: Pick<Integration, 'type'>
) => isOAuthNativeIntegration(integration) && integration.isSync();

/**
 * This integration is used for OAuth implementations by the browser including
 * mobile clients (currently all Sync), the oauth desktop sync flow, and the oauth
 * desktop flow for other services.
 *
 * FxA sends and receives web channel messages if this integration is created.
 */
export class OAuthNativeIntegration extends OAuthWebIntegration {
  constructor(
    data: ModelDataStore,
    protected readonly storageData: ModelDataStore,
    public readonly opts: OAuthIntegrationOptions
  ) {
    super(data, storageData, opts, IntegrationType.OAuthNative);
  }

  isSync() {
    return this.isFirefoxClient() && this.isDefaultSyncService();
  }

  isDesktopSync() {
    return this.isFirefoxDesktopClient() && this.isDefaultSyncService();
  }

  /**
   * Desktop requests oldsync for every service, so oldsync is dropped from its
   * non-Sync requests that send keys_optional. If a non-Sync Desktop service ever
   * needs Sync keys, Desktop will first need a new fxa_status signal saying its
   * requested scope is accurate. Set in `useFxAStatus`.
   */
  ignoreDesktopSyncScope = false;

  // iOS, and Android before Fenix 152, never send `service` on Sync sign-ins.
  // Without it, a request is Sync only when it asks for the Sync scope (plain
  // reauth sends only the scopes the browser had). Thunderbird has its own
  // sync scope.
  private isDefaultSyncService() {
    if (this.data.service !== undefined) {
      return this.data.service === OAuthNativeServices.Sync;
    }
    return (
      this.data.clientId === OAuthNativeClients.Thunderbird ||
      scopeStrToArray(this.data.scope ?? '').has(OAUTH_SCOPE_OLD_SYNC)
    );
  }

  isFirefoxClientServiceRelay() {
    return (
      this.isFirefoxClient() && this.data.service === OAuthNativeServices.Relay
    );
  }

  isFirefoxClientServiceSmartWindow() {
    return (
      this.isFirefoxClient() &&
      this.data.service === OAuthNativeServices.SmartWindow
    );
  }

  isFirefoxClientServiceVpn() {
    return (
      this.isFirefoxClient() && this.data.service === OAuthNativeServices.Vpn
    );
  }

  isFirefoxClientServiceMonitor() {
    return (
      this.isFirefoxClient() &&
      this.data.service === OAuthNativeServices.Monitor
    );
  }

  // Any Firefox request that isn't Sync, including a reauth with no `service`
  // whose scope lacks oldsync, so it still signs in over the web channel.
  isFirefoxNonSync() {
    return this.isFirefoxClient() && !this.isDefaultSyncService();
  }

  isFirefoxMobileClient() {
    return (
      this.clientInfo?.clientId === OAuthNativeClients.FirefoxIOS ||
      this.clientInfo?.clientId === OAuthNativeClients.Fenix ||
      this.clientInfo?.clientId === OAuthNativeClients.Fennec ||
      this.clientInfo?.clientId === OAuthNativeClients.ReferenceBrowser
    );
  }

  isFirefoxDesktopClient() {
    return (
      this.clientInfo?.clientId === OAuthNativeClients.FirefoxDesktop ||
      // TODO / HACK: this check is temporary to unblock Thunderbird until
      // we can work on FXA-10848
      this.clientInfo?.clientId === OAuthNativeClients.Thunderbird
    );
  }

  // A key-bearing scope (oldsync) forces password entry, whatever the service.
  wantsKeys(): boolean {
    return !this.ignoreDesktopSyncScope && this._scopeRequestsKeys();
  }

  // When the URL omits `scope=`, there's no client-side permission set
  // to enumerate — the server resolves the granted scope from `service=`
  // at /oauth/authorization. Return [] instead of letting super throw
  // INVALID_PARAMETER(scope) on empty scope. Explicit URL scope still
  // wins (parent path).
  override getPermissions(): string[] {
    if (!this.data.scope) {
      return [];
    }
    const permissions = super.getPermissions();
    return this.ignoreDesktopSyncScope
      ? permissions.filter((p) => p !== OAUTH_SCOPE_OLD_SYNC)
      : permissions;
  }

  // When the URL omits `scope=`, send empty so the server's
  // /oauth/authorization gate resolves it from `service=`. Bypasses
  // super.getPermissions() which would otherwise throw on empty scope.
  // Explicit URL scope still wins (parent path).
  override getNormalizedScope(): string {
    if (!this.data.scope) {
      return '';
    }
    return super.getNormalizedScope();
  }

  // When the URL omits `scope=`, any Firefox client sending keys_jwk wants
  // keys. When the user enters a password, the client wraps keysJwe and
  // sends it; the server then adds apps/oldsync to the resolved scope set.
  //
  // The redirectUri-vs-scope check that super._scopeRequestsKeys does
  // is skipped here — there is no URL scope to validate, and
  // OAuthNative clientIds are already gated by the
  // OAUTH_NATIVE_CLIENT_IDS allowlist on the auth-server side.
  protected override _scopeRequestsKeys(): boolean {
    if (this.data.scope) {
      return super._scopeRequestsKeys();
    }
    return (
      this.opts.scopedKeysEnabled &&
      this.data.keysJwk != null &&
      this.isFirefoxClient()
    );
  }

  getWebChannelServices(syncEngines?: SyncEngines) {
    if (this.isFirefoxClientServiceRelay()) {
      return { relay: {} };
    }
    if (this.isFirefoxClientServiceSmartWindow()) {
      return { smartwindow: {} };
    }
    if (this.isFirefoxClientServiceVpn()) {
      return { vpn: {} };
    }
    if (this.isFirefoxClientServiceMonitor()) {
      return { monitor: {} };
    }
    if (this.isDefaultSyncService()) {
      return { sync: syncEngines || {} };
    }
    return undefined;
  }

  getServiceName() {
    if (this.isDefaultSyncService()) {
      return Constants.RELIER_SYNC_SERVICE_NAME;
    }
    if (this.isFirefoxClientServiceRelay()) {
      return Constants.RELIER_FF_CLIENT_RELAY_SERVICE_NAME;
    }
    if (this.isFirefoxClientServiceSmartWindow()) {
      return Constants.RELIER_FF_CLIENT_SMART_WINDOW_SERVICE_NAME;
    }
    if (this.isFirefoxClientServiceVpn()) {
      return Constants.RELIER_FF_CLIENT_VPN_SERVICE_NAME;
    }
    if (this.isFirefoxClientServiceMonitor()) {
      return Constants.RELIER_FF_CLIENT_MONITOR_SERVICE_NAME;
    }
    // TODO: handle Thunderbird case better? FXA-10848
    return 'Firefox';
  }
}
