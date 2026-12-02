/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  buildPairingDownloadUrl,
  constructHrefWithUtm,
  deepMerge,
  detectV2PairingType,
  isFirefoxDesktopFromFxaStatus,
  formatRecoveryKey,
  formatSecret,
  isBase32Crockford,
  isIosSafari,
  isMacOS,
  getBrowserFamily,
  isMobileDevice,
  isMobileOrTabletDevice,
  isValidCmsUrl,
  isSendTabEntrypoint,
  navigateWithQuery,
  navigateWithQueryHelper,
  once,
  registerNavigate,
  resetOnce,
  searchParam,
  searchParams,
  toGenericOSName,
} from './utilities';
import { MAC_FIREFOX_UA, WINDOWS_FIREFOX_UA } from './test-utils';
import { SEND_TAB_ENTRYPOINTS } from '../constants';
import { Constants } from './constants';
import { mockUseFxAStatus } from './hooks/useFxAStatus/mocks';
import { OAuthNativeClients } from '@fxa/accounts/oauth';

describe('deepMerge', () => {
  it('recursively merges multiple objects', () => {
    const objectOne = {
      value1: 'a',
      // replaced in objectTwo
      value2: 'b',
    };
    const objectTwo = {
      // replaces value in objectOne
      value2: 'c',
      value3: {
        nested1: {
          // replaced in objectThree
          nested2: 'd',
        },
      },
    };
    const objectThree = {
      value3: {
        nested1: {
          // replaces value in objectTwo
          nested2: 'f',
        },
        // added to value in objectTwo
        nested3: 'g',
      },
      value4: 'h',
    };

    const mergedObject = deepMerge(objectOne, objectTwo, objectThree);

    expect(mergedObject).toStrictEqual({
      value1: 'a',
      value2: 'c',
      value3: {
        nested1: {
          nested2: 'f',
        },
        nested3: 'g',
      },
      value4: 'h',
    });
  });
});

describe('searchParam', () => {
  it('returns a parameter from window.location.search, if it exists', () => {
    expect(searchParam('color', '?color=green')).toStrictEqual('green');
  });

  it('returns empty if parameter is empty', () => {
    expect(searchParam('color', '?color=')).toStrictEqual('');
  });

  it('returns empty if parameter is a space', () => {
    expect(searchParam('color', '?color= ')).toStrictEqual('');
  });

  it('returns undefined if parameter does not exist', () => {
    expect(searchParam('animal', '?color=green')).toBeUndefined();
  });
});

describe('searchParams', () => {
  const search = `?color=green&email=${encodeURIComponent(
    'testuser@testuser.com'
  )}#color=brown&email=${encodeURIComponent('hash@testuser.com')}`;

  it('converts search string to an object, returns all key/value pairs if no allowlist specified', () => {
    const params = searchParams(search);
    expect(params.color).toStrictEqual('green');
    expect(params.email).toStrictEqual('testuser@testuser.com');
  });

  it('returns only items in allow list of one is specified', () => {
    const params = searchParams(search, ['color', 'notDefined']);
    expect(params.color).toStrictEqual('green');
    expect('email' in params).toBeFalsy();
    expect('notDefined' in params).toBeFalsy();
  });

  it('returns an empty object if no query params', () => {
    let params = searchParams('');
    expect(Object.keys(params)).toHaveLength(0);

    params = searchParams('', ['blue']);
    expect(Object.keys(params)).toHaveLength(0);
  });
});

describe('isBase32Crockford', () => {
  it('is case insensitive', () => {
    expect(isBase32Crockford('ADF2EGK4HJJ4BTKF')).toBe(true);
    expect(isBase32Crockford('adf2egk4hjj4btkf')).toBe(true);
    expect(isBase32Crockford('Adf2eGk4hjJ4BtKF')).toBe(true);
  });

  it('rejects I, L, O, U', () => {
    expect(isBase32Crockford('0123456789ABCDEFGHJKMNPQRSTVWXYZ')).toBe(true);

    expect(isBase32Crockford('I')).toBe(false);
    expect(isBase32Crockford('L')).toBe(false);
    expect(isBase32Crockford('O')).toBe(false);
    expect(isBase32Crockford('U')).toBe(false);
  });
});

