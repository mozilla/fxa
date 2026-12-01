import { readFileSync } from 'node:fs';
import { type IncomingMessage } from 'node:http';
import { BlockList, isIP, isIPv6 } from 'node:net';
import { Reader as GeoIpReader, type ReaderModel } from '@maxmind/geoip2-node';
import { parseAcceptLanguage } from '@fxa/shared/l10n';
import type { Logger } from './logging';
import type { Settings } from './settings';

/** What a channel's participants are told about the sender of a message. */
export interface SenderData {
  /** User-Agent header of the sender's connection. */
  ua?: string;
  /** Client IP address, resolved through any trusted proxies. */
  remote?: string;
  /** City name, in the sender's preferred language. */
  city?: string;
  /** State or province name, in the sender's preferred language. */
  region?: string;
  /** Country name, in the sender's preferred language. */
  country?: string;
}

/** The languages MaxMind publishes place names in. */
const GEO_LANGUAGES = ['en', 'de', 'es', 'fr', 'ja', 'pt-BR', 'ru', 'zh-CN'];

const PRIVATE_NETWORKS = ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16'];

const LOOPBACK = new BlockList();
LOOPBACK.addSubnet('127.0.0.0', 8);
LOOPBACK.addAddress('::1', 'ipv6');

/** An IPv4-mapped IPv6 address matches the list's IPv4 entries. */
function contains(list: BlockList, ip: string): boolean {
  return list.check(ip, isIPv6(ip) ? 'ipv6' : 'ipv4');
}

/**
 * Builds the set of proxies whose X-Forwarded-For header is believed: the
 * private networks plus `configList`, a comma separated list of addresses and
 * CIDR ranges.
 *
 * @throws If an entry is neither an address nor a CIDR range.
 */
export function buildTrustedProxyList(configList: string): BlockList {
  const list = new BlockList();
  for (const raw of [...PRIVATE_NETWORKS, ...configList.split(',')]) {
    const entry = raw.trim();
    if (!entry) continue;
    const [, address, prefix] = /^([^/]+)(?:\/(\d+))?$/.exec(entry) ?? [];
    try {
      const family = isIPv6(address) ? 'ipv6' : 'ipv4';
      if (prefix === undefined) list.addAddress(address, family);
      else list.addSubnet(address, Number(prefix), family);
    } catch (cause) {
      throw new Error(`Invalid trusted proxy: ${entry}`, { cause });
    }
  }
  return list;
}

/**
 * Resolves the client's IP address: the peer itself, or when the peer is a
 * trusted proxy, the rightmost X-Forwarded-For entry that is not one.
 *
 * @returns null when the address cannot be determined.
 */
export function getRemote(
  peer: string | undefined,
  headers: IncomingMessage['headers'],
  proxyList: BlockList,
  log: Logger
): string | null {
  if (!peer) {
    log.error('remote.noPeer', {});
    return null;
  }

  if (!contains(proxyList, peer)) {
    return peer;
  }

  const xff = headers['x-forwarded-for'];
  if (!xff) {
    log.error('remote.noForwardedFor', { peer });
    return null;
  }

  const xffStr = Array.isArray(xff) ? xff.join(',') : xff;
  log.info('remote.forwardedFor', { remote_ip_list: xffStr });

  const hostList = xffStr.split(',').map((s) => s.trim());
  for (let i = hostList.length - 1; i >= 0; i--) {
    const host = hostList[i];
    if (!isIP(host)) {
      log.info('remote.badIp', { remote_ip: host });
      return null;
    }
    if (!contains(LOOPBACK, host) && !contains(proxyList, host)) {
      return host;
    }
  }

  log.error('remote.onlyProxies', { remote_ip_list: xffStr });
  return null;
}

/** Picks the name in the first of `locales` that MaxMind has one for. */
function localizedName(
  locales: string[],
  names: object | undefined
): string | undefined {
  const byLocale = names as Record<string, string | undefined> | undefined;
  return locales.map((locale) => byLocale?.[locale]).find(Boolean);
}

/**
 * Describes the sender of a connection: its address, user agent and location.
 * The location comes from the GeoIP database, or failing that from the
 * X-Client-Geo-Location header a trusted proxy set.
 */
export function buildSenderData(
  req: IncomingMessage,
  proxyList: BlockList,
  geoIp: Pick<ReaderModel, 'city'>,
  defaultLang: string,
  log: Logger
): SenderData {
  const peerIp = req.socket.remoteAddress;
  const sender: SenderData = {};

  sender.remote = getRemote(peerIp, req.headers, proxyList, log) ?? undefined;

  const locales = [
    ...parseAcceptLanguage(req.headers['accept-language'], GEO_LANGUAGES),
    defaultLang,
  ];

  const ua = req.headers['user-agent'];
  if (ua) sender.ua = ua;

  if (sender.remote && !contains(LOOPBACK, sender.remote)) {
    try {
      const result = geoIp.city(sender.remote);
      sender.city = localizedName(locales, result.city?.names);
      sender.country = localizedName(locales, result.country?.names);
      sender.region = localizedName(locales, result.subdivisions?.[0]?.names);
    } catch {
      log.debug('geo.noLocation', { remote_ip: sender.remote });
    }
  }

  if (!sender.city) {
    const geoHeader = req.headers['x-client-geo-location'];
    if (
      geoHeader &&
      typeof geoHeader === 'string' &&
      peerIp &&
      contains(proxyList, peerIp)
    ) {
      const bits = geoHeader.split(',');
      if (bits.length >= 1) sender.region = bits[0];
      if (bits.length >= 2) sender.city = bits[1];
    }
  }

  return sender;
}

/**
 * Opens the GeoIP database and trusted proxy list named in `settings`, and
 * returns the function that describes the sender of a connection.
 *
 * @throws If the database cannot be read or a trusted proxy is invalid.
 */
export function createSenderLookup(
  settings: Settings,
  log: Logger
): (req: IncomingMessage) => SenderData {
  const geoIp = GeoIpReader.openBuffer(readFileSync(settings.mmdb_loc));
  const proxyList = buildTrustedProxyList(settings.trusted_proxy_list);
  return (req) =>
    buildSenderData(req, proxyList, geoIp, settings.default_lang, log);
}
