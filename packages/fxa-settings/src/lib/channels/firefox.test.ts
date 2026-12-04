/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Constants } from '../constants';
import {
  firefox,
  Firefox,
  FirefoxCommand,
  buildSyncOAuthSearch,
  canPairFromBrowser,
  DEFAULT_SEND_TIMEOUT_LENGTH_MS,
  FxAOAuthFlowBeginResponse,
  FxAStatusResponse,
  PAIR_OAUTH_TIMEOUT_MS,
  PairOAuthFinishState,
  PairOAuthStartState,
  SignedInUser,
} from './firefox';

describe('Firefox pairing WebChannel methods', () => {
  let sendSpy: jest.SpyInstance;
  const originalRAF = window.requestAnimationFrame;

  beforeEach(() => {
    sendSpy = jest.spyOn(firefox, 'send').mockImplementation(() => {});
    // Make requestAnimationFrame invoke the callback synchronously so
    // the send() call inside sendPairingCommand is visible immediately.
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    };
  });

  afterEach(() => {
    sendSpy.mockRestore();
    window.requestAnimationFrame = originalRAF;
  });

  it('pairAuthorize sends PairAuthorize command', () => {
    firefox.pairAuthorize('chan-123');
    expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.PairAuthorize, {
      channel_id: 'chan-123',
    });
  });

  it('pairDecline sends PairDecline command', () => {
    firefox.pairDecline('chan-123');
    expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.PairDecline, {
      channel_id: 'chan-123',
    });
  });

  it('pairComplete sends PairComplete command', () => {
    firefox.pairComplete('chan-123');
    expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.PairComplete, {
      channel_id: 'chan-123',
    });
  });

  it('pairHeartbeat resolves when response event fires', async () => {
    const promise = firefox.pairHeartbeat('chan-123');
    firefox.dispatchEvent(
      new CustomEvent(FirefoxCommand.PairHeartbeat, {
        detail: { suppAuthorized: true },
      })
    );
    const result = await promise;
    expect(result).toEqual({ suppAuthorized: true });
  });

  it('pairSupplicantMetadata resolves when response event fires', async () => {
    const promise = firefox.pairSupplicantMetadata('chan-123');
    firefox.dispatchEvent(
      new CustomEvent(FirefoxCommand.PairSupplicantMetadata, {
        detail: { ua: 'Mozilla/5.0', city: 'Portland' },
      })
    );
    const result = await promise;
    expect(result).toEqual({ ua: 'Mozilla/5.0', city: 'Portland' });
  });
});

describe('buildSyncOAuthSearch', () => {
  const MOCK_CODE_VERIFIER = 'au3dqDz2dOB0_vSikXCUf4S8Gc-37dL-F7sGxtxpR3R';

  // Mirrors a real fxa_oauth_flow_begin response. Firefox derives the challenge
  // from a verifier it keeps in the parent process, so a verifier is never part
  // of this payload.
  const OAUTH_PARAMS: FxAOAuthFlowBeginResponse = {
    action: 'email',
    response_type: 'code',
    access_type: 'offline',
    scope: 'profile https://identity.mozilla.com/apps/oldsync',
    client_id: '5882386c6d801776',
    state: 'PFYyaGZuNlZ4TGpQdw',
    code_challenge: 'BVfwwa_Z33Jhs-GUd62k0d6NIBqXfEjT0dHMseOOtgo',
    code_challenge_method: 'S256',
    keys_jwk: 'eyJjcnYiOiJQLTI1NiIsImt0eSI6IkVDIn0',
  };

  it('forwards only the allowlisted OAuth params, so no code_verifier reaches /authorization', () => {
    // The extra fields matter: with a payload of allowlisted keys only, this
    // would still pass if the allowlist were replaced by a spread. The response
    // type has no verifier field, but the payload crosses a trust boundary and
    // TypeScript is erased, so a compromised Firefox could put one on the wire.
    const search = buildSyncOAuthSearch({
      ...OAUTH_PARAMS,
      code_verifier: MOCK_CODE_VERIFIER,
      sessionToken: 'deadbeef',
      unexpected: 'whatever',
    } as FxAOAuthFlowBeginResponse);

    expect([...search.keys()].sort()).toEqual([
      'access_type',
      'action',
      'client_id',
      'code_challenge',
      'code_challenge_method',
      'context',
      'keys_jwk',
      'response_type',
      'scope',
      'service',
      'state',
    ]);
    expect(search.get('code_challenge')).toBe(OAUTH_PARAMS.code_challenge);
    expect(search.toString()).not.toContain(MOCK_CODE_VERIFIER);
  });
});