describe('once', () => {
  let count = 0;
  const cb = () => {
    count++;
  };

  beforeEach(() => {
    count = 0;
    resetOnce();
  });

  it('calls at least once', () => {
    once('foo', cb);
    expect(count).toEqual(1);
  });

  it('calls no more than once', () => {
    once('foo', cb);
    once('foo', cb);
    expect(count).toEqual(1);
  });

  it('call no more than once per key', () => {
    once('foo', cb);
    once('bar', cb);
    once('bar', cb);
    expect(count).toEqual(2);
  });
});

describe('constructHrefWithUtm', () => {
  test('should construct URL with given UTM parameters', () => {
    const pathname = 'https://example.com';
    const utmMedium = 'mozilla-websites';
    const utmSource = 'moz-account';
    const utmTerm = 'bento';
    const utmContent = 'fx-desktop';
    const utmCampaign = 'permanent';

    const result = constructHrefWithUtm(
      pathname,
      utmMedium,
      utmSource,
      utmTerm,
      utmContent,
      utmCampaign
    );

    const expected =
      'https://example.com?utm_source=moz-account&utm_medium=mozilla-websites&utm_term=bento&utm_content=fx-desktop&utm_campaign=permanent';
    expect(result).toBe(expected);
  });

  test('should construct URL with different UTM parameters', () => {
    const pathname = 'https://example.com';
    const utmMedium = 'product-partnership';
    const utmSource = 'moz-account';
    const utmTerm = 'sidebar';
    const utmContent = 'vpn';
    const utmCampaign = 'connect-device';

    const result = constructHrefWithUtm(
      pathname,
      utmMedium,
      utmSource,
      utmTerm,
      utmContent,
      utmCampaign
    );

    const expected =
      'https://example.com?utm_source=moz-account&utm_medium=product-partnership&utm_term=sidebar&utm_content=vpn&utm_campaign=connect-device';
    expect(result).toBe(expected);
  });
});

describe('check for mobile device', () => {
  it('handles typical client', () => {
    expect(isMobileDevice({ deviceType: 'mobile', name: '' })).toBeTruthy();
  });
  it('handles ipad edge case', () => {
    expect(isMobileDevice({ deviceType: '', name: 'apple ipad' })).toBeTruthy();
  });
  it('handles client without name', () => {
    // See FXA-10326. Somehow an undefined value sneaks in here...
    expect(isMobileDevice({ deviceType: 'mobile', name: null })).toBeTruthy();
  });
});

