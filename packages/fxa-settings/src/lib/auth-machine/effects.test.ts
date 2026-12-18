/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import GleanMetrics from '../glean';
import { AuthUiErrors } from '../auth-errors/auth-errors';
import { EffectEnv, runEffects } from './effects';
import type { AuthSecrets } from './types';

jest.mock('../glean', () => ({
  __esModule: true,
  default: { login: { error: jest.fn() } },
}));

const services = { sync: {} };
const oauthSuccess = {
  redirect: 'https://rp.example.com/?code=c',
  code: 'c',
  state: 's',
  scope: 'profile',
  error: undefined,
};

// jest.Mocked is shallow, so nested env objects need their own mapping.
type MockEnv = {
  [K in keyof EffectEnv]: EffectEnv[K] extends (...args: any[]) => any
    ? jest.MockedFunction<EffectEnv[K]>
    : jest.Mocked<EffectEnv[K]>;
};

function createEnv(): MockEnv {
  return {
    navigate: jest.fn(),
    navigateWithQuery: jest.fn(),
    hardNavigate: jest.fn(),
    finishOAuthFlowHandler: jest.fn().mockResolvedValue(oauthSuccess),
    firefox: { fxaLogin: jest.fn(), fxaOAuthLogin: jest.fn() },
    authClient: { sessionResendVerifyCode: jest.fn().mockResolvedValue({}) },
    alertBar: { success: jest.fn() },
    ftlMsgResolver: { getMsg: jest.fn((_id, fallback) => fallback) },
    integration: { getWebChannelServices: jest.fn(() => services) },
  } as unknown as MockEnv;
}