describe('canPairFromBrowser', () => {
  const SIGNED_IN_USER: SignedInUser = {
    uid: 'sync-uid',
    email: 'sync@example.com',
    sessionToken: 'token',
    verified: true,
  };

  it.each([
    ['no signedInUser', undefined],
    ['no sessionToken', { ...SIGNED_IN_USER, sessionToken: undefined }],
    ['an unverified session', { ...SIGNED_IN_USER, verified: false }],
    ['hasSyncKey false', { ...SIGNED_IN_USER, hasSyncKey: false }],
  ])('is false with %s', (_, user) => {
    expect(canPairFromBrowser(user)).toBe(false);
  });

  it.each([
    ['hasSyncKey true', { ...SIGNED_IN_USER, hasSyncKey: true }],
    ['hasSyncKey undefined (Firefox predating the field)', SIGNED_IN_USER],
  ])('is true for a verified session with %s', (_, user) => {
    expect(canPairFromBrowser(user)).toBe(true);
  });
});

describe('Firefox pairing OAuth WebChannel methods', () => {
  const SEND_TIMEOUT_MS = DEFAULT_SEND_TIMEOUT_LENGTH_MS;
  const START_TIMEOUT_MS = PAIR_OAUTH_TIMEOUT_MS;
  const FINISH_TIMEOUT_MS = PAIR_OAUTH_TIMEOUT_MS;

  const MOCK_START_RESPONSE: PairOAuthStartState = {
    state: 'mock-oauth-state',
    scope: 'profile https://identity.mozilla.com/apps/oldsync',
    code_challenge: 'mock-code-challenge',
    code_challenge_method: 'mock-code-challenge-method',
    keys_jwk: 'mock-keys-jwk',
  };

  const MOCK_FINISH_REQUEST = {
    client_id: '5882386c6d801776',
    state: 'mock-oauth-state',
    scope: 'profile',
    code_challenge: 'mock-code-challenge',
    code_challenge_method: 'mock-code-challenge-method',
    keys_jwk: 'mock-keys-jwk',
  };

  const MOCK_FINISH_RESPONSE: PairOAuthFinishState = {
    state: 'mock-oauth-state',
    code: 'mock-oauth-code',
  };

  // These use their own Firefox instance rather than the exported singleton so
  // a listener left over from one case can never settle a promise in another.
  let ff: Firefox;
  let sendSpy: jest.SpyInstance;
  const originalRAF = window.requestAnimationFrame;

  beforeEach(() => {
    jest.useFakeTimers();
    ff = new Firefox();
    sendSpy = jest.spyOn(ff, 'send').mockImplementation(() => {});
    // Silence the debug/warn logging these commands emit.
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    // Invoke requestAnimationFrame synchronously so the send() call inside
    // _executeCommandWithResponse is visible immediately.
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    };
  });

  afterEach(() => {
    jest.restoreAllMocks();
    window.requestAnimationFrame = originalRAF;
    jest.useRealTimers();
  });

  describe('pairOauthStart', () => {
    it('sends the default sync scopes when none are provided', async () => {
      const promise = ff.pairOauthStart({});
      expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.PairOauthStart, {
        scopes: [
          Constants.OAUTH_OLDSYNC_SCOPE,
          Constants.OAUTH_TRUSTED_PROFILE_SCOPE,
        ],
      });

      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthStart, {
          detail: MOCK_START_RESPONSE,
        })
      );
      await promise;
    });

    it('sends the provided scopes instead of the defaults', async () => {
      const promise = ff.pairOauthStart({ scopes: ['profile:email'] });
      expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.PairOauthStart, {
        scopes: ['profile:email'],
      });

      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthStart, {
          detail: MOCK_START_RESPONSE,
        })
      );
      await promise;
    });

    it('sends an empty scope list without substituting the defaults', async () => {
      const promise = ff.pairOauthStart({ scopes: [] });
      expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.PairOauthStart, {
        scopes: [],
      });

      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthStart, {
          detail: MOCK_START_RESPONSE,
        })
      );
      await promise;
    });

    it('resolves with the oauth start state from the response event', async () => {
      const promise = ff.pairOauthStart({});
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthStart, {
          detail: MOCK_START_RESPONSE,
        })
      );
      await expect(promise).resolves.toEqual(MOCK_START_RESPONSE);
    });

    it.each([
      { field: 'state', message: 'missing state from event.details' },
      { field: 'scope', message: 'missing scope from event.details' },
      {
        field: 'code_challenge',
        message: 'missing code_challenge from event.details',
      },
      { field: 'keys_jwk', message: 'missing keys_jwk from event.details' },
    ])(
      'rejects when the response is missing $field',
      async ({ field, message }) => {
        const promise = ff.pairOauthStart({});
        const detail: Record<string, string> = { ...MOCK_START_RESPONSE };
        delete detail[field];
        ff.dispatchEvent(
          new CustomEvent(FirefoxCommand.PairOauthStart, { detail })
        );
        await expect(promise).rejects.toThrow(
          `${FirefoxCommand.PairOauthStart} ${message}`
        );
      }
    );

    it('resolves undefined when the browser does not respond', async () => {
      const promise = ff.pairOauthStart({});
      jest.advanceTimersByTime(START_TIMEOUT_MS);
      await expect(promise).resolves.toBeUndefined();
    });

    // A cold mobile start fetches config before it can mint params; 500 ms cut that off.
    it('does not resolve before the timeout elapses', async () => {
      const onSettled = jest.fn();
      ff.pairOauthStart({}).then(onSettled);

      await jest.advanceTimersByTimeAsync(START_TIMEOUT_MS - 1);
      expect(onSettled).not.toHaveBeenCalled();

      await jest.advanceTimersByTimeAsync(1);
      expect(onSettled).toHaveBeenCalledWith(undefined);
    });
  });

  describe('pairOauthFinish', () => {
    it('sends the PairOauthFinish command with the given message', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      expect(sendSpy).toHaveBeenCalledWith(
        FirefoxCommand.PairOauthFinish,
        MOCK_FINISH_REQUEST
      );

      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthFinish, {
          detail: MOCK_FINISH_RESPONSE,
        })
      );
      await promise;
    });

    it('resolves with the code and state from the response event', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthFinish, {
          detail: MOCK_FINISH_RESPONSE,
        })
      );
      await expect(promise).resolves.toEqual(MOCK_FINISH_RESPONSE);
    });

    it.each([
      { field: 'code', message: 'missing code from event.details' },
      { field: 'state', message: 'missing state from event.details' },
    ])(
      'rejects when the response is missing $field',
      async ({ field, message }) => {
        const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
        const detail: Record<string, string> = { ...MOCK_FINISH_RESPONSE };
        delete detail[field];
        ff.dispatchEvent(
          new CustomEvent(FirefoxCommand.PairOauthFinish, { detail })
        );
        await expect(promise).rejects.toThrow(
          `${FirefoxCommand.PairOauthFinish} ${message}`
        );
      }
    );

    // The state we sent is the only one we are willing to finish on: a response
    // carrying a different state is a different flow's, so the code it comes
    // with must not be redeemed.
    it('rejects when the response state does not match the requested state', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthFinish, {
          detail: { ...MOCK_FINISH_RESPONSE, state: 'other-flow-state' },
        })
      );
      await expect(promise).rejects.toThrow(
        `${FirefoxCommand.PairOauthFinish} invalid state!`
      );
    });

    // Firefox answers a command it could not handle with an error reply in
    // place of the response.
    it('rejects with the browser error when Firefox fails the command', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.Error, {
          detail: {
            message: 'Error: UNKNOWN_ERROR',
            command: FirefoxCommand.PairOauthFinish,
          },
        })
      );
      await expect(promise).rejects.toThrow('Error: UNKNOWN_ERROR');
    });

    it('keeps waiting when the browser error belongs to another command', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.Error, {
          detail: {
            message: 'Error: UNKNOWN_ERROR',
            command: FirefoxCommand.FxAStatus,
          },
        })
      );
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthFinish, {
          detail: MOCK_FINISH_RESPONSE,
        })
      );
      await expect(promise).resolves.toEqual(MOCK_FINISH_RESPONSE);
    });

    it('stops listening for browser errors once the request times out', async () => {
      const removeSpy = jest.spyOn(ff, 'removeEventListener');
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      jest.advanceTimersByTime(FINISH_TIMEOUT_MS);
      await promise;

      expect(removeSpy).toHaveBeenCalledWith(
        FirefoxCommand.Error,
        expect.any(Function)
      );
    });

    it('resolves undefined when the browser does not respond', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      jest.advanceTimersByTime(FINISH_TIMEOUT_MS);
      await expect(promise).resolves.toBeUndefined();
    });

    it('removes its response listener when the request times out', async () => {
      const removeSpy = jest.spyOn(ff, 'removeEventListener');
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      jest.advanceTimersByTime(FINISH_TIMEOUT_MS);
      await promise;

      expect(removeSpy).toHaveBeenCalledWith(
        FirefoxCommand.PairOauthFinish,
        expect.any(Function)
      );
    });

    it('clears the timeout once the browser responds', async () => {
      const promise = ff.pairOauthFinish(MOCK_FINISH_REQUEST);
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.PairOauthFinish, {
          detail: MOCK_FINISH_RESPONSE,
        })
      );
      await promise;

      jest.advanceTimersByTime(SEND_TIMEOUT_MS);
    });
  });
});