describe('isMobileOrTabletDevice', () => {
  const original = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
  };

  function setNavigator({
    userAgent = '',
    platform = '',
    maxTouchPoints = 0,
  }: {
    userAgent?: string;
    platform?: string;
    maxTouchPoints?: number;
  }) {
    Object.defineProperty(navigator, 'userAgent', {
      value: userAgent,
      configurable: true,
    });
    Object.defineProperty(navigator, 'platform', {
      value: platform,
      configurable: true,
    });
    Object.defineProperty(navigator, 'maxTouchPoints', {
      value: maxTouchPoints,
      configurable: true,
    });
  }

  afterEach(() => {
    setNavigator(original);
  });

  it.each([
    {
      device: 'an iPhone',
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    },
    {
      device: 'an Android phone',
      userAgent:
        'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    },
    {
      device: 'an Android tablet (no Mobile token)',
      userAgent:
        'Mozilla/5.0 (Linux; Android 13; SM-X710) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
    {
      device: 'a Firefox Android tablet',
      userAgent:
        'Mozilla/5.0 (Android 13; Tablet; rv:120.0) Gecko/120.0 Firefox/120.0',
    },
    {
      device: 'a legacy iPad reporting an iPad UA',
      userAgent:
        'Mozilla/5.0 (iPad; CPU OS 12_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.0 Mobile/15E148 Safari/604.1',
    },
  ])('returns true for $device', ({ userAgent }) => {
    setNavigator({ userAgent });
    expect(isMobileOrTabletDevice()).toBe(true);
  });

  it('returns true for an iPadOS 13+ Safari reporting a desktop macOS UA', () => {
    // iPadOS Safari masquerades as desktop Mac; only touch points give it away.
    setNavigator({
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
      platform: 'MacIntel',
      maxTouchPoints: 5,
    });
    expect(isMobileOrTabletDevice()).toBe(true);
  });

  it.each([
    {
      device: 'a desktop Mac without touch',
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
      platform: 'MacIntel',
      maxTouchPoints: 0,
    },
    {
      device: 'a desktop Windows browser',
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      platform: 'Win32',
      maxTouchPoints: 0,
    },
    {
      device: 'a desktop Firefox on Linux',
      userAgent:
        'Mozilla/5.0 (X11; Linux x86_64; rv:120.0) Gecko/20100101 Firefox/120.0',
      platform: 'Linux x86_64',
      maxTouchPoints: 0,
    },
  ])('returns false for $device', ({ userAgent, platform, maxTouchPoints }) => {
    setNavigator({ userAgent, platform, maxTouchPoints });
    expect(isMobileOrTabletDevice()).toBe(false);
  });
});

describe('isFirefoxDesktopFromFxaStatus', () => {
  it('is true for the Firefox Desktop client ID', () => {
    expect(
      isFirefoxDesktopFromFxaStatus({
        clientId: OAuthNativeClients.FirefoxDesktop,
      })
    ).toBe(true);
  });

  it.each([
    ['Firefox for Android and iOS, which send no client ID', {}],
    ['Thunderbird', { clientId: OAuthNativeClients.Thunderbird }],
    ['no fxa_status answer', undefined],
  ])('is false for %s', (_, fxaStatus) => {
    expect(isFirefoxDesktopFromFxaStatus(fxaStatus)).toBe(false);
  });
});

describe('detectV2PairingType', () => {
  // What each Firefox answers fxa_status with, as useFxAStatus hands it on: a
  // missing `pairing` stays missing and a missing `pairingVersion` is 1.
  const status = (pairing: boolean | 'absent', pairingVersion: number) =>
    mockUseFxAStatus({ pairingEnabled: pairing, pairingVersion }).fxaStatus;

  it('is a desktop for desktop Firefox, which reports pairing and version 2', () => {
    expect(detectV2PairingType(status(true, 2))).toBe('desktop');
  });

  // identity.fxaccounts.pairing.enabled is a desktop pref, and desktop sends
  // its value either way.
  it('is a desktop for desktop Firefox with pairing turned off', () => {
    expect(detectV2PairingType(status(false, 2))).toBe('desktop');
  });

  // Firefox for iOS and for Android report version 2 and leave `pairing` out.
  it('is mobile for a Firefox that reports version 2 and no pairing key', () => {
    expect(detectV2PairingType(status('absent', 2))).toBe('mobile');
  });

  it.each([
    { browser: 'desktop Firefox set to pairing version 1', pairing: true },
    {
      browser: 'a mobile Firefox from before pairing v2',
      pairing: 'absent' as const,
    },
  ])('is unsupported for $browser', ({ pairing }) => {
    expect(detectV2PairingType(status(pairing, 1))).toBe('unsupported');
  });

  it('is unsupported for the defaults that stand in for a browser that never answered', () => {
    expect(
      detectV2PairingType(
        mockUseFxAStatus({
          pairingEnabled: false,
          fxaStatusState: 'unanswered',
        }).fxaStatus
      )
    ).toBe('unsupported');
  });

  it('is unsupported before fxa_status has settled', () => {
    expect(detectV2PairingType(undefined)).toBe('unsupported');
  });
});

describe('isIosSafari', () => {
  it.each([
    [
      'Safari on an iPhone',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
    ],
    [
      'Safari on an iPad requesting the mobile site',
      'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
    ],
  ])('is true for %s', (_label, userAgent) => {
    expect(isIosSafari(userAgent)).toBe(true);
  });

  // Every iOS browser carries a `Safari/` token, so each of these passes only
  // because the parser recognises the browser's own token first.
  it.each([
    [
      'Chrome on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/124.0.6367.88 Mobile/15E148 Safari/604.1',
    ],
    [
      'Firefox on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/125.0 Mobile/15E148 Safari/605.1.15',
    ],
    [
      'Edge on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 EdgiOS/124.0.2478.89 Mobile/15E148 Safari/605.1.15',
    ],
    [
      'the Facebook in-app browser',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/460.0.0.36.107;FBBV/588032860;FBDV/iPhone15,2;FBMD/iPhone;FBSN/iOS;FBSV/17.4;FBSS/3;FBID/phone;FBLC/en_US;FBOP/5]',
    ],
    [
      'a bare WKWebView',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
    ],
    [
      'Safari on macOS',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15',
    ],
    [
      'Chrome on Android',
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
    ],
  ])('is false for %s', (_label, userAgent) => {
    expect(isIosSafari(userAgent)).toBe(false);
  });

  it('reads the running browser by default', () => {
    const original = Object.getOwnPropertyDescriptor(navigator, 'userAgent');
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
      configurable: true,
    });
    try {
      expect(isIosSafari()).toBe(true);
    } finally {
      if (original) {
        Object.defineProperty(navigator, 'userAgent', original);
      }
    }
  });
});

