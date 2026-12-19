/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  configuredOidcAlgs,
  isAllowedOidcUrl,
  isPlainProviderName,
  isUsableOidcDisplayName,
  oidcProviderUid,
  withoutUrlCredentials,
} from './oidc';

describe('isAllowedOidcUrl', () => {
  it.each([
    'https://sso.example.org/realms/fxa',
    'http://localhost:8080/realms/fxa',
    'http://127.0.0.1:8080/realms/fxa',
    'http://127.1.2.3/realms/fxa',
    'http://[::1]:8080/realms/fxa',
  ])('allows %s', (url) => {
    expect(isAllowedOidcUrl(url, 'prod')).toBe(true);
  });

  it.each([
    'http://sso.example.org/realms/fxa',
    'http://127.0.0.1.example.org/realms/fxa',
    'http://localhost.example.org/realms/fxa',
    // resolved by the system resolver, not pinned to loopback
    'http://sso.localhost/realms/fxa',
    'http://[::2]/realms/fxa',
    'http://10.0.0.1/realms/fxa',
    'ftp://sso.example.org/realms/fxa',
    'https://user:pw@sso.example.org/realms/fxa',
    'https://user@sso.example.org/realms/fxa',
    'https://:pw@sso.example.org/realms/fxa',
    'http://user:pw@127.0.0.1:8080/realms/fxa',
    'not a url',
    '',
  ])('refuses %p', (url) => {
    expect(isAllowedOidcUrl(url, 'prod')).toBe(false);
  });

  it('refuses a URL with credentials in dev too', () => {
    expect(isAllowedOidcUrl('http://user:pw@sso.example.org/x', 'dev')).toBe(
      false
    );
  });

  it('allows plain HTTP in dev', () => {
    expect(isAllowedOidcUrl('http://sso.example.org/realms/fxa', 'dev')).toBe(
      true
    );
    expect(isAllowedOidcUrl('ftp://sso.example.org/realms/fxa', 'dev')).toBe(
      false
    );
  });
});

describe('oidcProviderUid', () => {
  const sha256Hex = (value: string) =>
    require('crypto').createHash('sha256').update(value).digest('hex');

  it('is a hash of the issuer and a hash of the sub, in lowercase hex', () => {
    // the first 16 hex digits of sha256(issuer), then sha256(sub)
    expect(oidcProviderUid('https://sso.example.org/realms/fxa', '12')).toBe(
      `${sha256Hex('https://sso.example.org/realms/fxa').slice(0, 16)}:${sha256Hex('12')}`
    );
    expect(oidcProviderUid('https://sso.example.org', 'AbC')).toMatch(
      /^[0-9a-f]{16}:[0-9a-f]{64}$/
    );
  });

  it('gives two subs that differ only in case two ids', () => {
    expect(
      oidcProviderUid('https://a.example.org', 'AbC').toLowerCase()
    ).not.toBe(oidcProviderUid('https://a.example.org', 'abc').toLowerCase());
  });

  it('gives the same sub of two issuers two ids', () => {
    expect(oidcProviderUid('https://a.example.org', '12')).not.toBe(
      oidcProviderUid('https://b.example.org', '12')
    );
  });
});

describe('isPlainProviderName', () => {
  it.each(['', 'Example SSO', "Ex'ample (SSO) – Zürich"])(
    'accepts %p',
    (name) => {
      expect(isPlainProviderName(name)).toBe(true);
    }
  );

  it.each(['<b>SSO</b>', 'A & B', 'say "hi"', 'line\nbreak', 3])(
    'refuses %p',
    (name) => {
      expect(isPlainProviderName(name)).toBe(false);
    }
  );
});

describe('configuredOidcAlgs', () => {
  it('trims the entries and leaves out empty ones', () => {
    expect(configuredOidcAlgs(['ES256', ' RS256', ''])).toEqual([
      'ES256',
      'RS256',
    ]);
    expect(configuredOidcAlgs()).toEqual([]);
  });
});

describe('withoutUrlCredentials', () => {
  it('replaces the user name and password of a URL', () => {
    expect(
      withoutUrlCredentials(
        'Request cannot be constructed from a URL that includes credentials: https://user:pw@sso.example.org/token'
      )
    ).toBe(
      'Request cannot be constructed from a URL that includes credentials: https://[redacted]@sso.example.org/token'
    );
    expect(withoutUrlCredentials('see http://a:b@c@host/x and ftp://u@h')).toBe(
      'see http://[redacted]@host/x and ftp://[redacted]@h'
    );
  });

  it('leaves a message without credentials as it is', () => {
    const message =
      'getaddrinfo ENOTFOUND sso.example.org, https://sso.example.org/x?a=b@c';
    expect(withoutUrlCredentials(message)).toBe(message);
  });
});

describe('isUsableOidcDisplayName', () => {
  it.each([
    'Some One',
    'Zoë 🦊',
    'x'.repeat(256),
    // the replacement character is allowed
    'Some \uFFFD',
  ])('accepts %p', (name) => {
    expect(isUsableOidcDisplayName(name)).toBe(true);
  });

  it.each([
    ['a name over 256 characters', 'x'.repeat(257)],
    ['a name with a newline', 'Some\nOne'],
    ['a name with a tab', 'Some\tOne'],
    ['a name with DEL', 'Some\u007FOne'],
    ['a name with a C1 control', 'Some\u0085One'],
    ['a name with a line separator', 'Some\u2028One'],
    ['a name with a private-use character', 'Some\uE000One'],
    ['a name with a non-character', 'Some\uFFFEOne'],
    ['an empty name', ''],
    ['a name of only spaces', '   '],
    ['a number', 42],
    ['null', null],
    ['undefined', undefined],
  ])('refuses %s', (_case, name) => {
    expect(isUsableOidcDisplayName(name)).toBe(false);
  });
});