describe('Firefox fxaStatus', () => {
  // Keep in sync with FXA_STATUS_ATTEMPTS/FXA_STATUS_TIMEOUT_MS in firefox.ts
  // (not exported).
  const ATTEMPTS = 3;
  const TIMEOUT_MS = 1_000;

  const MOCK_REQUEST = {
    context: Constants.OAUTH_CONTEXT,
    isPairing: true,
    service: Constants.SYNC_SERVICE,
  };

  const MOCK_RESPONSE: FxAStatusResponse = {
    capabilities: {
      engines: ['bookmarks'],
      multiService: true,
      pairing: true,
      pairingVersion: 2,
    },
  };

  // Own instance so a listener left over from one case cannot settle another's
  // promise.
  let ff: Firefox;
  let sendSpy: jest.SpyInstance;
  const originalRAF = window.requestAnimationFrame;

  beforeEach(() => {
    jest.useFakeTimers();
    ff = new Firefox();
    sendSpy = jest.spyOn(ff, 'send').mockImplementation(() => {});
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    };
  });

  afterEach(() => {
    jest.restoreAllMocks();
    window.requestAnimationFrame = originalRAF;
    jest.useRealTimers();
  });

  it('resolves with the status from the response event', async () => {
    const promise = ff.fxaStatus(MOCK_REQUEST);
    expect(sendSpy).toHaveBeenCalledWith(
      FirefoxCommand.FxAStatus,
      MOCK_REQUEST
    );

    ff.dispatchEvent(
      new CustomEvent(FirefoxCommand.FxAStatus, { detail: MOCK_RESPONSE })
    );

    await expect(promise).resolves.toEqual(MOCK_RESPONSE);
    expect(sendSpy).toHaveBeenCalledTimes(1);
  });

  // Firefox for Android binds its web channel handler per tab and routinely
  // drops the first fxa_status. Resending is what takes that from a hang to a
  // successful pairing.
  it('resends and resolves when the first message is dropped', async () => {
    const promise = ff.fxaStatus(MOCK_REQUEST);
    await jest.advanceTimersByTimeAsync(TIMEOUT_MS);
    expect(sendSpy).toHaveBeenCalledTimes(2);

    ff.dispatchEvent(
      new CustomEvent(FirefoxCommand.FxAStatus, { detail: MOCK_RESPONSE })
    );

    await expect(promise).resolves.toEqual(MOCK_RESPONSE);
  });

  it('resolves undefined once the attempts are exhausted', async () => {
    const promise = ff.fxaStatus(MOCK_REQUEST);
    await jest.advanceTimersByTimeAsync(TIMEOUT_MS * ATTEMPTS);

    await expect(promise).resolves.toBeUndefined();
    expect(sendSpy).toHaveBeenCalledTimes(ATTEMPTS);
  });

  // useFxAStatus awaits this with no catch, so a rejection would leave the
  // page on its spinner. An error reply is treated as a missed answer instead.
  it('resolves undefined when the browser answers fxa_status with an error', async () => {
    const promise = ff.fxaStatus(MOCK_REQUEST);
    for (let i = 0; i < ATTEMPTS; i++) {
      ff.dispatchEvent(
        new CustomEvent(FirefoxCommand.Error, {
          detail: { message: 'boom', command: FirefoxCommand.FxAStatus },
        })
      );
      await jest.advanceTimersByTimeAsync(0);
    }

    await expect(promise).resolves.toBeUndefined();
    expect(sendSpy).toHaveBeenCalledTimes(ATTEMPTS);
  });

  it('stops resending once the browser has answered', async () => {
    const promise = ff.fxaStatus(MOCK_REQUEST);
    ff.dispatchEvent(
      new CustomEvent(FirefoxCommand.FxAStatus, { detail: MOCK_RESPONSE })
    );
    await promise;

    await jest.advanceTimersByTimeAsync(TIMEOUT_MS * ATTEMPTS);
    expect(sendSpy).toHaveBeenCalledTimes(1);
  });

  // Firefox pauses animation frames in a hidden tab, so a /pair opened in the
  // background sends nothing until it is shown. Counting that time against the
  // attempts would read the hidden tab as a browser that never answers.
  it('does not start the clock before the frame that sends the message', async () => {
    let sendFrame: FrameRequestCallback | undefined;
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      sendFrame = cb;
      return 0;
    };
    const onSettled = jest.fn();
    ff.fxaStatus(MOCK_REQUEST).then(onSettled);

    await jest.advanceTimersByTimeAsync(TIMEOUT_MS * ATTEMPTS);
    expect(sendSpy).not.toHaveBeenCalled();
    expect(onSettled).not.toHaveBeenCalled();

    sendFrame!(0);
    expect(sendSpy).toHaveBeenCalledTimes(1);
    ff.dispatchEvent(
      new CustomEvent(FirefoxCommand.FxAStatus, { detail: MOCK_RESPONSE })
    );
    await jest.advanceTimersByTimeAsync(0);

    expect(onSettled).toHaveBeenCalledWith(MOCK_RESPONSE);
  });
});