describe('isMacOS', () => {
  it.each([
    ['Firefox on macOS', MAC_FIREFOX_UA, true],
    [
      'Safari on macOS',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15',
      true,
    ],
    ['Firefox on Windows', WINDOWS_FIREFOX_UA, false],
    [
      'Firefox on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/125.0 Mobile/15E148 Safari/605.1.15',
      false,
    ],
  ])('for %s is %s', (_label, userAgent, expected) => {
    expect(isMacOS(userAgent)).toBe(expected);
  });
});

describe('getBrowserFamily', () => {
  it.each([
    [
      'Safari on an iPhone',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
      'safari',
    ],
    [
      'Chrome on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/124.0.6367.88 Mobile/15E148 Safari/604.1',
      'chrome',
    ],
    [
      'Firefox on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/125.0 Mobile/15E148 Safari/605.1.15',
      'firefox',
    ],
    [
      'Edge on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 EdgiOS/124.0.2478.89 Mobile/15E148 Safari/605.1.15',
      'edge',
    ],
    [
      'the Facebook in-app browser on iOS',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/460.0.0.36.107;FBBV/588032860;FBDV/iPhone15,2;FBMD/iPhone;FBSN/iOS;FBSV/17.4;FBSS/3;FBID/phone;FBLC/en_US;FBOP/5]',
      'other',
    ],
    [
      'Edge on Windows',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 Edg/124.0.2478.80',
      'edge',
    ],
    [
      'Edge on Android',
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36 EdgA/124.0.2478.64',
      'edge',
    ],
    [
      'Chrome on Android',
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
      'chrome',
    ],
    [
      'Firefox on Android',
      'Mozilla/5.0 (Android 14; Mobile; rv:125.0) Gecko/125.0 Firefox/125.0',
      'firefox',
    ],
    [
      'Safari on macOS',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15',
      'safari',
    ],
    ['an unknown user agent', 'curl/8.5.0', 'other'],
  ])('reports %s', (_label, userAgent, family) => {
    expect(getBrowserFamily(userAgent)).toBe(family);
  });
});

describe('formatRecoveryKey', () => {
  it('encodes the key as grouped Crockford base32', () => {
    const key = new Uint8Array(20).map((_, i) => i * 13);
    expect(formatRecoveryKey(key.buffer)).toBe(
      '006H M9SM 8575 PT3N GA7S SADP RF8D VTQQ'
    );
  });
});

describe('format authenticator secret', () => {
  it('formats a secret into a human-readable format', () => {
    const secret = 'qwerty123456';
    expect(formatSecret(secret)).toBe('QWER TY12 3456');
  });
});

describe('toGenericOSName', () => {
  it('normalizes Windows variants', () => {
    expect(toGenericOSName('Windows 10')).toBe('Windows');
    expect(toGenericOSName('Windows 7')).toBe('Windows');
  });

  it('normalizes Mac OS to macOS', () => {
    expect(toGenericOSName('Mac OS X')).toBe('macOS');
    expect(toGenericOSName('Mac OS')).toBe('macOS');
  });

  it('normalizes Linux variants', () => {
    expect(toGenericOSName('Ubuntu')).toBe('Linux');
    expect(toGenericOSName('Linux x86_64')).toBe('Linux');
    expect(toGenericOSName('Fedora')).toBe('Linux');
  });

  it('passes through known names unchanged', () => {
    expect(toGenericOSName('Android')).toBe('Android');
    expect(toGenericOSName('iOS')).toBe('iOS');
  });

  it('returns Unknown for empty string', () => {
    expect(toGenericOSName('')).toBe('Unknown');
  });

  it('returns unrecognized names as-is', () => {
    expect(toGenericOSName('ChromeOS')).toBe('ChromeOS');
  });
});

