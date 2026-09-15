/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const { readFileSync } = require('fs');
const { join, extname } = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');
const {
  supportedLanguages,
  rtlLocales,
} = require('../../../../dist/libs/shared/l10n');
const config = require('./configuration');
const FLOW_ID_KEY = config.get('flow_id_key');
const flowMetrics = require('./flow-metrics');
const {
  featureFlags,
  httpSource,
} = require('../../../../dist/libs/shared/feature-flags');
const logger = require('./logging/log')('settings');

const env = config.get('env');

// Admin-managed flags, polled from the auth server. Resolves immediately on
// failure so a flag outage never blocks boot; the page then gets config-only
// flags until the next successful poll.
const { ttlMs: flagTtlMs, timeoutMs: flagTimeoutMs } = config.get(
  'featureFlags.dynamic'
);
if (flagTtlMs > 0) {
  featureFlags.init({
    source: httpSource(config.get('fxaccount_url'), flagTimeoutMs),
    ttlMs: flagTtlMs,
    onError: (err) =>
      logger.error('featureFlags.refresh', { err: err.message }),
  });
}

const settingsStaticPath = (() => {
  const static_directory = config.get('static_directory');
  const static_settings_directory = config.get('static_settings_directory');
  return join(
    __dirname,
    '..',
    '..',
    static_directory,
    'settings',
    static_settings_directory
  );
})();

let settingsIndexFile;
function getSettingsIndexFile() {
  if (settingsIndexFile === undefined) {
    const proxy_settings = config.get('proxy_settings');
    if (!proxy_settings) {
      const settingsIndexPath = join(settingsStaticPath, 'index.html');
      settingsIndexFile = readFileSync(settingsIndexPath, {
        encoding: 'utf-8',
      });
    }
  }
  return settingsIndexFile;
}

const settingsConfig = {
  env,
  version: config.get('version'),
  marketingEmailPreferencesUrl: config.get('marketing_email.preferences_url'),
  l10n: {
    strict: false,
    baseUrl: config.get('l10n.baseUrl'),
    supportedLanguages,
    rtlLocales,
  },
  sentry: {
    dsn: config.get('sentry.dsn'),
    env: config.get('sentry.env'),
    sampleRate: config.get('sentry.sampleRate'),
    tracesSampleRate: config.get('sentry.tracesSampleRate'),
    clientName: config.get('sentry.clientName'),
    serverName: config.get('sentry.serverName'),
  },
  servers: {
    oauth: {
      url: config.get('fxaccount_url'),
    },
    auth: {
      url: config.get('fxaccount_url'),
    },
    profile: {
      url: config.get('profile_url'),
    },
    paymentsNext: {
      url: config.get('payments_next_hosted_url'),
    },
  },
  oauth: {
    clientId: config.get('oauth_client_id'),
    scopedKeysEnabled: config.get('scopedKeys.enabled'),
    scopedKeysValidation: config.get('scopedKeys.validation'),
    isPromptNoneEnabled: config.get('oauth.prompt_none.enabled'),
    isPromptNoneEnabledClientIds: config.get(
      'oauth.prompt_none.enabled_client_ids'
    ),
    reactClientIdsEnabled: config.get(
      'oauth.react_feature_flags.enabled_client_ids'
    ),
    clientInfoTimeout: config.get('oauth.client_info.timeout'),
    clientInfoRetries: config.get('oauth.client_info.retries'),
  },
  recoveryCodes: {
    count: config.get('recovery_codes.count'),
    length: config.get('recovery_codes.length'),
  },
  passkeys: {
    maxPerUser: config.get('passkeys.maxPerUser'),
  },
  mfa: {
    otp: {
      expiresInMinutes: config.get('mfa.otp.expiresInMinutes'),
    },
  },
  googleAuthConfig: config.get('googleAuthConfig'),
  appleAuthConfig: config.get('appleAuthConfig'),
  glean: { ...config.get('glean'), appDisplayVersion: config.get('version') },
  redirectAllowlist: config.get('redirect_check.allow_list'),
  pairing: {
    browserBuild: config.get('pairing.browser_build'),
    iosUrlScheme: config.get('pairing.ios_url_scheme'),
    clients: config.get('pairing.clients'),
    serverBaseUri: config.get('pairing.server_base_uri'),
    version: config.get('pairing.version'),
    totpMaxAgeMinutes: config.get('pairing.totp_max_age_minutes'),
    qrTimeoutMinutes: config.get('pairing.qr_timeout_minutes'),
    v2MinVersion: {
      ios: config.get('pairing.v2_min_version.ios'),
      android: config.get('pairing.v2_min_version.android'),
      desktop: config.get('pairing.v2_min_version.desktop'),
    },
  },
  mobileStoreLinks: {
    ios: config.get('mobileStoreLinks.ios'),
    android: config.get('mobileStoreLinks.android'),
  },
  rolloutRates: {
    keyStretchV2: config.get('rolloutRates.keyStretchV2'),
  },
  featureFlags: {
    keyStretchV2: config.get('featureFlags.keyStretchV2'),
    recoveryCodeSetupOnSyncSignIn: config.get(
      'featureFlags.recoveryCodeSetupOnSyncSignIn'
    ),
    showLocaleToggle: config.get('featureFlags.showLocaleToggle'),
    unifiedFooter: config.get('featureFlags.unifiedFooter'),
    paymentsNextSubscriptionManagement: config.get(
      'featureFlags.paymentsNextSubscriptionManagement'
    ),
    passkeysEnabled: config.get('featureFlags.passkeysEnabled'),
    passkeyRegistrationEnabled: config.get(
      'featureFlags.passkeyRegistrationEnabled'
    ),
    passkeyAuthenticationEnabled: config.get(
      'featureFlags.passkeyAuthenticationEnabled'
    ),
    passkeyPasswordlessSyncEnabled: config.get(
      'featureFlags.passkeyPasswordlessSyncEnabled'
    ),
    passwordlessEnabled: config.get('featureFlags.passwordlessEnabled'),
    novaDesignSystem: config.get('featureFlags.novaDesignSystem'),
    syncDataDeletionEnabled: config.get('featureFlags.syncDataDeletionEnabled'),
  },
  darkMode: {
    enabled: config.get('darkMode.enabled'),
  },
  nimbus: {
    enabled: config.get('nimbus.enabled'),
    preview: config.get('nimbus.preview'),
  },
  cms: {
    enabled: config.get('cms.enabled'),
    l10nEnabled: config.get('cms.l10nEnabled'),
  },
  servicesWithEmailVerification: config.get('servicesWithEmailVerification'),
};

