import type { IncomingMessage } from 'node:http';
import { resolve } from 'node:path';
import type { ReaderModel } from '@maxmind/geoip2-node';

import type { Logger } from './logging';
import {
  buildSenderData,
  buildTrustedProxyList,
  createSenderLookup,
  getRemote,
} from './meta';
import { loadSettings } from './settings';

const CLIENT = '203.0.113.7';
const PRIVATE_PROXY = '10.1.2.3';

function mockLog(): jest.Mocked<Logger> {
  return {
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

function remote(peer: string | undefined, xff?: string, proxies = '') {
  return getRemote(
    peer,
    xff === undefined ? {} : { 'x-forwarded-for': xff },
    buildTrustedProxyList(proxies),
    mockLog()
  );
}

describe('getRemote', () => {
  it('returns the peer and ignores X-Forwarded-For when the peer is not a trusted proxy', () => {
    expect(remote(CLIENT, '198.51.100.1')).toBe(CLIENT);
  });

  it.each([
    { name: 'a private network', peer: PRIVATE_PROXY, proxies: '' },
    {
      name: 'an IPv4-mapped private address',
      peer: `::ffff:${PRIVATE_PROXY}`,
      proxies: '',
    },
    { name: 'a configured address', peer: '192.0.2.1', proxies: '192.0.2.1' },
    {
      name: 'a configured CIDR range',
      peer: '192.0.2.200',
      proxies: ' 192.0.2.0/24 ',
    },
    {
      name: 'a configured IPv6 address',
      peer: '2001:db8::1',
      proxies: '2001:db8::1',
    },
    {
      name: 'a configured IPv6 range',
      peer: '2001:db8:0:1::5',
      proxies: '2001:db8::/32',
    },
  ])('trusts X-Forwarded-For from $name', ({ peer, proxies }) => {
    expect(remote(peer, CLIENT, proxies)).toBe(CLIENT);
  });

  it('trusts only the exact address of a configured IPv6 proxy', () => {
    expect(remote('2001:db8::2', CLIENT, '2001:db8::1')).toBe('2001:db8::2');
  });

  it('does not trust an address outside a configured range', () => {
    expect(remote('192.0.3.1', CLIENT, '192.0.2.0/24')).toBe('192.0.3.1');
  });

  it('returns the rightmost entry that is not a trusted proxy', () => {
    expect(remote(PRIVATE_PROXY, `198.51.100.1, ${CLIENT}, 10.0.0.9`)).toBe(
      CLIENT
    );
  });

  it.each(['127.0.0.1', '127.8.8.8', '::1', '::ffff:127.0.0.1'])(
    'skips the loopback entry %s',
    (loopback) => {
      expect(remote(PRIVATE_PROXY, `${CLIENT}, ${loopback}`)).toBe(CLIENT);
    }
  );

  it('joins repeated X-Forwarded-For headers', () => {
    const headers = {
      'x-forwarded-for': [CLIENT, '10.0.0.9'],
    } as unknown as IncomingMessage['headers'];
    expect(
      getRemote(PRIVATE_PROXY, headers, buildTrustedProxyList(''), mockLog())
    ).toBe(CLIENT);
  });

  it.each([
    { name: 'the peer is unknown', peer: undefined, xff: CLIENT },
    {
      name: 'a trusted proxy sent no X-Forwarded-For',
      peer: PRIVATE_PROXY,
      xff: undefined,
    },
    {
      name: 'an entry is not an IP address',
      peer: PRIVATE_PROXY,
      xff: `${CLIENT}, not-an-ip`,
    },
    {
      name: 'every entry is a trusted proxy',
      peer: PRIVATE_PROXY,
      xff: '10.0.0.9, 192.168.1.1',
    },
  ])('returns null when $name', ({ peer, xff }) => {
    expect(remote(peer, xff)).toBeNull();
  });
});

describe('buildTrustedProxyList', () => {
  it.each([
    'not-an-ip',
    '10.0.0.0/',
    '10.0.0.0/33',
    '10.0.0.0/8/8',
    '10.0.0.0/8abc',
    '10.0.0.0/-1',
    '2001:db8::/129',
  ])('throws on the invalid entry %s', (entry) => {
    expect(() => buildTrustedProxyList(entry)).toThrow(
      `Invalid trusted proxy: ${entry}`
    );
  });

  it('ignores blank entries', () => {
    expect(remote('192.0.2.1', CLIENT, ' , 192.0.2.1,, ')).toBe(CLIENT);
  });
});

describe('buildSenderData', () => {
  const PARIS = {
    city: { names: { en: 'Paris', fr: 'Paris (fr)', ja: 'パリ' } },
    country: { names: { en: 'France', de: 'Frankreich' } },
    subdivisions: [{ names: { en: 'Île-de-France region' } }],
  };

  function request(
    headers: Record<string, string>,
    remoteAddress: string | undefined = CLIENT
  ): IncomingMessage {
    return { headers, socket: { remoteAddress } } as unknown as IncomingMessage;
  }

  function mockGeoIp(result: unknown = PARIS) {
    const geoIp: jest.Mocked<Pick<ReaderModel, 'city'>> = {
      city: jest.fn().mockReturnValue(result),
    };
    return geoIp;
  }

  function sender(
    headers: Record<string, string>,
    geoIp = mockGeoIp(),
    remoteAddress?: string
  ) {
    return buildSenderData(
      request(headers, remoteAddress),
      buildTrustedProxyList(''),
      geoIp,
      'en',
      mockLog()
    );
  }

  it('reports the address, user agent and location of the sender', () => {
    expect(sender({ 'user-agent': 'Firefox' })).toEqual({
      remote: CLIENT,
      ua: 'Firefox',
      city: 'Paris',
      country: 'France',
      region: 'Île-de-France region',
    });
  });

  it('looks up the address resolved through a trusted proxy', () => {
    const geoIp = mockGeoIp();
    sender({ 'x-forwarded-for': CLIENT }, geoIp, PRIVATE_PROXY);
    expect(geoIp.city).toHaveBeenCalledWith(CLIENT);
  });

  it('names places in the preferred language', () => {
    expect(sender({ 'accept-language': 'fr' }).city).toBe('Paris (fr)');
  });

  it('prefers the language with the highest q-value', () => {
    expect(sender({ 'accept-language': 'fr;q=0.5, ja' }).city).toBe('パリ');
  });

  it('falls back to the next preferred language a place has a name in', () => {
    expect(sender({ 'accept-language': 'ja, de;q=0.8' }).country).toBe(
      'Frankreich'
    );
  });

  it('falls back to the default language for an unsupported one', () => {
    expect(sender({ 'accept-language': 'tlh' }).city).toBe('Paris');
  });

  it('omits the location when the lookup fails', () => {
    const geoIp = mockGeoIp();
    geoIp.city.mockImplementation(() => {
      throw new Error('AddressNotFoundError');
    });
    expect(sender({}, geoIp)).toEqual({ remote: CLIENT });
  });

  it('skips the lookup for a loopback sender', () => {
    const geoIp = mockGeoIp();
    sender({}, geoIp, '127.0.0.1');
    expect(geoIp.city).not.toHaveBeenCalled();
  });

  it('omits the address and skips the lookup when the peer is unknown', () => {
    const geoIp = mockGeoIp();
    const result = buildSenderData(
      { headers: {}, socket: {} } as unknown as IncomingMessage,
      buildTrustedProxyList(''),
      geoIp,
      'en',
      mockLog()
    );
    expect(result).toEqual({ remote: undefined });
    expect(geoIp.city).not.toHaveBeenCalled();
  });

  it('uses X-Client-Geo-Location from a trusted proxy when the lookup has no city', () => {
    const headers = {
      'x-forwarded-for': CLIENT,
      'x-client-geo-location': 'Ontario,Toronto',
    };
    expect(sender(headers, mockGeoIp({}), PRIVATE_PROXY)).toEqual({
      remote: CLIENT,
      city: 'Toronto',
      region: 'Ontario',
      country: undefined,
    });
  });

  it('ignores X-Client-Geo-Location from an untrusted peer', () => {
    const headers = { 'x-client-geo-location': 'Ontario,Toronto' };
    expect(sender(headers, mockGeoIp({})).city).toBeUndefined();
  });
});

describe('createSenderLookup', () => {
  const TEST_DB = resolve(
    __dirname,
    '../../../libs/shared/geodb/db/cities-db.mmdb'
  );

  it('describes a sender using the database and proxies in the settings', () => {
    const lookup = createSenderLookup(
      { ...loadSettings(), mmdb_loc: TEST_DB, trusted_proxy_list: '192.0.2.1' },
      mockLog()
    );
    const req = {
      headers: { 'x-forwarded-for': CLIENT },
      socket: { remoteAddress: '192.0.2.1' },
    } as unknown as IncomingMessage;
    expect(lookup(req).remote).toBe(CLIENT);
  });

  it('throws when the database cannot be read', () => {
    expect(() =>
      createSenderLookup(
        { ...loadSettings(), mmdb_loc: '/nonexistent/city.mmdb' },
        mockLog()
      )
    ).toThrow('ENOENT');
  });
});