describe('runEffects', () => {
  let env: MockEnv;
  beforeEach(() => {
    jest.clearAllMocks();
    env = createEnv();
  });

  it('runs effects in order', async () => {
    const calls: string[] = [];
    env.navigate.mockImplementation(() => {
      calls.push('navigate');
    });
    env.alertBar.success.mockImplementation(() => {
      calls.push('alert');
    });

    const result = await runEffects(
      [
        { type: 'ALERT_SUCCESS', ftlId: 'id', fallback: 'Done' },
        { type: 'NAVIGATE', to: '/settings' },
      ],
      {},
      env
    );

    expect(result).toEqual({});
    expect(calls).toEqual(['alert', 'navigate']);
  });

  it('stops at the first error and returns it', async () => {
    const error = AuthUiErrors.UNEXPECTED_ERROR;
    env.authClient.sessionResendVerifyCode.mockRejectedValue(error);

    const result = await runEffects(
      [{ type: 'RESEND_VERIFY_CODE' }, { type: 'NAVIGATE', to: '/next' }],
      { sessionToken: 'st' },
      env
    );

    expect(result).toEqual({ error });
    expect(env.navigate).not.toHaveBeenCalled();
  });

  it('rethrows an error that is not an auth error', async () => {
    env.navigate.mockImplementation(() => {
      throw new TypeError('bug');
    });

    await expect(
      runEffects([{ type: 'NAVIGATE', to: '/next' }], {}, env)
    ).rejects.toThrow('bug');
  });

  it('NAVIGATE uses navigate, or navigateWithQuery with withQuery', async () => {
    await runEffects(
      [
        { type: 'NAVIGATE', to: '/a', state: { x: 1 }, replace: true },
        { type: 'NAVIGATE', to: '/b', withQuery: true },
      ],
      {},
      env
    );

    expect(env.navigate).toHaveBeenCalledWith('/a', {
      state: { x: 1 },
      replace: true,
    });
    expect(env.navigateWithQuery).toHaveBeenCalledWith('/b', {
      state: undefined,
      replace: undefined,
    });
  });

  it('HARD_NAVIGATE calls hardNavigate', async () => {
    await runEffects(
      [
        {
          type: 'HARD_NAVIGATE',
          to: '/pair',
          params: { a: 'b' },
          replace: true,
        },
      ],
      {},
      env
    );

    expect(env.hardNavigate).toHaveBeenCalledWith(
      '/pair',
      { a: 'b' },
      undefined,
      true
    );
  });

  it('FXA_LOGIN sends the fxaLogin payload from secrets', async () => {
    const fxaLogin = {
      email: 'user@example.com',
      sessionToken: 'st',
      uid: 'uid',
      verified: true,
    };

    await runEffects([{ type: 'FXA_LOGIN' }], { fxaLogin }, env);

    expect(env.firefox.fxaLogin).toHaveBeenCalledWith(fxaLogin);
  });

  it('RESOLVE_OAUTH returns OAUTH_RESOLVED and keeps the result in secrets', async () => {
    const secrets: AuthSecrets = {
      uid: 'uid',
      sessionToken: 'st',
      keyFetchToken: 'kft',
      unwrapBKey: 'ubk',
    };

    const result = await runEffects(
      [{ type: 'RESOLVE_OAUTH' }, { type: 'NAVIGATE', to: '/next' }],
      secrets,
      env
    );

    expect(env.finishOAuthFlowHandler).toHaveBeenCalledWith(
      'uid',
      'st',
      'kft',
      'ubk',
      undefined
    );
    expect(result).toEqual({
      followUp: {
        type: 'OAUTH_RESOLVED',
        redirect: oauthSuccess.redirect,
        code: 'c',
        state: 's',
      },
    });
    expect(secrets.oauth).toBe(oauthSuccess);
    expect(env.navigate).not.toHaveBeenCalled();
  });

  it('RESOLVE_OAUTH returns OAUTH_FAILED with the errno', async () => {
    const error = {
      errno: AuthUiErrors.TOTP_REQUIRED.errno!,
      message: AuthUiErrors.TOTP_REQUIRED.message,
    };
    env.finishOAuthFlowHandler.mockResolvedValue({
      error,
      redirect: undefined,
      code: undefined,
      state: undefined,
      scope: undefined,
    });

    const result = await runEffects(
      [{ type: 'RESOLVE_OAUTH' }],
      { uid: 'uid', sessionToken: 'st' },
      env
    );

    expect(result).toEqual({
      followUp: { type: 'OAUTH_FAILED', errno: error.errno },
    });
  });

  it('FXA_OAUTH_LOGIN sends the OAuth result, with sync engines when asked', async () => {
    const syncEngines = {
      offeredEngines: ['tabs'],
      declinedEngines: ['history'],
    };

    await runEffects(
      [
        { type: 'FXA_OAUTH_LOGIN', action: 'signin' },
        { type: 'FXA_OAUTH_LOGIN', action: 'signup', withSyncEngines: true },
      ],
      { oauth: oauthSuccess, syncEngines },
      env
    );

    const base = {
      code: 'c',
      redirect: oauthSuccess.redirect,
      state: 's',
      scope: 'profile',
      services,
    };
    expect(env.firefox.fxaOAuthLogin).toHaveBeenNthCalledWith(1, {
      ...base,
      action: 'signin',
    });
    expect(env.firefox.fxaOAuthLogin).toHaveBeenNthCalledWith(2, {
      ...base,
      action: 'signup',
      offeredSyncEngines: ['tabs'],
      declinedSyncEngines: ['history'],
    });
  });

  it('RESEND_VERIFY_CODE resends the code for the session', async () => {
    await runEffects(
      [{ type: 'RESEND_VERIFY_CODE' }],
      { sessionToken: 'st' },
      env
    );

    expect(env.authClient.sessionResendVerifyCode).toHaveBeenCalledWith('st');
  });

  it('LOG_LOGIN_ERROR logs the OAuth error message', async () => {
    const error = AuthUiErrors.UNVERIFIED_SESSION;

    await runEffects([{ type: 'LOG_LOGIN_ERROR' }], { oauth: { error } }, env);

    expect(GleanMetrics.login.error).toHaveBeenCalledWith({
      event: { reason: error.message },
    });
  });

  it('ALERT_SUCCESS shows the localized message', async () => {
    await runEffects(
      [{ type: 'ALERT_SUCCESS', ftlId: 'some-id', fallback: 'Done' }],
      {},
      env
    );

    expect(env.ftlMsgResolver.getMsg).toHaveBeenCalledWith('some-id', 'Done');
    expect(env.alertBar.success).toHaveBeenCalledWith('Done');
  });
});