// The 404 and 500 handlers set res.locals.errorPage so React renders their
// pages. Admin-managed flags override config-managed ones of the same name.
function getServerConfig(res) {
  const { errorPage } = res.locals;
  return {
    ...settingsConfig,
    featureFlags: {
      ...settingsConfig.featureFlags,
      ...featureFlags.all(),
    },
    ...(errorPage ? { errorPage } : {}),
  };
}

// Replace each placeholder key in the page HTML with its value
function injectServerConfig(html, tmplContent = {}) {
  let result = html;

  Object.keys(tmplContent).forEach((key) => {
    let val = tmplContent[key];
    if (typeof val === 'object') {
      val = encodeURIComponent(JSON.stringify(tmplContent[key]));
    }

    result = result.replace(key, val);
  });

  return result;
}

const preconnectLinks = [];
function preconnect(val) {
  if (!val) {
    return '';
  }

  // Don't create duplicate pre-connect links
  if (preconnectLinks.includes(val)) {
    return '';
  }

  // Don't allow more than 5 pre-connects
  if (preconnectLinks.length > 5) {
    return '';
  }

  preconnectLinks.push(val);
  return `<link rel="preconnect" href="${val}">`;
}

function resolvePreConnectDirectives(settingsConfig) {
  // Using '?' will breaks l10n extraction :9
  let authUrl, oauthUrl, sentryUrl;
  try {
    authUrl = settingsConfig.servers.auth.url;
  } catch (e) {}
  try {
    oauthUrl = settingsConfig.servers.oauth.url;
  } catch (e) {}
  try {
    sentryUrl = settingsConfig.sentry.dsn.replace(/\/\d*$/, '');
  } catch (e) {}

  return {
    __AUTH_URL_PRECONNECT__: preconnect(authUrl),
    __OAUTH_URL_PRECONNECT__: preconnect(oauthUrl),
    __SENTRY_URL_PRECONNECT__: preconnect(sentryUrl),
  };
}

