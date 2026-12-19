/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*eslint-disable camelcase */
'use strict';
const convict = require('convict');
const fs = require('fs');
const path = require('path');

// Every content-server process loads this file
// first, so register the @fxa/* aliases here. They resolve to the compiled
// libs in the repo root dist/.
{
  const root = path.resolve(__dirname, '../../../..');
  const { paths } = require(
    path.join(root, 'tsconfig.base.json')
  ).compilerOptions;
  require('tsconfig-paths').register({
    baseUrl: root,
    addMatchAll: false,
    paths: Object.fromEntries(
      Object.entries(paths).map(([alias, targets]) => [
        alias,
        targets.map((t) =>
          t.replace(/^\.\/libs\//, './dist/libs/').replace(/\.tsx?$/, '.js')
        ),
      ])
    ),
  });
}

const versionInfo = require('./version');

const { OAUTH_SCOPE_SUBSCRIPTIONS } = require('@fxa/accounts/oauth');

convict.addFormats(require('convict-format-with-moment'));
convict.addFormats(require('convict-format-with-validator'));
convict.addFormats(require('@fxa/shared/url-allow-list').format);

// A lenient on/off switch: '', '0', 'false', 'no' and 'off' (any case) turn
// it off, any other value turns it on. Convict's Boolean only treats 'false'
// as off.
convict.addFormat({
  name: 'switch',
  validate: (val) => {
    if (typeof val !== 'boolean') {
      throw new Error('must be a boolean');
    }
  },
  coerce: (val) => !/^(|0|false|no|off)$/i.test(String(val).trim()),
});

const conf = (module.exports = convict({
  allowed_metrics_flow_cors_origins: {
    default: [null],
    doc: 'Origins that are allowed to request the /metrics-flow endpoint',
    env: 'ALLOWED_METRICS_FLOW_ORIGINS',
    format: Array,
  },
  allowed_parent_origins: {
    default: [],
    doc: 'DEPRECATED - Origins that are allowed to embed FxA within an IFRAME',
    env: 'ALLOWED_PARENT_ORIGINS',
    format: Array,
  },
  amplitude: {
    disabled: {
      default: false,
      doc: 'Disable amplitude events',
      env: 'AMPLITUDE_DISABLED',
      format: Boolean,
    },
    schemaValidation: {
      default: true,
      doc: 'Validate events against a JSON schema',
      env: 'AMPLITUDE_SCHEMA_VALIDATION',
      format: Boolean,
    },
    rawEvents: {
      default: false,
      doc: 'Log raw Amplitude events',
      env: 'AMPLITUDE_RAW_EVENTS',
      format: Boolean,
    },
  },
  cert_path: {
    default: path.resolve(__dirname, '..', '..', 'cert.pem'),
    doc: 'The location of the SSL certificate in pem format',
  },
  client_metrics: {
    max_event_offset: {
      default: '2 days',
      doc: 'Maximum event offset',
      env: 'CLIENT_METRICS_MAX_EVENT_OFFSET',
      format: 'duration',
    },
  },
  client_sessions: {
    cookie_name: 'session',
    duration: {
      default: '1 day',
      format: 'duration',
    },
    secret: 'YOU MUST CHANGE ME',
  },
  clientAddressDepth: {
    default: 3,
    doc: 'location of the client ip address in the remote address chain',
    env: 'CLIENT_ADDRESS_DEPTH',
    format: Number,
  },
  csp: {
    enabled: {
      default: false,
      doc: 'Send "Content-Security-Policy" header',
      env: 'CSP_ENABLED',
    },
    reportUri: {
      default: '/_/csp-violation',
      doc: 'Location of "report-uri" for full, blocking CSP rules',
      env: 'CSP_REPORT_URI',
    },
    reportOnly: {
      default: false,
      doc: 'DEPRECATED - Only send the "Content-Security-Policy-Report-Only" header',
      env: 'CSP_REPORT_ONLY',
    },
    reportOnlyEnabled: {
      default: false,
      doc: 'Send "Content-Security-Policy-Report-Only" header',
      env: 'CSP_REPORT_ONLY_ENABLED',
    },
    reportOnlyUri: {
      default: '/_/csp-violation-report-only',
      doc: 'Location of "report-uri" for report-only CSP rules',
      env: 'CSP_REPORT_ONLY_URI',
    },
    allowedImgSources: {
      default: [
        'https://secure.gravatar.com',
        'https://cdn.accounts.firefox.com',
      ],
      doc: 'Default allowed img sources for CSP blocking',
      env: 'CSP_ALLOWED_IMG_SOURCES',
      format: Array,
    },
  },
  disable_route_logging: {
    default: false,
    doc: 'Disable route logging completely. Useful for trimming CI logs.',
    env: 'DISABLE_ROUTE_LOGGING',
  },
  env: {
    default: 'production',
    doc: "What environment are we running in?  Note: all hosted environments are 'production'.",
    env: 'NODE_ENV',
    format: ['production', 'development'],
  },
  version: {
    default: versionInfo.version,
  },
  featureFlags: {
    keyStretchV2: {
      default: true,
      doc: 'Enables V2 key stretching',
      format: Boolean,
      env: 'FEATURE_FLAGS_KEY_STRETCH_V2',
    },
    recoveryCodeSetupOnSyncSignIn: {
      default: false,
      doc: 'Enables setting up a recovery code after a Sync sign in',
      format: Boolean,
      env: 'FEATURE_FLAGS_RECOVERY_CODE_SETUP_ON_SYNC_SIGN_IN',
    },
    showLocaleToggle: {
      default: false,
      doc: 'Enables the locale toggle in the footer',
      format: Boolean,
      env: 'FEATURE_FLAGS_SHOW_LOCALE_TOGGLE',
    },
    novaFooter: {
      default: false,
      doc: 'Enables the Nova footer in fxa-settings',
      format: Boolean,
      env: 'FEATURE_FLAGS_NOVA_FOOTER',
    },
    novaFooterAuth: {
      default: false,
      doc: 'Shows the Nova footer on auth pages; needs novaFooter',
      format: Boolean,
      env: 'FEATURE_FLAGS_NOVA_FOOTER_AUTH',
    },
    paymentsNextSubscriptionManagement: {
      default: false,
      doc: 'Enables Paid Subscriptions link in Account Settings to redirect to payments next',
      format: Boolean,
      env: 'FEATURE_FLAGS_PAYMENTS_NEXT_SUBSCRIPTION_MANAGEMENT',
    },
    passkeysEnabled: {
      default: false,
      doc: 'Primary switch for passkeys UI. Must be true for registration or authentication UI to activate.',
      format: Boolean,
      env: 'FEATURE_FLAGS_PASSKEYS_ENABLED',
    },
    passkeyRegistrationEnabled: {
      default: false,
      doc: 'Enables passkey registration and management UI',
      format: Boolean,
      env: 'FEATURE_FLAGS_PASSKEY_REGISTRATION_ENABLED',
    },
    passkeyAuthenticationEnabled: {
      default: false,
      doc: 'Enables passkey sign-in UI',
      format: Boolean,
      env: 'FEATURE_FLAGS_PASSKEY_AUTHENTICATION_ENABLED',
    },
    passkeyPasswordlessSyncEnabled: {
      default: false,
      doc: 'Enables passwordless sync sign-in UI, where sync keys are recovered from a passkey instead of the password',
      format: Boolean,
      env: 'FEATURE_FLAGS_PASSKEY_PASSWORDLESS_SYNC_ENABLED',
    },
    passwordlessEnabled: {
      default: false,
      doc: 'Enables auto-redirect to passwordless OTP signup for new accounts on allowed RPs',
      format: Boolean,
      env: 'PASSWORDLESS_SIGNUP_ENABLED',
    },
    novaDesignSystem: {
      default: false,
      doc: 'Enables the Nova design-system refresh; sets data-theme="nova" on the settings shell',
      format: Boolean,
      env: 'FEATURE_FLAGS_NOVA_DESIGN_SYSTEM',
    },
    syncDataDeletionEnabled: {
      default: false,
      doc: 'Enables the "Synced data" row and delete Sync data flow in Settings. Needs the auth-server and tokenserver delete switches on too.',
      format: Boolean,
      env: 'FEATURE_FLAGS_SYNC_DATA_DELETION_ENABLED',
    },
    authStateMachineFlows: {
      default: [],
      doc: 'Auth flows in fxa-settings that use the navigation state machine.',
      format: Array,
      env: 'FEATURE_FLAGS_AUTH_STATE_MACHINE_FLOWS',
    },
    authStateMachineUrlOverride: {
      default: false,
      doc: 'Allow ?authMachineFlows= to replace authStateMachineFlows for one request. Never true in production.',
      format: Boolean,
      env: 'FEATURE_FLAGS_AUTH_STATE_MACHINE_URL_OVERRIDE',
    },
  },
  passkeys: {
    maxPerUser: {
      default: 10,
      doc: 'Maximum number of passkeys a single user account may register. Must stay in sync with auth-server PASSKEYS__MAX_PASSKEYS_PER_USER.',
      format: Number,
      env: 'PASSKEYS__MAX_PASSKEYS_PER_USER',
    },
  },
  darkMode: {
    enabled: {
      default: false,
      doc: 'Enables dark mode toggle',
      format: Boolean,
      env: 'DARK_MODE_ENABLED',
    },
  },
  cms: {
    enabled: {
      default: false,
      doc: 'Enables the CMS (Strapi) for frontend. Users are also required to be in a english locale to see the CMS content.',
      env: 'CMS_ENABLED',
      format: Boolean,
    },
    l10nEnabled: {
      default: false,
      doc: 'Enables serving localization content of the CMS',
      env: 'CMS_L10N_ENABLED',
      format: Boolean,
    },
  },
  showReactApp: {
    webChannelExampleRoutes: {
      default: false,
      doc: 'Enable users to visit the React version of "web channel example" routes',
      format: Boolean,
      env: 'REACT_CONVERSION_WEB_CHANNEL_EXAMPLE_ROUTES',
    },
    pair2Routes: {
      default: false,
      doc: 'Enable users to visit the in-progress React "pair2" pairing rewrite routes',
      format: Boolean,
      env: 'REACT_CONVERSION_PAIR2_ROUTES',
    },
  },
  brandMessagingMode: {
    default: 'none',
    doc: 'The type of messaging to show. Options are prelaunch, postlaunch, or none',
    env: 'BRAND_MESSAGING_MODE',
    format: String,
  },
  flow_id_expiry: {
    default: '2 hours',
    doc: 'Time after which flow ids are considered stale',
    env: 'FLOW_ID_EXPIRY',
    format: 'duration',
  },
  flow_id_key: {
    default: 'YOU MUST CHANGE ME',
    doc: 'HMAC key used to verify flow event data',
    env: 'FLOW_ID_KEY',
    format: String,
  },
  flow_metrics_disabled: {
    default: false,
    doc: 'Disable flow metrics output to stderr',
    env: 'FLOW_METRICS_DISABLED',
    format: Boolean,
  },
  fxa_client_configuration: {
    max_age: {
      default: '1 day',
      doc: 'Cache max age for /.well-known/fxa-client-configuration, in ms',
      format: 'duration',
    },
  },
  fxaccount_url: {
    default: 'http://localhost:9000',
    doc: 'The url of the Firefox Account auth server',
    env: 'FXA_URL',
    format: 'url',
  },
  serverGleanMetrics: {
    enabled: {
      default: true,
      doc: 'Enable Glean metrics logging',
      env: 'CONTENT_SERVER_GLEAN_ENABLED',
      format: Boolean,
    },
    applicationId: {
      default: 'accounts_backend_dev',
      doc: 'The Glean application id',
      env: 'CONTENT_SERVER_GLEAN_APP_ID',
      format: String,
    },
    channel: {
      default: 'development',
      doc: 'The application channel, e.g. development, stage, production, etc.',
      env: 'CONTENT_SERVER_GLEAN_APP_CHANNEL',
      format: String,
    },
    loggerAppName: {
      default: 'fxa-content',
      doc: 'Used to form the mozlog logger name',
      env: 'CONTENT_SERVER_GLEAN_LOGGER_APP_NAME',
      format: String,
    },
  },
  glean: {
    enabled: {
      default: false,
      env: 'GLEAN_ENABLED',
      format: Boolean,
    },
    applicationId: {
      default: 'accounts_frontend_dev',
      env: 'GLEAN_APPLICATION_ID',
      format: String,
    },
    uploadEnabled: {
      default: true,
      env: 'GLEAN_UPLOAD_ENABLED',
      format: Boolean,
    },
    appChannel: {
      default: 'development',
      env: 'GLEAN_APP_CHANNEL',
      format: String,
    },
    serverEndpoint: {
      default: 'https://incoming.telemetry.mozilla.org',
      env: 'GLEAN_SERVER_ENDPOINT',
      format: 'url',
    },

    // debug configs
    logPings: {
      default: true,
      doc: 'log pings to the console',
      env: 'GLEAN_LOG_PINGS',
      format: Boolean,
    },
    debugViewTag: {
      default: '',
      doc: 'the tag with which to log pings to The Glean Debug View (https://mozilla.github.io/glean/book/user/debugging/index.html#glean-debug-view)',
      env: 'GLEAN_DEBUG_VIEW_TAG',
      format: String,
    },
  },
  googleAuthConfig: {
    enabled: {
      default: true,
      env: 'GOOGLE_AUTH_ENABLED',
      format: 'switch',
      doc: 'Show the "Continue with Google" button and allow its form action in the CSP. Off when empty, 0, false, no or off (any case), any other value is on',
    },
    clientId: {
      default:
        '218517873053-th4taguk9dvf03rrgk8sigon84oigf5l.apps.googleusercontent.com',
      env: 'GOOGLE_AUTH_CLIENT_ID',
      format: String,
      doc: 'Google auth client id',
    },
    redirectUri: {
      default: 'http://localhost:3030/post_verify/third_party_auth/callback',
      env: 'GOOGLE_AUTH_REDIRECT_URI',
      format: String,
      doc: 'Google auth redirect uri',
    },
    authorizationEndpoint: {
      default: 'https://accounts.google.com/o/oauth2/v2/auth',
      env: 'GOOGLE_AUTH_AUTHORIZATION_ENDPOINT',
      format: String,
      doc: 'Google auth token endpoint',
    },
  },
  oidcAuthConfig: {
    enabled: {
      default: false,
      env: 'OIDC_AUTH_ENABLED',
      format: 'switch',
      doc: 'Show the "Continue with <name>" button of a self-hosted OpenID Connect provider (provider "oidc"). It needs a client id and an authorization endpoint, and the auth server needs its own oidcAuthConfig, from the same OIDC_AUTH_* variables. Off when empty, 0, false, no or off (any case), any other value is on; the auth server reads OIDC_AUTH_ENABLED the same way. See the auth server\'s OIDC_AUTH_ENABLED for the email-linking warning',
    },
    name: {
      default: '',
      env: 'OIDC_AUTH_NAME',
      format: String,
      doc: 'Provider name, shown in the localized "Continue with <name>", in the linked accounts settings and on the "Create password to sync" page ("single sign-on" when empty). Plain text, without < > & " or control characters. Set the same name as the auth server',
    },
    logoUrl: {
      default: '',
      env: 'OIDC_AUTH_LOGO_URL',
      format: String,
      doc: 'Image for the button and the linked accounts settings, best a same-origin path. Another origin has to be in CSP_ALLOWED_IMG_SOURCES, which replaces the default list (repeat its entries), and that host sees the IP address of every visitor of the sign-in page',
    },
    clientId: {
      default: '',
      env: 'OIDC_AUTH_CLIENT_ID',
      format: String,
      doc: 'Client id at the provider',
    },
    redirectUri: {
      default:
        'http://localhost:3030/post_verify/third_party_auth/callback?provider=oidc',
      env: 'OIDC_AUTH_REDIRECT_URI',
      format: String,
      doc: "Redirect uri registered at the provider; its provider=oidc tells the callback page the provider. It must be the same as the auth server's OIDC_AUTH_REDIRECT_URI, or the code exchange fails",
    },
    authorizationEndpoint: {
      default: '',
      env: 'OIDC_AUTH_AUTHORIZATION_ENDPOINT',
      format: String,
      doc: "The provider's authorization endpoint (authorization_endpoint of its discovery document). Needs HTTPS, except on a loopback host (localhost, *.localhost, 127.0.0.0/8 or [::1]) or with NODE_ENV=development, and may not include a user name or password",
    },
    scope: {
      default: 'openid email',
      env: 'OIDC_AUTH_SCOPE',
      format: String,
      doc: "Scopes requested, space-separated; openid and email are needed. A name claim in the id_token (from profile, which some providers such as Keycloak include by default) replaces the account's display name when an existing account is linked, as with Google",
    },
  },
  appleAuthConfig: {
    enabled: {
      default: true,
      env: 'APPLE_AUTH_ENABLED',
      format: 'switch',
      doc: 'Show the "Continue with Apple" button and allow its form action in the CSP. Off when empty, 0, false, no or off (any case), any other value is on',
    },
    clientId: {
      default: 'com.mozilla.firefox.accounts.auth',
      env: 'APPLE_AUTH_CLIENT_ID',
      format: String,
      doc: 'Apple auth client id',
    },
    redirectUri: {
      default:
        'https://localhost.dev:3030/post_verify/third_party_auth/callback',
      env: 'APPLE_AUTH_REDIRECT_URI',
      format: String,
      doc: 'Apple auth redirect uri',
    },
    authorizationEndpoint: {
      default: 'https://appleid.apple.com/auth/authorize',
      env: 'APPLE_AUTH_AUTHORIZATION_ENDPOINT',
      format: String,
      doc: 'Apple auth token endpoint',
    },
  },
  geodb: {
    dbPath: {
      default: path.resolve(
        __dirname,
        '../../../../libs/shared/geodb/db/cities-db.mmdb'
      ),
      doc: 'Path to maxmind database file',
      env: 'GEODB_DBPATH',
      format: String,
    },
    enabled: {
      default: true,
      doc: 'Feature flag for geolocation',
      env: 'GEODB_ENABLED',
      format: Boolean,
    },
  },
  hsts_max_age: {
    default: 31536000, // a year
    doc: 'Max age of the STS directive in seconds',
    // Note: This format is a number because the value needs to be in seconds
    format: Number,
  },
  http_port: {
    default: 3080,
    doc: 'HTTP port for local dev',
    env: 'HTTP_PORT',
    format: 'port',
  },
  http_proxy: {
    host: {
      default: undefined,
      format: String,
    },
    port: {
      default: undefined,
      format: 'port',
    },
  },
  key_path: {
    default: path.resolve(__dirname, '..', '..', 'key.pem'),
    doc: 'The location of the SSL key in pem format',
  },
  logging: {
    app: { default: 'fxa-content-server' },
    fmt: {
      default: 'heka',
      format: ['heka', 'pretty'],
    },
    level: {
      default: 'info',
      env: 'LOG_LEVEL',
    },
  },
  marketing_email: {
    enabled: {
      default: true,
      doc: 'Feature flag for communication preferences in settings',
      env: 'FXA_MARKETING_EMAIL_ENABLED',
      format: Boolean,
    },
    preferences_url: {
      default: 'https://basket.allizom.org/fxa/',
      doc: 'User facing URL where a user can manage their email preferences',
      env: 'FXA_MARKETING_EMAIL_PREFERENCES_URL',
      format: 'url',
    },
  },
  mfa: {
    otp: {
      expiresInMinutes: {
        default: 5,
        doc: 'The number of minutes before the OTP for MFA expires',
        env: 'FXA_MFA_OTP_EXPIRES_IN_MINUTES',
        format: Number,
      },
    },
  },
  mxRecordValidation: {
    enabled: {
      default: true,
      doc: 'Feature flag for MX record validation',
      env: 'FXA_MX_RECORD_VALIDATION',
      format: Boolean,
    },
    exclusions: {
      default: [],
      doc: 'List of domains that we will not perform MX record validation on',
      format: Array,
      env: 'FXA_MX_RECORD_EXCLUSIONS',
    },
  },
  oauth_client_id: {
    default: 'ea3ca969f8c6bb0d',
    doc: 'The client_id of the content server',
    env: 'FXA_OAUTH_CLIENT_ID',
    format: String,
  },
  oauth_client_id_map: {
    default: {
      dcdb5ae7add825d2: '123done',
      '325b4083e32fe8e7': '321done',
    },
    doc: 'Mappings from client id to service name: { "id1": "name-1", "id2": "name-2" }',
    env: 'OAUTH_CLIENT_IDS',
    format: Object,
  },
  oauth_url: {
    default: 'http://localhost:9000',
    doc: 'The url of the Firefox Account OAuth server',
    env: 'FXA_OAUTH_URL',
    format: 'url',
  },
  oauth: {
    prompt_none: {
      enabled: {
        default: true,
        doc: 'Is prompt=none enabled globally?',
        env: 'OAUTH_PROMPT_NONE_ENABLED',
        format: Boolean,
      },
      enabled_client_ids: {
        // 123done enabled for functional tests, 321done is not.
        default: ['dcdb5ae7add825d2', '7f368c6886429f19', '32aaeb6f1c21316a'],
        doc: 'client_ids for which prompt=none is enabled',
        env: 'OAUTH_PROMPT_NONE_ENABLED_CLIENT_IDS',
        format: Array,
      },
    },
    react_feature_flags: {
      enabled_client_ids: {
        // 123done enabled for functional tests, 321done is not.
        default: ['dcdb5ae7add825d2', '7f368c6886429f19'],
        doc: 'client_ids for which feature flags in react are supported',
        env: 'OAUTH_REACT_FEATURE_FLAGS_ENABLED_CLIENT_IDS',
        format: Array,
      },
    },
    client_info: {
      timeout: {
        default: 10000,
        doc: 'Timeout in milliseconds for each /v1/oauth/client/:id fetch attempt in fxa-settings.',
        env: 'OAUTH_CLIENT_INFO_TIMEOUT',
        format: Number,
      },
      retries: {
        default: 4,
        doc: 'Number of attempts (including the first) for the /v1/oauth/client/:id fetch in fxa-settings.',
        env: 'OAUTH_CLIENT_INFO_RETRIES',
        format: Number,
      },
    },
  },
  openid_configuration: {
    claims_supported: ['aud', 'exp', 'iat', 'iss', 'sub'],
    id_token_signing_alg_values_supported: ['RS256'],
    response_types_supported: ['code', 'token'],
    scopes_supported: ['openid', 'profile', 'email'],
    subject_types_supported: ['public'],
    token_endpoint_auth_methods_supported: ['client_secret_post'],
  },
  nimbus: {
    enabled: {
      default: false,
      doc: 'Enables nimbus experiments',
      env: 'NIMBUS_ENABLED',
      format: Boolean,
    },
    preview: {
      default: false,
      doc: 'Enables preview mode for nimbus experiments for development and testing.',
      env: 'NIMBUS_PREVIEW',
      format: Boolean,
    },
    host: {
      default: 'http://localhost:8001',
      doc: 'Base URI for cirrus (Nimbus experimentation endpoint).',
      env: 'NIMBUS_CIRRUS_HOST',
      format: String,
    },
    timeout: {
      default: 400,
      doc: 'Amount of time in milliseconds to wait for a response from cirrus.',
      env: 'NIMBUS_CIRRUS_TIMEOUT',
      format: Number,
    },
  },
  pairing: {
    browser_build: {
      default: 'firefox',
      doc: 'Android package suffix (org.mozilla.<build>) the pairing deep link is pinned to. "fenix" targets pre-release builds.',
      env: 'PAIRING_BROWSER_BUILD',
      format: ['firefox', 'fenix'],
    },
    ios_url_scheme: {
      default: 'firefox',
      doc: 'URL scheme the iOS pairing deep link opens. Every Firefox iOS flavour registers "firefox", so name a build-specific scheme to reach a local build when a release install is also present.',
      env: 'PAIRING_IOS_URL_SCHEME',
      format: ['firefox', 'fennec', 'firefox-beta', 'firefox-internal'],
    },
    clients: {
      default: [
        '3c49430b43dfba77', // Reference browser
        'a2270f727f45f648', // Fenix
        '1b1a3e44c54fbb58', // Firefox for iOS
      ],
      doc: 'OAuth Client IDs that are allowed to pair. Remove all clients from this list to disable pairing.',
      env: 'PAIRING_CLIENTS',
      format: Array,
    },
    server_base_uri: {
      default: 'wss://channelserver.services.mozilla.com',
      doc: 'The url of the Pairing channel server.',
      env: 'PAIRING_SERVER_BASE_URI',
    },
    version: {
      default: 1,
      doc: 'The pairing flow version to use. 1 is the legacy content-server flow, 2 is the React "pair2" rewrite.',
      env: 'PAIRING_VERSION',
      format: Number,
    },
    totp_max_age_minutes: {
      default: 5,
      doc: 'How recently the browser must have verified a TOTP code for a 2FA account to start a pairing without entering one again.',
      env: 'PAIRING_TOTP_MAX_AGE_MINUTES',
      format: Number,
    },
    qr_timeout_minutes: {
      default: 5,
      doc: 'Minutes the v2 pairing QR page waits for a scan before it shows the timeout screen.',
      env: 'PAIRING_QR_TIMEOUT_MINUTES',
      format: Number,
    },
    v2_min_version: {
      ios: {
        default: undefined,
        doc: 'Lowest Firefox iOS major version that takes the v2 flow when pairing.version is 2. Decided from the user agent, so the browser need not advertise pairingVersion 2 in fxa_status; unset defers to what the browser advertises. 0 enables every version. Setting it also lets a pairing QR scanned outside Firefox on iOS hand the pair URL itself to the Firefox app; unset, the hand-off opens /pair/supplicant/connect_hint instead.',
        env: 'PAIRING_V2_MIN_VERSION_IOS',
        format: Number,
      },
      android: {
        default: undefined,
        doc: 'Lowest Firefox Android major version allowed onto the v2 flow when pairing.version is 2. See pairing.v2_min_version.ios.',
        env: 'PAIRING_V2_MIN_VERSION_ANDROID',
        format: Number,
      },
      desktop: {
        default: undefined,
        doc: 'Lowest Firefox desktop major version allowed onto the v2 flow when pairing.version is 2. See pairing.v2_min_version.ios.',
        env: 'PAIRING_V2_MIN_VERSION_DESKTOP',
        format: Number,
      },
    },
  },
  mobileStoreLinks: {
    ios: {
      default:
        'https://apps.apple.com/app/firefox-private-safe-browser/id989804926',
      doc: 'App Store URL for Firefox iOS (used by the deep-link interstitial store fallback).',
      env: 'MOBILE_STORE_LINK_IOS',
      format: String,
    },
    android: {
      default:
        'https://play.google.com/store/apps/details?id=org.mozilla.firefox',
      doc: 'Play Store URL for Firefox Android (used by the deep-link interstitial store fallback).',
      env: 'MOBILE_STORE_LINK_ANDROID',
      format: String,
    },
  },
  payments_next_hosted_url: {
    default: 'http://localhost:3035',
    doc: 'the url of the Payments-Next server',
    env: 'PAYMENTS_NEXT_HOSTED_URL',
    format: 'url',
  },
  port: {
    default: 3030,
    doc: 'HTTPS port for local dev',
    env: 'PORT',
    format: 'port',
  },
  process_type: 'ephemeral',
  profile_images_url: {
    default: 'http://localhost:1112',
    doc: 'The url of the Firefox Account Profile Image Server',
    env: 'FXA_PROFILE_IMAGES_URL',
    format: 'url',
  },
  profile_url: {
    default: 'http://localhost:1111',
    doc: 'The url of the Firefox Account Profile Server',
    env: 'FXA_PROFILE_URL',
    format: 'url',
  },
  public_url: {
    default: 'http://localhost:3030',
    doc: 'The publically visible URL of the deployment',
    env: 'PUBLIC_URL',
  },
  recovery_codes: {
    count: {
      default: 8,
      doc: 'The default number of backup authentication codes to create',
      env: 'RECOVERY_CODE_COUNT',
      format: 'nat',
    },
    length: {
      default: 10,
      doc: 'The default length of a backup authentication code',
      env: 'RECOVERY_CODE_LENGTH',
      format: 'nat',
    },
  },
  redirect_port: {
    default: 80,
    doc: 'Redirect port for HTTPS',
    env: 'REDIRECT_PORT',
    format: 'port',
  },
  redirect_check: {
    allow_list: {
      default:
        '*.mozilla.org,*.mozilla.com,*.mozaws.net,*.mozgcp.net,*.firefox.com,firefox.com,localhost'.split(
          ','
        ),
      doc: `A comma separated list of hostname rules to let through on redirects. Rules support wildcards.

        - A postfix wildcard is not allowed, e.g. 'foo.*' is invalid.
        - Empty fragments are not allowed. This means things like 'foo. .bar', '..', '.' are all invalid.
        - Partial matching is allowed. So 'foo.b*.bar' would match 'foo.baz.bar'.
        - Note that for partial matching each segment is evaluated in isolation. This means that 'foo.b*.bar' would not allow 'foo.b.az.bar'.
      `,
      env: 'REDIRECT_CHECK_ALLOW_LIST',
      format: 'allowlist',
    },
  },
  route_log_format: {
    default: 'default_fxa',
    format: ['default_fxa', 'dev_fxa', 'default', 'dev', 'short', 'tiny'],
  },
  scopedKeys: {
    enabled: {
      default: true,
      doc: 'Enable Scoped Key OAuth features',
      env: 'SCOPED_KEYS_ENABLED',
      format: Boolean,
    },
    validation: {
      default: {
        'https://identity.mozilla.com/apps/lockbox': {
          redirectUris: [
            'https://2aa95473a5115d5f3deb36bb6875cf76f05e4c4d.extensions.allizom.org/',
            'https://mozilla-lockbox.github.io/fxa/ios-redirect.html',
            'https://lockbox.firefox.com/fxa/ios-redirect.html',
            'https://lockbox.firefox.com/fxa/android-redirect.html',
          ],
        },
        'https://identity.mozilla.com/apps/notes': {
          redirectUris: [
            'https://dee85c67bd72f3de1f0a0fb62a8fe9b9b1a166d7.extensions.allizom.org/',
            'https://mozilla.github.io/notes/fxa/android-redirect.html',
          ],
        },
        'https://identity.mozilla.com/apps/oldsync': {
          redirectUris: [
            'https://lockbox.firefox.com/fxa/ios-redirect.html',
            'https://lockbox.firefox.com/fxa/android-redirect.html',
            'https://accounts.firefox.com/oauth/success/a2270f727f45f648', // Fenix
            'https://accounts.firefox.com/oauth/success/3c49430b43dfba77', // Reference browser
            'https://accounts.firefox.com/oauth/success/85da77264642d6a1', // Firefox for FireTV
            'https://accounts.firefox.com/oauth/success/1b1a3e44c54fbb58', // Firefox for iOS
            'urn:ietf:wg:oauth:2.0:oob:pair-auth-webchannel',
            'urn:ietf:wg:oauth:2.0:oob:oauth-redirect-webchannel', // Firefox for iOS Rust client
          ],
        },
        'https://identity.mozilla.com/apps/send': {
          redirectUris: [
            'https://send.firefox.com/oauth',
            'https://send.firefox.com/fxa/android-redirect.html',
            'https://send2.dev.lcip.org/oauth',
          ],
        },
        'https://identity.mozilla.com/apps/123done': {
          redirectUris: [
            'http://localhost:8080/api/oauth',
            'https://stage-123done.herokuapp.com/api/oauth',
          ],
        },
        'https://identity.thunderbird.net/apps/sync': {
          redirectUris: [
            'urn:ietf:wg:oauth:2.0:oob:oauth-redirect-webchannel', // Thunderbird
            'net.thunderbird.android://mozilla-accounts-redirect', // Thunderbird for Android (release)
            'net.thunderbird.android.beta://mozilla-accounts-redirect', // Thunderbird for Android (beta)
            'net.thunderbird.android.daily://mozilla-accounts-redirect', // Thunderbird for Android (daily)
            'net.thunderbird.android.debug://mozilla-accounts-redirect', // Thunderbird for Android (development/debug build)
          ],
        },
      },
      doc: 'Validates redirect uris for requested scopes',
      env: 'SCOPED_KEYS_VALIDATION',
      format: Object,
    },
  },
  sentry: {
    dsn: {
      default: '',
      doc: 'Sentry config for reporting errors. If not set, then no errors reported.',
      env: 'SENTRY_DSN',
      format: String,
    },
    env: {
      doc: 'Environment name to report to sentry',
      default: 'local',
      format: ['local', 'ci', 'dev', 'stage', 'prod'],
      env: 'SENTRY_ENV',
    },
    clientName: {
      default: 'fxa-content-client',
    },
    serverName: {
      default: 'fxa-content-server',
    },
    sampleRate: {
      default: 1,
      doc: 'Sentry config for client side errors. If not set, then no errors reported.',
      env: 'SENTRY_SAMPLE_RATE',
      format: Number,
    },
    tracesSampleRate: {
      doc: 'Rate at which sentry traces are captured',
      default: 0,
      format: 'Number',
      env: 'SENTRY_TRACES_SAMPLE_RATE',
    },
  },
  servicesWithEmailVerification: {
    doc: 'For users in a non-2FA non-Sync unverified session state going through an RP redirect flow, we skip 1) redirecting the user to enter emailed code verification page, and we skip 2) sending that email verification. Services in this list will NOT skip the redirect or email, and are blocked in the BE from completing the oauth flow by hitting our API directly in this state. Auth-server has this config as well.',
    default: ['32aaeb6f1c21316a'], // SubPlat dev
    format: Array,
    env: 'SERVICES_WITH_EMAIL_VERIFICATION',
  },
  rolloutRates: {
    keyStretchV2: {
      default: 0,
      doc: 'The rollout rate for key stretching changes. Valid values are from 0 to 1.0',
      env: 'ROLLOUT_KEY_STRETCH_V2',
      format: Number,
    },
  },
  statsd: {
    enabled: {
      doc: 'Enable StatsD',
      format: Boolean,
      default: false,
      env: 'METRIC_ENABLED',
    },
    sampleRate: {
      doc: 'Sampling rate for StatsD',
      format: Number,
      default: 1,
      env: 'METRIC_SAMPLE_RATE',
    },
    maxBufferSize: {
      doc: 'StatsD message buffer size in number of characters',
      format: Number,
      default: 500,
      env: 'METRIC_BUFFER_SIZE',
    },
    host: {
      doc: 'StatsD host to report to',
      format: String,
      default: 'localhost',
      env: 'METRIC_HOST',
    },
    port: {
      doc: 'Port number of StatsD server',
      format: Number,
      default: 8125,
      env: 'METRIC_PORT',
    },
    prefix: {
      doc: 'StatsD metrics name prefix for content server',
      format: String,
      default: 'fxa-content.',
      env: 'METRIC_PREFIX',
    },
  },
  proxy_settings: {
    default: false,
    doc: 'Indicates if settings requests should proxy to fxa-settings. This should only be true for local development.',
    env: 'PROXY_SETTINGS',
    format: Boolean,
  },
  static_directory: {
    default: 'app',
    doc: 'Directory that static files are served from.',
    env: 'STATIC_DIRECTORY',
    format: String,
  },
  static_settings_directory: {
    default: 'prod',
    doc: 'Directory in fxa-settings build folder that contains the target output.',
    env: 'STATIC_SETTINGS_DIRECTORY',
    format: ['dev', 'stage', 'prod'],
  },
  static_max_age: {
    default: '10 minutes',
    doc: 'Cache max age for static assets, in ms',
    env: 'STATIC_MAX_AGE',
    format: 'duration',
  },
  static_resource_url: {
    default: undefined,
    doc: 'The origin of the static resources',
    env: 'STATIC_RESOURCE_URL',
    format: 'url',
  },
  subscriptions: {
    enabled: {
      default: false,
      doc: 'Indicates whether subscriptions APIs are enabled',
      env: 'SUBSCRIPTIONS_ENABLED',
      format: Boolean,
    },
    managementClientId: {
      default: '59cceb6f8c32317c',
      doc: 'OAuth client ID for subscriptions management pages',
      env: 'SUBSCRIPTIONS_MANAGEMENT_CLIENT_ID',
      format: String,
    },
    managementScopes: {
      default: `profile ${OAUTH_SCOPE_SUBSCRIPTIONS}`,
      doc: 'OAuth scopes needed for the subscription management pages to access auth server APIs',
      env: 'SUBSCRIPTIONS_MANAGEMENT_SCOPES',
      format: String,
    },
    managementTokenTTL: {
      default: 1800,
      doc: 'OAuth token time-to-live (in seconds) for subscriptions management pages',
      env: 'SUBSCRIPTIONS_MANAGEMENT_TOKEN_TTL',
      format: 'nat',
    },
    managementUrl: {
      default: 'http://localhost:3031',
      doc: 'The publicly visible URL of the subscription management server',
      env: 'SUBSCRIPTIONS_MANAGEMENT_URL',
      format: String,
    },
    allowUnauthenticatedRedirects: {
      default: true,
      doc: 'Whether to allow any redirects to Payments for an unauthenticated user',
      env: 'SUBSCRIPTIONS_UNAUTHED_REDIRECTS',
      format: Boolean,
    },
    useFirestoreProductConfigs: {
      default: false,
      doc: 'Feature flag on whether to expect Firestore (and not Stripe metadata) based product and plan configurations',
      env: 'SUBSCRIPTIONS_FIRESTORE_CONFIGS_ENABLED',
      format: Boolean,
    },
    usePaymentsNextSubscriptionManagement: {
      default: true,
      doc: 'Whether to redirect to the new Subscription Management Page',
      env: 'FEATURE_FLAGS_PAYMENTS_NEXT_SUBSCRIPTION_MANAGEMENT',
      format: Boolean,
    },
  },
  sync_tokenserver_url: {
    default: 'http://localhost:8000',
    doc: 'The url of the Firefox Sync tokenserver',
    env: 'SYNC_TOKENSERVER_URL',
    format: 'url',
  },
  use_https: false,
  l10n: {
    baseUrl: {
      default: '/settings/static',
      doc: 'The path (or url) where ftl files are held.',
      env: 'L10N_BASE_URL',
    },
  },
}));

// Name this process after the script that started it.
conf.set('process_type', path.basename(process.argv[1], '.js'));

// Always send CSP headers in development mode
if (conf.get('env') === 'development') {
  conf.set('csp.enabled', true);
  // Enable the in-progress React "pair2" pairing rewrite locally so it is
  // available for development/testing. It remains gated (default off) in
  // stage/prod unless REACT_CONVERSION_PAIR2_ROUTES is set.
  conf.set('showReactApp.pair2Routes', true);
}

const DEV_CONFIG_PATH = path.join(__dirname, '..', 'config', 'local.json');
let files;

// handle configuration files.  you can specify a CSV list of configuration
// files to process, which will be overlayed in order, in the CONFIG_FILES
// environment variable
if (process.env.CONFIG_FILES && process.env.CONFIG_FILES.trim() !== '') {
  files = process.env.CONFIG_FILES.split(',').filter(fs.existsSync);
} else if (fs.existsSync(DEV_CONFIG_PATH)) {
  files = [DEV_CONFIG_PATH];
}

if (files) {
  conf.loadFile(files);
}

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = conf.get('env');
}

