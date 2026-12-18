/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NavigateFunction, NavigateOptions } from 'react-router';
import type AuthClient from 'fxa-auth-client/browser';
import type { FtlMsgResolver } from 'fxa-react/lib/utils';
import type { hardNavigate } from 'fxa-react/lib/utils';
import type { AuthUiError } from '../auth-errors/auth-errors';
import type {
  FxALoginRequest,
  SyncEngines,
  firefox,
} from '../channels/firefox';
import GleanMetrics from '../glean';
import type {
  FinishOAuthFlowHandler,
  FinishOAuthFlowHandlerResult,
} from '../oauth/hooks';
import type { AlertBarInfo, Integration } from '../../models';
import type { AuthEffect, AuthSecrets, EffectResult } from './types';

export interface EffectEnv {
  navigate: NavigateFunction;
  navigateWithQuery: (to: string, options?: NavigateOptions) => void;
  hardNavigate: typeof hardNavigate;
  finishOAuthFlowHandler: FinishOAuthFlowHandler;
  firefox: Pick<typeof firefox, 'fxaLogin' | 'fxaOAuthLogin'>;
  authClient: Pick<AuthClient, 'sessionResendVerifyCode'>;
  alertBar: Pick<AlertBarInfo, 'success'>;
  ftlMsgResolver: Pick<FtlMsgResolver, 'getMsg'>;
  integration: Pick<Integration, 'getWebChannelServices'>;
}

/** The secret keys the built-in effects read. RESOLVE_OAUTH writes `oauth`. */
interface EffectSecrets {
  uid?: string;
  sessionToken?: string;
  keyFetchToken?: string;
  unwrapBKey?: string;
  kB?: string;
  fxaLogin?: FxALoginRequest;
  syncEngines?: SyncEngines;
  oauth?: FinishOAuthFlowHandlerResult;
}

async function runEffect(
  effect: AuthEffect,
  secrets: EffectSecrets,
  env: EffectEnv
): Promise<EffectResult> {
  switch (effect.type) {
    case 'NAVIGATE': {
      const options = { state: effect.state, replace: effect.replace };
      if (effect.withQuery) {
        env.navigateWithQuery(effect.to, options);
      } else {
        env.navigate(effect.to, options);
      }
      return {};
    }
    case 'HARD_NAVIGATE':
      env.hardNavigate(effect.to, effect.params, undefined, effect.replace);
      return {};
    case 'FXA_LOGIN':
      env.firefox.fxaLogin(secrets.fxaLogin!);
      return {};
    case 'RESOLVE_OAUTH': {
      const result = await env.finishOAuthFlowHandler(
        secrets.uid!,
        secrets.sessionToken!,
        secrets.keyFetchToken,
        secrets.unwrapBKey,
        secrets.kB
      );
      // FXA_OAUTH_LOGIN and LOG_LOGIN_ERROR read the result in the next round.
      secrets.oauth = result;
      if (result.error) {
        return {
          followUp: { type: 'OAUTH_FAILED', errno: result.error.errno },
        };
      }
      const { redirect, code, state } = result;
      return { followUp: { type: 'OAUTH_RESOLVED', redirect, code, state } };
    }
    case 'FXA_OAUTH_LOGIN': {
      const oauth = secrets.oauth!;
      if (oauth.error) throw oauth.error;
      const { code, redirect, state, scope } = oauth;
      env.firefox.fxaOAuthLogin({
        action: effect.action,
        code,
        redirect,
        state,
        scope,
        services: env.integration.getWebChannelServices(),
        ...(effect.withSyncEngines && {
          declinedSyncEngines: secrets.syncEngines?.declinedEngines,
          offeredSyncEngines: secrets.syncEngines?.offeredEngines,
        }),
      });
      return {};
    }
    case 'RESEND_VERIFY_CODE':
      await env.authClient.sessionResendVerifyCode(secrets.sessionToken!);
      return {};
    case 'LOG_LOGIN_ERROR':
      GleanMetrics.login.error({
        event: { reason: secrets.oauth?.error?.message },
      });
      return {};
    case 'ALERT_SUCCESS':
      env.alertBar.success(
        env.ftlMsgResolver.getMsg(effect.ftlId, effect.fallback)
      );
      return {};
  }
}

/** Runs the effects in order. Stops at the first error or follow-up event. */
export async function runEffects(
  effects: AuthEffect[],
  secrets: AuthSecrets,
  env: EffectEnv
): Promise<EffectResult> {
  for (const effect of effects) {
    let result: EffectResult;
    try {
      result = await runEffect(effect, secrets as EffectSecrets, env);
    } catch (error) {
      // Only auth errors are results; anything else is a bug and must surface.
      if (typeof (error as AuthUiError)?.errno !== 'number') throw error;
      return { error: error as AuthUiError };
    }
    if (result.error || result.followUp) {
      return result;
    }
  }
  return {};
}