// The browser's own word is the only way to tell Firefox for Android in
// desktop mode from a desktop: it leaves `pairing` out of its capabilities.
describe('Firefox fxa_status answer', () => {
  const answerFxaStatus = (capabilities: Record<string, unknown>) =>
    window.dispatchEvent(
      new CustomEvent('WebChannelMessageToContent', {
        detail: {
          id: 'account_updates',
          message: {
            command: FirefoxCommand.FxAStatus,
            data: { capabilities, signedInUser: null },
          },
        },
      })
    );

  it('is undefined before the browser answers fxa_status', () => {
    expect(new Firefox().canApprovePairing).toBeUndefined();
  });

  it('is true when fxa_status reports the pairing capability', () => {
    const ff = new Firefox();
    answerFxaStatus({ engines: [], pairing: true, pairingVersion: 2 });
    expect(ff.canApprovePairing).toBe(true);
  });

  it('is false when fxa_status leaves the pairing capability out', () => {
    const ff = new Firefox();
    answerFxaStatus({ engines: [], pairingVersion: 2 });
    expect(ff.canApprovePairing).toBe(false);
  });

  it('keeps the latest fxa_status answer without the signed-in user', () => {
    const ff = new Firefox();
    answerFxaStatus({ engines: ['tabs'] });
    expect(ff.latestFxaStatus).toEqual({
      clientId: undefined,
      capabilities: { engines: ['tabs'] },
    });
  });
});