if (!conf.has('public_url')) {
  conf.set('public_url', 'https://' + conf.get('issuer'));
}

if (!conf.has('static_resource_url')) {
  conf.set('static_resource_url', conf.get('public_url'));
}

// special handling of HTTP_PROXY env var
if (process.env.HTTP_PROXY) {
  const p = process.env.HTTP_PROXY.split(':');
  conf.set('http_proxy.host', p[0]);
  conf.set('http_proxy.port', p[1]);
}

// But under the covers... OpenID and OAuth libraries need
// HTTP_PROXY_HOST, HTTP_PROXY_PORT, HTTPS_PROXY_HOST and HTTPS_PROXY_PORT
if (conf.has('http_proxy.host')) {
  process.env.HTTP_PROXY_HOST = conf.get('http_proxy.host');
  process.env.HTTPS_PROXY_HOST = conf.get('http_proxy.host');
}

if (conf.has('http_proxy.port')) {
  process.env.HTTP_PROXY_PORT = conf.get('http_proxy.port');
  process.env.HTTPS_PROXY_PORT = conf.get('http_proxy.port');
}

// The sign-in page sends the browser to the oidc provider's authorization
// endpoint, so it needs HTTPS outside development (a provider on a loopback
// host is fine). Unlike the auth server's check, this one counts *.localhost
// as loopback: the browser resolves this URL, and browsers keep those names
// on loopback. The URL is in every visitor's page, so it can't hold a user
// name or password. The provider's name ends up in the page.
if (conf.get('oidcAuthConfig.enabled')) {
  const { name, authorizationEndpoint } = conf.get('oidcAuthConfig');
  if (authorizationEndpoint) {
    let endpoint;
    try {
      endpoint = new URL(authorizationEndpoint);
    } catch (e) {
      endpoint = undefined;
    }
    const loopback =
      !!endpoint &&
      (endpoint.hostname === 'localhost' ||
        endpoint.hostname.endsWith('.localhost') ||
        endpoint.hostname === '[::1]' ||
        /^127(\.\d{1,3}){3}$/.test(endpoint.hostname));
    if (
      !endpoint ||
      endpoint.username ||
      endpoint.password ||
      !(
        endpoint.protocol === 'https:' ||
        (endpoint.protocol === 'http:' &&
          (loopback || conf.get('env') === 'development'))
      )
    ) {
      throw new Error(
        "Config 'oidcAuthConfig.authorizationEndpoint' must be an https URL without a user name or password (http only on a loopback host or with NODE_ENV=development)"
      );
    }
  }
  // eslint-disable-next-line no-control-regex
  if (/[<>&"\u0000-\u001f\u007f]/.test(name)) {
    throw new Error(
      "Config 'oidcAuthConfig.name' must be plain text, without < > & \" or control characters"
    );
  }
}

// TODO: convict 6+ doesn't like the schema definition we've got
// for `scopedKeys.validation`. It doesn't cause runtime problems
// but fails validation. We should change it to pass validation.

// const options = {
//   strict: true,
// };

// validate the configuration based on the above specification
// conf.validate(options);