// The client always fetches en/main.ftl, so the browser can start it early.
// Only the server knows l10n.baseUrl, so the build cannot write this link.
function resolveL10nPreload(html) {
  const match = html.match(/<meta name="fxa-l10n-asset-map" content="([^"]*)"/);
  if (!match || !match[1]) {
    return '';
  }
  let enPath;
  try {
    enPath = JSON.parse(decodeURIComponent(match[1]))['locales/en/main.ftl'];
  } catch (e) {
    return '';
  }
  if (typeof enPath !== 'string' || !enPath) {
    return '';
  }
  return `<link rel="preload" href="${settingsConfig.l10n.baseUrl}/${enPath}" as="fetch" crossorigin="anonymous">`;
}

// Conditionally modify the response
function modifyProxyRes(proxyRes, req, res) {
  const bodyChunks = [];

  proxyRes.on('data', (chunk) => {
    bodyChunks.push(chunk);
  });

  proxyRes.on('end', () => {
    const body = Buffer.concat(bodyChunks);

    // forward existing response data
    res.status(res.locals.errorPage || proxyRes.statusCode);
    Object.keys(proxyRes.headers).forEach((key) => {
      res.append(key, proxyRes.headers[key]);
    });

    // if it's an html content type, inject server config
    if (
      proxyRes.headers['content-type'] &&
      proxyRes.headers['content-type'].includes('text/html')
    ) {
      let html = body.toString();
      const flowEventData = flowMetrics.create(FLOW_ID_KEY);
      html = injectServerConfig(html, {
        __SERVER_CONFIG__: getServerConfig(res),
        __NOVA_THEME__: config.get('featureFlags.novaDesignSystem')
          ? 'nova'
          : '',
        __FLOW_ID__: flowEventData.flowId,
        __FLOW_BEGIN_TIME__: flowEventData.flowBeginTime,
        ...resolvePreConnectDirectives(settingsConfig),
        __L10N_PRELOAD__: resolveL10nPreload(html),
      });
      res.send(new Buffer.from(html));
    } else {
      // remove transfer-encoding header, a Content-Length header will be added
      // automatically, and these two headers are incompatible. If this is not
      // set any fetch request will fail with:
      //  - Parse Error: Content-Length can't be present with Transfer-Encoding
      res.removeHeader('Transfer-Encoding');
      res.send(body);
    }

    res.end();
  });
}

const createSettingsProxy = createProxyMiddleware({
  target: 'http://localhost:3000',
  ws: true,
  selfHandleResponse: true, // ensure res.end is not called early
  onProxyRes: modifyProxyRes,
});

// Modify the static settings page by replacing __SERVER_CONFIG__ with the config object
const modifySettingsStatic = function (req, res) {
  if (
    ['development', 'test'].includes(process.env.NODE_ENV) &&
    req.path.startsWith('/settings/') &&
    ['.js', '.css', '.ftl', '.json', '.svg', '.md'].includes(extname(req.path))
  ) {
    const filePath = join(
      settingsStaticPath,
      req.path.substring('/settings/'.length)
    );

    return res.sendFile(filePath);
  }

  const indexFile = getSettingsIndexFile();
  if (indexFile === undefined) {
    throw new Error('Could not locate settings index file.');
  }

  const flowEventData = flowMetrics.create(FLOW_ID_KEY);
  return res.send(
    injectServerConfig(indexFile, {
      __SERVER_CONFIG__: getServerConfig(res),
      __NOVA_THEME__: config.get('featureFlags.novaDesignSystem') ? 'nova' : '',
      __FLOW_ID__: flowEventData.flowId,
      __FLOW_BEGIN_TIME__: flowEventData.flowBeginTime,
      ...resolvePreConnectDirectives(settingsConfig),
      __L10N_PRELOAD__: resolveL10nPreload(indexFile),
    })
  );
};

// Proxy to the dev server when proxy_settings is on, else serve the built page
function serveSettingsPage(req, res, next) {
  return config.get('proxy_settings')
    ? createSettingsProxy(req, res, next)
    : modifySettingsStatic(req, res);
}

module.exports = {
  createSettingsProxy,
  modifySettingsStatic,
  serveSettingsPage,
  injectServerConfig,
  modifyProxyRes,
  settingsConfig,
};