describe('Firefox requestSignedInUser', () => {
  const MOCK_SIGNED_IN_USER: SignedInUser = {
    email: 'user@example.com',
    sessionToken: 'a'.repeat(64),
    uid: 'f9416ce3703e4916a4cd6b1e665a3f1a',
    verified: true,
  };

  let ff: Firefox;
  let sendSpy: jest.SpyInstance;
  const originalRAF = window.requestAnimationFrame;

  beforeEach(() => {
    jest.useFakeTimers();
    ff = new Firefox();
    sendSpy = jest.spyOn(ff, 'send').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    };
  });

  afterEach(() => {
    jest.restoreAllMocks();
    window.requestAnimationFrame = originalRAF;
    jest.useRealTimers();
  });

  const request = () =>
    ff.requestSignedInUser(
      Constants.OAUTH_CONTEXT,
      true,
      Constants.SYNC_SERVICE
    );

  it('resolves with the signed in user from the fxa_status response', async () => {
    const promise = request();
    expect(sendSpy).toHaveBeenCalledWith(FirefoxCommand.FxAStatus, {
      context: Constants.OAUTH_CONTEXT,
      isPairing: true,
      service: Constants.SYNC_SERVICE,
    });

    ff.dispatchEvent(
      new CustomEvent(FirefoxCommand.FxAStatus, {
        detail: { signedInUser: MOCK_SIGNED_IN_USER },
      })
    );

    await expect(promise).resolves.toEqual(MOCK_SIGNED_IN_USER);
  });

  it('resolves undefined and stops listening once the timeout passes', async () => {
    const removeSpy = jest.spyOn(ff, 'removeEventListener');
    const promise = request();

    await jest.advanceTimersByTimeAsync(DEFAULT_SEND_TIMEOUT_LENGTH_MS);

    await expect(promise).resolves.toBeUndefined();
    expect(removeSpy).toHaveBeenCalledWith(
      FirefoxCommand.FxAStatus,
      expect.any(Function)
    );
  });

  it('does not start the clock before the frame that sends the message', async () => {
    let sendFrame: FrameRequestCallback | undefined;
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      sendFrame = cb;
      return 0;
    };
    const onSettled = jest.fn();
    request().then(onSettled);

    await jest.advanceTimersByTimeAsync(DEFAULT_SEND_TIMEOUT_LENGTH_MS * 2);
    expect(sendSpy).not.toHaveBeenCalled();
    expect(onSettled).not.toHaveBeenCalled();

    sendFrame!(0);
    ff.dispatchEvent(
      new CustomEvent(FirefoxCommand.FxAStatus, {
        detail: { signedInUser: MOCK_SIGNED_IN_USER },
      })
    );
    await jest.advanceTimersByTimeAsync(0);

    expect(onSettled).toHaveBeenCalledWith(MOCK_SIGNED_IN_USER);
  });
});