describe('navigateWithQueryHelper', () => {
  let mockNavigate: jest.Mock;
  let mockLocation: Location;

  beforeEach(() => {
    mockNavigate = jest.fn().mockResolvedValue(undefined);
    mockLocation = {
      search: '',
      hash: '',
    } as Location;
  });

  it('navigates to path without query params when none exist', async () => {
    await navigateWithQueryHelper(mockLocation, mockNavigate, '/signin');
    expect(mockNavigate).toHaveBeenCalledWith('/signin');
  });

  it('preserves existing query params when navigating', async () => {
    mockLocation.search = '?email=test@example.com&service=sync';
    await navigateWithQueryHelper(mockLocation, mockNavigate, '/signin');
    expect(mockNavigate).toHaveBeenCalledWith(
      '/signin?email=test@example.com&service=sync'
    );
  });

  it('preserves hash when includeHash is true', async () => {
    mockLocation.search = '?email=test@example.com';
    mockLocation.hash = '#section';
    await navigateWithQueryHelper(
      mockLocation,
      mockNavigate,
      '/signin',
      undefined,
      true
    );
    expect(mockNavigate).toHaveBeenCalledWith(
      '/signin?email=test@example.com#section'
    );
  });

  it('excludes hash when includeHash is false', async () => {
    mockLocation.search = '?email=test@example.com';
    mockLocation.hash = '#section';
    await navigateWithQueryHelper(
      mockLocation,
      mockNavigate,
      '/signin',
      undefined,
      false
    );
    expect(mockNavigate).toHaveBeenCalledWith('/signin?email=test@example.com');
  });

  it('does not append the current hash when destination already has a hash', async () => {
    mockLocation.search = '?';
    mockLocation.hash = '#section';
    await navigateWithQueryHelper(
      mockLocation,
      mockNavigate,
      '/settings#two-step-authentication'
    );
    expect(mockNavigate).toHaveBeenCalledWith(
      '/settings#two-step-authentication'
    );
  });

  it('inserts preserved query params before the destination hash', async () => {
    mockLocation.search = '?email=test@example.com';
    await navigateWithQueryHelper(
      mockLocation,
      mockNavigate,
      '/settings#two-step-authentication'
    );
    expect(mockNavigate).toHaveBeenCalledWith(
      '/settings?email=test@example.com#two-step-authentication'
    );
  });

  it('does not add query params when path already contains them', async () => {
    mockLocation.search = '?email=old@example.com';
    await navigateWithQueryHelper(
      mockLocation,
      mockNavigate,
      '/signin?email=new@example.com'
    );
    expect(mockNavigate).toHaveBeenCalledWith('/signin?email=new@example.com');
  });

  it('passes navigation options when provided', async () => {
    const options = { replace: true, state: { email: 'test@example.com' } };
    await navigateWithQueryHelper(
      mockLocation,
      mockNavigate,
      '/signin',
      options
    );
    expect(mockNavigate).toHaveBeenCalledWith('/signin', options);
  });
});

describe('isValidCmsUrl', () => {
  it.each([
    'https://example.com',
    'https://example.com/path/to/resource.svg',
    'https://cdn.example.com/image.png?v=1',
  ])('returns true for %s', (value) => {
    expect(isValidCmsUrl(value)).toBe(true);
  });

  it.each([
    'http://example.com',
    'http://localhost:3000',
    'javascript:alert(1)',
    'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
    'ftp://example.com/file',
    'not-a-url',
    '',
    null,
    undefined,
  ])('returns false for %s', (value) => {
    expect(isValidCmsUrl(value as string | null | undefined)).toBe(false);
  });
});

describe('isSendTabEntrypoint', () => {
  it('returns true for all send-tab entrypoints', () => {
    for (const entrypoint of SEND_TAB_ENTRYPOINTS) {
      expect(isSendTabEntrypoint(entrypoint)).toBe(true);
    }
  });

  it('returns false for other entrypoints', () => {
    expect(isSendTabEntrypoint('preferences')).toBe(false);
    expect(isSendTabEntrypoint('fxa_app_menu')).toBe(false);
  });

  it('returns false for nullish values', () => {
    expect(isSendTabEntrypoint(undefined)).toBe(false);
    expect(isSendTabEntrypoint(null)).toBe(false);
    expect(isSendTabEntrypoint('')).toBe(false);
  });
});

