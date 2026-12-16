/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback, useState } from 'react';
import {
  Integration,
  isOAuthNativeIntegration,
  isProbablyFirefox,
  useSwitchIntegration,
} from '../../../models';
import firefox from '../../channels/firefox';
import { currentAccount, discardSessionToken } from '../../cache';

export type OAuthFlowRecoveryResult = {
  isRecovering: boolean;
  recoveryFailed: boolean;
  attemptOAuthFlowRecovery: () => Promise<{ success: boolean; error?: Error }>;
};

/**
 * Recovers from broken OAuth Native flows after page refresh or browser crash.
 * Uses Firefox webchannel to get fresh OAuth params and redirects to /signin.
 */
export function useOAuthFlowRecovery(
  integration: Integration
): OAuthFlowRecoveryResult {
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoveryFailed, setRecoveryFailed] = useState(false);
  const switchIntegration = useSwitchIntegration();

  const attemptOAuthFlowRecovery = useCallback(async () => {
    // Only attempt recovery for OAuth Native integrations (Firefox/Sync)
    if (!isOAuthNativeIntegration(integration) || !isProbablyFirefox()) {
      return { success: false };
    }

    setIsRecovering(true);
    setRecoveryFailed(false);

    try {
      // Get scopes from integration or use default Sync scopes
      let scopes: string[];
      try {
        scopes = integration.getPermissions();
      } catch (e) {
        scopes = ['profile', 'https://identity.mozilla.com/apps/oldsync'];
      }

      // Start a new OAuth flow in Firefox to get fresh params
      const tokenBeforeFlowBegin = currentAccount()?.sessionToken;
      const params = await firefox.fxaOAuthFlowBegin(scopes);
      if (!params) {
        setRecoveryFailed(true);
        return { success: false };
      }

      // Build redirect URL preserving existing flow/utm params
      const currentParams = new URLSearchParams(window.location.search);
      currentParams.set('client_id', params.client_id);
      currentParams.set('state', params.state);
      currentParams.set('scope', params.scope);
      currentParams.set('access_type', params.access_type || 'offline');
      currentParams.set('context', 'oauth_webchannel_v1');

      if (params.action) {
        currentParams.set('action', params.action);
      }
      if (params.code_challenge) {
        currentParams.set('code_challenge', params.code_challenge);
      }
      if (params.code_challenge_method) {
        currentParams.set(
          'code_challenge_method',
          params.code_challenge_method
        );
      }
      // The old key belongs to the abandoned flow; Firefox can't decrypt
      // Sync keys sent to it, so the code would be keyless.
      if (params.keys_jwk) {
        currentParams.set('keys_jwk', params.keys_jwk);
      } else {
        currentParams.delete('keys_jwk');
      }

      // Discard the current session token. We need to do this, otherwise the cached session will be used
      // and the UI will show an option to enter a password. This can lead to an infinite sign in loop.
      // Another tab may have stored a new token while Firefox replied.
      if (currentAccount()?.sessionToken === tokenBeforeFlowBegin) {
        discardSessionToken();
      }

      // Redirect to /signin - user will re-enter password
      switchIntegration(`/signin?${currentParams.toString()}`);

      return { success: true };
    } catch (error) {
      console.error('[useOAuthFlowRecovery] Error during recovery:', error);
      setRecoveryFailed(true);
      return { success: false, error: error as Error };
    } finally {
      setIsRecovering(false);
    }
  }, [integration, switchIntegration]);

  return {
    isRecovering,
    recoveryFailed,
    attemptOAuthFlowRecovery,
  };
}

export default useOAuthFlowRecovery;