describe('buildPairingDownloadUrl', () => {
  const DEFAULT_URL = Constants.DOWNLOAD_LINK_PAIRING_QR_DEFAULT;
  const SEND_TAB_URL = Constants.DOWNLOAD_LINK_PAIRING_QR_SEND_TAB;

  it('returns the send-tab Mozilla download link for a send-tab entrypoint', () => {
    expect(buildPairingDownloadUrl('send-tab-toolbar-icon')).toBe(SEND_TAB_URL);
  });

  it('returns the send-tab link for every send-tab entrypoint', () => {
    for (const entrypoint of SEND_TAB_ENTRYPOINTS) {
      expect(buildPairingDownloadUrl(entrypoint)).toBe(SEND_TAB_URL);
    }
  });

  it('returns the generic Mozilla download link for a non-send-tab entrypoint', () => {
    expect(buildPairingDownloadUrl('fxa_app_menu')).toBe(DEFAULT_URL);
  });

  it.each([undefined, null, ''])(
    'returns the generic Mozilla download link when entrypoint is %p',
    (entrypoint) => {
      expect(buildPairingDownloadUrl(entrypoint)).toBe(DEFAULT_URL);
    }
  );
});

describe('navigateWithQuery', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: {
        ...originalLocation,
        search: '',
        hash: '',
        assign: jest.fn(),
        replace: jest.fn(),
      },
      writable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true,
    });
  });

  // Fallback tests run first, before any registerNavigate call in this module.
  // Once registerNavigate is called, the module-level ref stays set for the
  // rest of the test run (mirrors production behavior — App registers once).
  it('falls back to window.location.assign when no navigate is registered', () => {
    navigateWithQuery('/path');

    expect(window.location.assign).toHaveBeenCalledWith('/path');
  });

  it('falls back to window.location.replace when replace is true and no navigate is registered', () => {
    navigateWithQuery('/path', { replace: true });

    expect(window.location.replace).toHaveBeenCalledWith('/path');
  });

  // After this point, registerNavigate is called — mirroring App mount.
  it('uses the registered navigate function when available', () => {
    const mockNavigate = jest.fn();
    registerNavigate(mockNavigate);

    navigateWithQuery('/signin_totp_code', {
      state: { isSessionAALUpgrade: true },
    });

    expect(mockNavigate).toHaveBeenCalledWith('/signin_totp_code', {
      state: { isSessionAALUpgrade: true },
    });
    expect(window.location.assign).not.toHaveBeenCalled();
  });

  it('passes replace option to the registered navigate function', () => {
    const mockNavigate = jest.fn();
    registerNavigate(mockNavigate);

    navigateWithQuery('/settings', { replace: true });

    expect(mockNavigate).toHaveBeenCalledWith('/settings', { replace: true });
  });

  it('preserves hash when using the registered navigate function', () => {
    const mockNavigate = jest.fn();
    registerNavigate(mockNavigate);

    navigateWithQuery('/path#section');

    expect(mockNavigate).toHaveBeenCalledWith('/path#section');
  });

  it('forwards both state and replace to the registered navigate function', () => {
    const mockNavigate = jest.fn();
    registerNavigate(mockNavigate);

    navigateWithQuery('/path', { state: { foo: true }, replace: true });

    expect(mockNavigate).toHaveBeenCalledWith('/path', {
      state: { foo: true },
      replace: true,
    });
  });

  it('appends current location hash when using the registered navigate function', () => {
    const mockNavigate = jest.fn();
    registerNavigate(mockNavigate);
    Object.defineProperty(window, 'location', {
      value: { ...window.location, hash: '#connected-services' },
      writable: true,
    });

    navigateWithQuery('/settings');

    expect(mockNavigate).toHaveBeenCalledWith('/settings#connected-services');
  });

  it('preserves query params from the current location', () => {
    const mockNavigate = jest.fn();
    registerNavigate(mockNavigate);
    Object.defineProperty(window, 'location', {
      value: { ...window.location, search: '?client_id=abc' },
      writable: true,
    });

    navigateWithQuery('/signin');

    expect(mockNavigate).toHaveBeenCalledWith('/signin?client_id=abc');
  });
});
