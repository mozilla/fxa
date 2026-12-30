/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import convict from 'convict';
import fs from 'fs';
import { makeRedisConfig } from '@fxa/shared/db/mysql/legacy/config';
import { tracingConfig } from '@fxa/shared/otel';
import { CloudTasksConvictConfigFactory } from '@fxa/shared/cloud-tasks';
import path from 'path';
import url from 'url';

import { makeConvictMySQLConfig as makeMySQLConfig } from '@fxa/shared/db/mysql/core';
import {
  configuredOidcAlgs,
  isAllowedOidcUrl,
  isPlainProviderName,
  OIDC_ASYMMETRIC_ALGS,
} from '../lib/routes/utils/oidc';

const DEFAULT_SUPPORTED_LANGUAGES = require('./supportedLanguages');
const ONE_DAY = 1000 * 60 * 60 * 24;
const FIVE_MINUTES = 1000 * 60 * 5;

convict.addFormats(require('convict-format-with-moment'));
convict.addFormats(require('convict-format-with-validator'));

// A lenient on/off switch, read the same way as the content server's "switch"
// format: '', '0', 'false', 'no' and 'off' (any case) turn it off, any other
// value turns it on. Convict's Boolean only treats 'false' as off.
convict.addFormat({
  name: 'switch',
  validate: (value: unknown) => {
    if (typeof value !== 'boolean') {
      throw new Error('must be a boolean');
    }
  },
  coerce: (value: unknown) =>
    !/^(|0|false|no|off)$/i.test(String(value).trim()),
});

const convictConf = convict({
  env: {
    doc: 'The current node.js environment',
    default: 'prod',
    format: ['dev', 'test', 'stage', 'prod'],
    env: 'NODE_ENV',
  },
  apiVersion: {
    doc: 'Number part of versioned endpoints - ex: /v1/account/status',
    format: Number,
    default: 1,
    env: 'AUTH_API_VERSION',
  },
  authStrategies: {
    verifiedSessionToken: {
      skipEmailVerifiedCheckForRoutes: {
        default: '',
        doc: 'A regex that defines the routes that should skip the email verification check.',
        env: 'AUTH_STRATEGIES__VERIFIED_SESSION_TOKEN__SKIP_EMAIL_CHECK_FOR_ROUTES',
        format: String,
      },
      skipTokenVerifiedCheckForRoutes: {
        default: '',
        doc: 'A regex that defines the routes that should skip the token verified check.',
        env: 'AUTH_STRATEGIES__VERIFIED_SESSION_TOKEN__SKIP_TOKEN_VERIFIED_CHECK_FOR_ROUTES',
        format: String,
      },
      skipAalCheckForRoutes: {
        default: '',
        doc: 'A regex that defines the routes that should skip the account assurance level check.',
        env: 'AUTH_STRATEGIES__VERIFIED_SESSION_TOKEN__SKIP_AAL_CHECK_FOR_ROUTES',
        format: String,
      },
    },
  },
  sessionTokenHandle: {
    key: {
      default: 'YOU MUST CHANGE ME',
      doc: 'HMAC key used to derive the opaque session-token handles returned in place of raw sessionTokenIds on the attached-clients and sessions endpoints. A raw sessionTokenId is a bearer credential, so it must never be emitted.',
      env: 'SESSION_TOKEN_HANDLE_KEY',
      format: String,
    },
  },
  // TODO: Remove this after we have synchronized login records to Firestore
  firestore: {
    credentials: {
      client_email: {
        default: 'test@localtest.com',
        doc: 'GCP Client key credential',
        env: 'FIRESTORE_CLIENT_EMAIL_CREDENTIAL',
        format: String,
      },
      private_key: {
        default: '',
        doc: 'GCP Private key credential',
        env: 'FIRESTORE_PRIVATE_KEY_CREDENTIAL',
        format: String,
      },
    },
    enabled: {
      default: true,
      doc: 'Whether to use firestore',
      env: 'FIRESTORE_ENABLED',
      format: Boolean,
    },
    keyFilename: {
      default: path.resolve(__dirname, 'secret-key.json'),
      doc: 'Path to GCP key file',
      env: 'FIRESTORE_KEY_FILE',
      format: String,
    },
    prefix: {
      default: 'fxa-eb-',
      doc: 'Firestore collection prefix',
      env: 'FIRESTORE_COLLECTION_PREFIX',
      format: String,
    },
    projectId: {
      default: '',
      doc: 'GCP Project id',
      env: 'FIRESTORE_PROJECT_ID',
      format: String,
    },
  },
  // Prefixed with service name to disambiguate from above firestore config
  authFirestore: {
    credentials: {
      client_email: {
        default: 'test@localtest.com',
        doc: 'GCP Client key credential',
        env: 'AUTH_FIRESTORE_CLIENT_EMAIL_CREDENTIAL',
        format: String,
      },
      private_key: {
        default: '',
        doc: 'GCP Private key credential',
        env: 'AUTH_FIRESTORE_PRIVATE_KEY_CREDENTIAL',
        format: String,
      },
    },
    keyFilename: {
      default: path.resolve(__dirname, 'secret-key.json'),
      doc: 'Path to GCP key file',
      env: 'AUTH_FIRESTORE_KEY_FILE',
      format: String,
    },
    prefix: {
      default: 'fxa-auth-',
      doc: 'Firestore collection prefix',
      env: 'AUTH_FIRESTORE_COLLECTION_PREFIX',
      format: String,
    },
    projectId: {
      default: '',
      doc: 'GCP Project id',
      env: 'AUTH_FIRESTORE_PROJECT_ID',
      format: String,
    },
    ebPrefix: {
      default: 'fxa-eb-',
      doc: 'Event broker Firestore collection prefix',
      env: 'AUTH_EB_FIRESTORE_COLLECTION_PREFIX',
      format: String,
    },
  },
  pubsub: {
    audience: {
      default: 'example.com',
      doc: 'PubSub JWT Audience for incoming Push Notifications',
      env: 'PUBSUB_AUDIENCE',
      format: String,
    },
    authenticate: {
      default: true,
      doc: 'Authenticate that incoming Push Notification originate from Google',
      env: 'PUBSUB_AUTHENTICATE',
      format: Boolean,
    },
    verificationToken: {
      default: '',
      doc: 'PubSub Verification Token for incoming Push Notifications',
      env: 'PUBSUB_VERIFICATION_TOKEN',
      format: String,
    },
  },
  geodb: {
    dbPath: {
      doc: 'Path to the maxmind database file',
      default: path.resolve(
        __dirname,
        '../../../libs/shared/geodb/db/cities-db.mmdb'
      ),
      env: 'GEODB_DBPATH',
      format: String,
    },
    enabled: {
      doc: 'kill-switch for geodb',
      default: true,
      env: 'GEODB_ENABLED',
      format: Boolean,
    },
    logAccuracy: {
      doc: 'emit log lines for accuracy and confidence',
      default: false,
      env: 'GEODB_LOG_ACCURACY',
      format: Boolean,
    },
    locationOverride: {
      doc: 'override for forcing location',
      format: Object,
      default: {},
      env: 'GEODB_LOCATION_OVERRIDE',
    },
  },
  geoEligibility: {
    rules: {
      doc: 'Mapping of features to country codes that are allowed to see the feature',
      format: Object,
      default: {}, // ex. { "FEATURE_NAME": ["US"] }
      env: 'GEO_ELIGIBILITY_RULES',
    },
  },
  appleAuthConfig: {
    clientId: {
      default: 'com.mozilla.firefox.accounts.auth',
      env: 'APPLE_AUTH_CLIENT_ID',
      format: String,
      doc: 'Apple auth client id',
    },
    clientSecret: {
      default: 'SSHH',
      env: 'APPLE_AUTH_CLIENT_SECRET',
      format: String,
      doc: 'Apple auth client secret',
    },
    keyId: {
      default: '',
      env: 'APPLE_AUTH_KEY_ID',
      format: String,
      doc: 'Apple auth key id',
    },
    redirectUri: {
      default:
        'https://localhost.dev:3030/post_verify/third_party_auth/callback',
      env: 'APPLE_AUTH_REDIRECT_URI',
      format: String,
      doc: 'Apple auth redirect uri',
    },
    privateKey: {
      default: '',
      env: 'APPLE_AUTH_PRIVATE_KEY',
      format: String,
      doc: 'Apple auth private key',
    },
    teamId: {
      default: '',
      env: 'APPLE_AUTH_TEAM_ID',
      format: String,
      doc: 'Apple auth team id',
    },
    tokenEndpoint: {
      default: 'https://appleid.apple.com/auth/token',
      env: 'APPLE_AUTH_TOKEN_ENDPOINT',
      format: String,
      doc: 'Apple auth token endpoint',
    },
    issuer: {
      default: 'https://appleid.apple.com',
      env: 'APPLE_AUTH_ISSUER',
      format: String,
      doc: 'Expected id_token issuer when jwksUri is set',
    },
    jwksUri: {
      default: '',
      env: 'APPLE_AUTH_JWKS_URI',
      format: String,
      doc: 'When set, verify id_tokens against this JWKS instead of Apple-published keys and skip the client-secret JWT. Local mock IdP only.',
    },
    securityEventsClientIds: {
      default: ['com.mozilla.firefox.accounts.auth'],
      env: 'APPLE_AUTH_SECURITY_EVENTS_CLIENT_IDS',
      format: Array,
      doc: 'Apple auth security events client ids',
    },
  },
  googleAuthConfig: {
    clientId: {
      default:
        '218517873053-th4taguk9dvf03rrgk8sigon84oigf5l.apps.googleusercontent.com',
      env: 'GOOGLE_AUTH_CLIENT_ID',
      format: String,
      doc: 'Google auth client id',
    },
    clientSecret: {
      default: 'SSHH',
      env: 'GOOGLE_AUTH_CLIENT_SECRET',
      format: String,
      doc: 'Google auth client secret',
    },
    redirectUri: {
      default: 'http://localhost:3030/post_verify/third_party_auth/callback',
      env: 'GOOGLE_AUTH_REDIRECT_URI',
      format: String,
      doc: 'Google auth redirect uri',
    },
    tokenEndpoint: {
      default: 'https://oauth2.googleapis.com/token',
      env: 'GOOGLE_AUTH_TOKEN_ENDPOINT',
      format: String,
      doc: 'Google auth token endpoint',
    },
    issuer: {
      default: 'https://accounts.google.com',
      env: 'GOOGLE_AUTH_ISSUER',
      format: String,
      doc: 'Expected id_token issuer when jwksUri is set',
    },
    jwksUri: {
      default: '',
      env: 'GOOGLE_AUTH_JWKS_URI',
      format: String,
      doc: 'When set, verify id_tokens against this JWKS instead of Google-published certs. Local mock IdP only.',
    },
    securityEventsClientIds: {
      default: [
        '218517873053-th4taguk9dvf03rrgk8sigon84oigf5l.apps.googleusercontent.com',
      ],
      env: 'GOOGLE_AUTH_SECURITY_EVENTS_CLIENT_IDS',
      format: Array,
      doc: 'Google auth security events client ids',
    },
  },
  oidcAuthConfig: {
    enabled: {
      default: false,
      env: 'OIDC_AUTH_ENABLED',
      format: 'switch',
      doc: 'WARNING: a new link is made by email, so whoever can get an address marked verified at the provider signs in to the Mozilla account with that address (with two-step authentication it still asks for the code, but the link is made). Turn this on only if no user can set or change an email there without proving they own it, and emails from brokered identity providers and user federation (LDAP) are not taken as verified. Whoever administers users at the provider can sign in to any matching Mozilla account, so turn this on only if you trust them that far. A link made this way stays after the email is fixed: remove it in Settings or with the admin panel\'s Unlink, then sign out its sessions (Settings > Connected services, or a password change), which unlinking doesn\'t end. Startup logs linked_account.oidc_links_by_email as a reminder. Allows sign-in with a self-hosted OpenID Connect provider (provider "oidc"). Off when empty, 0, false, no or off (any case), any other value is on; the content server reads OIDC_AUTH_ENABLED the same way, and the same OIDC_AUTH_* variables for the button. Some providers send email_verified=false by default, which makes linking fail. An existing link signs in by issuer and sub alone, so it works without an email claim; an email claim that is there must be a valid address, or the sign-in is refused. A new account also needs an address that signup accepts. Needs an issuer and a client id, checked at startup',
    },
    name: {
      default: '',
      env: 'OIDC_AUTH_NAME',
      format: (value: unknown) => {
        if (!isPlainProviderName(value)) {
          throw new Error(
            'must be plain text, without < > & " or control characters'
          );
        }
      },
      doc: 'The provider name in the "new account linked" email (default "OpenID Connect"). The content server reads its own OIDC_AUTH_NAME for the button, the linked accounts settings and the "Create password to sync" page: set the same name on both',
    },
    issuer: {
      default: '',
      env: 'OIDC_AUTH_ISSUER',
      format: String,
      doc: "The issuer, exactly as in its id_tokens; the endpoints left empty come from its /.well-known/openid-configuration. Needs HTTPS outside NODE_ENV=dev, except on a loopback host (localhost, 127.0.0.0/8 or [::1]; not *.localhost, which the auth server resolves through the system resolver). It and the endpoints may not include a user name or password. The provider's sub must be stable and never reused for another user: don't configure an email- or username-based subject, since whoever is later given a sub signs in to the account linked to it. The links are stored per issuer: after a change, the users link again by email. Settings shows one entry per provider, and the old rows can be deleted with DELETE FROM linkedAccounts WHERE providerId = 3 AND id NOT LIKE '<hash>:%', where <hash> is the first 16 hex digits of the SHA-256 of the new issuer",
    },
    tokenEndpoint: {
      default: '',
      env: 'OIDC_AUTH_TOKEN_ENDPOINT',
      format: String,
      doc: "Token endpoint, overrides discovery. Needs HTTPS like the issuer. With both this and jwksUri set, discovery isn't fetched, so the discovery document's issuer isn't compared, the S256 warning isn't logged, and an authorization response without an iss is accepted (an iss that is there is still checked)",
    },
    jwksUri: {
      default: '',
      env: 'OIDC_AUTH_JWKS_URI',
      format: String,
      doc: "JWKS for the id_token signatures, overrides discovery. Needs HTTPS like the issuer. With both this and tokenEndpoint set, discovery isn't fetched: see tokenEndpoint for the checks that are then left out",
    },
    idTokenSigningAlgs: {
      default: [] as string[],
      env: 'OIDC_AUTH_ID_TOKEN_SIGNING_ALGS',
      format: Array,
      doc: `The id_token signature algorithms accepted, e.g. RS256,ES256; empty takes the discovery document's id_token_signing_alg_values_supported, or RS256. Only asymmetric algorithms (${OIDC_ASYMMETRIC_ALGS.join(', ')}) can be listed, checked at startup`,
    },
    clientId: {
      default: '',
      env: 'OIDC_AUTH_CLIENT_ID',
      format: String,
      doc: 'Client id at the provider, the id_token audience',
    },
    clientSecret: {
      default: '',
      env: 'OIDC_AUTH_CLIENT_SECRET',
      format: String,
      doc: 'Client secret at the provider (client_secret_post); leave empty for a public client. The code is only bound to the browser if the provider checks the PKCE challenge, so make its client require S256 (in Keycloak, pkce.code.challenge.method=S256); a discovery document without S256 in code_challenge_methods_supported is logged as linked_account.oidc_pkce_s256_not_offered',
      sensitive: true,
    },
    redirectUri: {
      default:
        'http://localhost:3030/post_verify/third_party_auth/callback?provider=oidc',
      env: 'OIDC_AUTH_REDIRECT_URI',
      format: String,
      doc: 'Redirect uri registered at the provider. It must be the same as the content server sends (its OIDC_AUTH_REDIRECT_URI), or the code exchange fails',
    },
  },
  googleMapsApiKey: {
    default: '',
    env: 'GOOGLE_MAPS_APIKEY',
    format: String,
    doc: 'Google Maps Services API key',
  },
  log: {
    app: {
      default: 'fxa-auth-server',
      env: 'LOG_APP_NAME',
    },
    level: {
      default: 'info',
      env: 'LOG_LEVEL',
    },
    fmt: {
      format: ['heka', 'pretty'],
      default: 'heka',
      env: 'LOG_FORMAT',
    },
  },
  amplitude: {
    enabled: {
      default: true,
      doc: 'Enable Amplitude event logging',
      env: 'AMPLITUDE_ENABLED',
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
  publicUrl: {
    format: 'url',
    default: 'http://localhost:9000',
    env: 'PUBLIC_URL',
  },
  domain: {
    format: 'url',
    doc: 'Derived automatically from publicUrl',
    default: undefined,
  },
  secretKeyFile: {
    format: String,
    default: path.resolve(__dirname, '../config/secret-key.json'),
    env: 'SECRET_KEY_FILE',
  },
  publicKeyFile: {
    format: String,
    default: path.resolve(__dirname, '../config/public-key.json'),
    env: 'PUBLIC_KEY_FILE',
  },
  oldPublicKeyFile: {
    format: String,
    doc: 'Previous publicKeyFile, used for key rotation',
    default: undefined,
    env: 'OLD_PUBLIC_KEY_FILE',
  },
  vapidKeysFile: {
    doc: 'Keys to use for VAPID in push notifications',
    format: String,
    default: path.resolve(__dirname, '../config/vapid-keys.json'),
    env: 'VAPID_KEYS_FILE',
  },
  database: {
    mysql: {
      auth: makeMySQLConfig('AUTH', 'fxa'),
    },
  },
  listen: {
    host: {
      doc: 'The ip address the server should bind',
      default: 'localhost',
      format: String,
      env: 'IP_ADDRESS',
    },
    port: {
      doc: 'The port the server should bind',
      default: 9000,
      format: 'port',
      env: 'PORT',
    },
  },
  contentServer: {
    url: {
      doc: 'The url of the corresponding fxa-content-server instance',
      default: 'http://localhost:3030',
      env: 'CONTENT_SERVER_URL',
    },
  },
  smtp: {
    api: {
      host: {
        doc: 'host for test/mail_helper.js',
        default: 'localhost',
        env: 'MAILER_HOST',
      },
      port: {
        doc: 'port for test/mail_helper.js',
        default: 9001,
        env: 'MAILER_PORT',
      },
    },
    brandMessagingMode: {
      doc: 'The type of messaging to show. Options are prelaunch, postlaunch, or none',
      format: String,
      default: 'none',
      env: 'BRAND_MESSAGING_MODE',
    },
    host: {
      doc: 'SMTP host for sending email',
      default: 'localhost',
      env: 'SMTP_HOST',
    },
    port: {
      doc: 'SMTP port',
      default: 25,
      env: 'SMTP_PORT',
    },
    secure: {
      doc: 'Connect to SMTP host securely',
      default: false,
      env: 'SMTP_SECURE',
    },
    ignoreTLS: {
      doc: 'Ignore STARTTLS even if the server advertises it (needed for local mail helper)',
      format: Boolean,
      default: false,
      env: 'SMTP_IGNORE_TLS',
    },
    user: {
      doc: 'SMTP username',
      format: String,
      default: undefined,
      env: 'SMTP_USER',
    },
    password: {
      doc: 'SMTP password',
      format: String,
      default: undefined,
      env: 'SMTP_PASS',
    },
    sender: {
      doc: 'email address of the sender',
      default: 'Mozilla <no-reply@lcip.org>',
      env: 'SMTP_SENDER',
    },
    pool: {
      default: false,
      doc: 'Should pooling be enabled for sending mail?',
      env: 'SMTP_POOL',
      format: Boolean,
    },
    maxMessages: {
      default: 10,
      doc: 'Maximum number of messages to be sent via nodemailer before a new SES SMTP connection is made',
      env: 'SMTP_MAX_MESSAGES',
      format: Number,
    },
    maxConnections: {
      default: 2,
      doc: 'Maximum number of simultaneous connections to make against the SES SMTP server',
      env: 'SMTP_MAX_CONNECTIONS',
      format: Number,
    },
    sendingRate: {
      default: 1000,
      doc: 'Maximum number of ses messages to send per second.',
      env: 'SMTP_MAX_SENDING_RATE',
      format: Number,
    },
    prependVerificationSubdomain: {
      enabled: {
        doc: 'Flag to prepend a verification subdomain to verification emails',
        default: false,
        env: 'PREPEND_VERIFICATION_SUBDOMAIN_ENABLED',
      },
      subdomain: {
        doc: 'Prepend this subdomain',
        format: String,
        default: 'confirm',
        env: 'PREPEND_VERIFICATION_SUBDOMAIN_SUBDOMAIN',
      },
    },
    firefoxDesktopUrl: {
      doc: 'url to download Firefox page',
      format: String,
      default:
        'https://firefox.com?utm_content=registration-confirmation&utm_medium=email&utm_source=fxa',
    },
    androidUrl: {
      doc: 'url to Android product page',
      format: String,
      default: 'https://mzl.la/email-appdownload',
    },
    iosUrl: {
      doc: 'url to IOS product page',
      format: String,
      default: 'https://mzl.la/email-appdownload',
    },
    mozillaSupportUrl: {
      doc: 'url to general Mozilla support page',
      format: String,
      default: 'https://support.mozilla.org',
    },
    supportUrl: {
      doc: 'url to Mozilla account support page',
      format: String,
      default:
        'https://support.mozilla.org/kb/im-having-problems-my-firefox-account',
    },
    subscriptionSupportUrl: {
      doc: 'url to Mozilla subscription support page',
      format: String,
      default: 'https://support.mozilla.org/products',
    },
    redirectDomain: {
      doc: 'Domain that mail urls are allowed to redirect to',
      format: String,
      default: 'firefox.com',
      env: 'REDIRECT_DOMAIN',
    },
    privacyUrl: {
      doc: 'url to Mozilla Accounts privacy page',
      format: String,
      default: 'https://www.mozilla.org/privacy/mozilla-accounts/',
    },
    twoFactorSupportUrl: {
      doc: 'url to support page about two factor auth',
      format: String,
      default:
        'https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication',
    },
    passkeySupportUrl: {
      doc: 'url to support article about passkeys and Firefox Sync',
      format: String,
      default: 'https://support.mozilla.org/kb/use-passkey-mozilla-account',
      env: 'PASSKEY_SUPPORT_URL',
    },
    reviewActivitySupportUrl: {
      doc: 'url to support article about reviewing Mozilla account activity',
      format: String,
      default:
        'https://support.mozilla.org/kb/review-mozilla-account-activity-and-protect-data',
      env: 'REVIEW_ACTIVITY_SUPPORT_URL',
    },
    passwordManagerInfoUrl: {
      doc: 'url to Firefox password manager information',
      format: String,
      default:
        'https://support.mozilla.org/kb/password-manager-remember-delete-change-and-import#w_viewing-and-deleting-passwords',
    },
    subscriptionTermsUrl: {
      default:
        'https://www.mozilla.org/about/legal/terms/subscription-services',
      doc: 'Subscription terms and cancellation policy URL',
      env: 'SUBSCRIPTION_TERMS_URL',
      format: String,
    },
    subscriptionSettingsUrl: {
      default: 'https://payments.firefox.com/',
      doc: 'Subscriptions management URL',
      env: 'PAYMENTS_NEXT_HOSTED_URL',
      format: String,
    },
    unsubscribeUrl: {
      doc: 'URL to unsubscribe from MoCo and MoFo emails',
      format: String,
      env: 'UNSUBSCRIBE_EMAIL_LISTS_URL',
      default:
        'https://privacyportal.onetrust.com/webform/1350748f-7139-405c-8188-22740b3b5587/4ba08202-2ede-4934-a89e-f0b0870f95f0',
    },
    defaultSurveyUrl: {
      doc: 'The default survey link',
      format: String,
      default:
        'https://survey.alchemer.com/s3/6534408/Privacy-Security-Product-Cancellation-of-Service-Q4-21',
    },
    sesConfigurationSet: {
      doc:
        'AWS SES Configuration Set for SES Event Publishing. If defined, ' +
        'X-SES-MESSAGE-TAGS headers will be added to emails. Only ' +
        'intended for Production/Stage use.',
      format: String,
      default: '',
      env: 'SES_CONFIGURATION_SET',
    },
    bounces: {
      enabled: {
        doc: 'Flag to enable checking for bounces before sending email',
        format: Boolean,
        default: true,
        env: 'BOUNCES_ENABLED',
      },
      complaint: {
        doc: 'Tiers of max allowed complaints per amount of milliseconds',
        format: Object,
        default: {
          // 0 are allowed in the past day.
          // 1 is allowed in the past year.
          0: ONE_DAY,
          1: 365 * ONE_DAY,
        },
        env: 'BOUNCES_COMPLAINT',
      },
      hard: {
        doc: 'Tiers of max allowed hard bounces per amount of milliseconds',
        format: Object,
        default: {
          // # of bounces allowed : time since last bounce
          0: 3 * FIVE_MINUTES,
          1: ONE_DAY,
        },
        env: 'BOUNCES_HARD',
      },
      soft: {
        doc: 'Tiers of max allowed soft bounces per amount of milliseconds',
        format: Object,
        default: {
          0: FIVE_MINUTES,
        },
        env: 'BOUNCES_SOFT',
      },
      ignoreTemplates: {
        doc: 'Always ignore bounces from these email templates',
        format: Array,
        default: ['verifyLoginCode', 'verifyLogin', 'recovery', 'unblockCode'],
        env: 'BOUNCES_IGNORE_TEMPLATES',
      },
      deleteAccount: {
        doc: 'Flag to enable deleting account on email bounce.',
        format: Boolean,
        default: true,
        env: 'BOUNCES_DELETE_ACCOUNT',
      },
      emailAliasNormalization: {
        default: JSON.stringify([
          { domain: 'mozilla.com', regex: '\\+.*', replace: '' },
        ]),
        doc: 'List of email domain configurations for alias normalization. Each entry should have domain, regex, and replace properties. The replace value is used for the root email (strip alias), and can be overridden with a wildcard pattern at runtime. Example: [{domain: "mozilla.com", regex: "\\+.*", replace: "" }].',
        env: 'BOUNCES_EMAIL_ALIAS_NORMALIZATION',
        format: String,
      },
      aliasCheckEnabled: {
        doc: 'Flag to enable checking email bounces on normalized email aliases',
        format: Boolean,
        default: false,
        env: 'BOUNCES_ALIAS_CHECK_ENABLED',
      },
    },
    connectionTimeout: {
      doc: 'Milliseconds to wait for the connection to establish (default is 2 minutes)',
      format: 'int',
      default: 120000,
      env: 'SMTP_CONNECTION_TIMEOUT',
    },
    greetingTimeout: {
      doc: 'Milliseconds to wait for the greeting after connection is established (default is 30 seconds)',
      format: 'int',
      default: 30000,
      env: 'SMTP_GREETING_TIMEOUT',
    },
    socketTimeout: {
      doc: 'Milliseconds of inactivity to allow (default is 10 minutes)',
      format: 'int',
      default: 600000,
      env: 'SMTP_SOCKET_TIMEOUT',
    },
    dnsTimeout: {
      doc: 'Milliseconds to wait for DNS requests to be resolved (default is 30 seconds)',
      format: 'int',
      default: 30000,
      env: 'SMTP_DNS_TIMEOUT',
    },
    retry: {
      maxAttempts: {
        doc: 'Maximum number of attempts for sending an email IF it fails. 1 means 1 additional attempt after the initial failure.',
        format: 'int',
        default: 3,
        env: 'SMTP_RETRY_MAX_RETRIES',
      },
      backOffMs: {
        doc: `Number of milliseconds to exponentially back off when retrying sending an email.`,
        format: 'int',
        default: 200,
        env: 'SMTP_RETRY_BACKOFF_MS',
      },
      jitter: {
        doc: 'Jitter factor (0-1) to add randomness to backoff timing. 0 = no jitter, 1 = up to 100% jitter.',
        format: Number,
        default: 0.3,
        env: 'SMTP_RETRY_JITTER',
      },
      maxDelayMs: {
        doc: 'Maximum delay in milliseconds to cap the backoff at.',
        format: 'int',
        default: 1000 * 10, // 10 seconds maximum delay
        env: 'SMTP_RETRY_MAX_DELAY_MS',
      },
    },
    metricsEnabled: {
      doc: 'Flag to enable UTM metrics for SMTP links',
      format: Boolean,
      default: true,
      env: 'SMTP_METRICS_ENABLED',
    },
  },
  maxEventLoopDelay: {
    doc: 'Max event-loop delay before which incoming requests are rejected',
    default: 0,
    env: 'MAX_EVENT_LOOP_DELAY',
  },
  scrypt: {
    maxPending: {
      doc: 'Max number of scrypt hash operations that can be pending',
      default: 0,
      env: 'SCRYPT_MAX_PENDING',
    },
  },
  i18n: {
    defaultLanguage: {
      format: String,
      default: 'en',
      env: 'DEFAULT_LANG',
    },
    supportedLanguages: {
      format: Array,
      default: DEFAULT_SUPPORTED_LANGUAGES,
      env: 'SUPPORTED_LANGS',
    },
  },
  redis: makeRedisConfig(),
  subhubServerMessaging: {
    region: {
      doc: 'The region where the queues live',
      format: String,
      env: 'SUBHUB_REGION',
      default: '',
    },
    subhubUpdatesQueueUrl: {
      doc: 'The queue URL to use (should include https://sqs.<region>.amazonaws.com/<account-id>/<queue-name>)',
      format: String,
      env: 'SUBHUB_QUEUE_URL',
      default: '',
    },
  },
  tokenLifetimes: {
    accountResetToken: {
      format: 'duration',
      env: 'ACCOUNT_RESET_TOKEN_TTL',
      default: '15 minutes',
    },
    passwordForgotToken: {
      format: 'duration',
      env: 'PASSWORD_FORGOT_TOKEN_TTL',
      default: '24 hours',
    },
    passwordChangeToken: {
      format: 'duration',
      env: 'PASSWORD_CHANGE_TOKEN_TTL',
      default: '15 minutes',
    },
    sessionTokenWithoutDevice: {
      doc: 'Maximum age for session tokens without a device record, specify zero to disable',
      format: 'duration',
      env: 'SESSION_TOKEN_WITHOUT_DEVICE_TTL',
      default: '4 weeks',
    },
  },
  tokenPruning: {
    enabled: {
      doc: 'Turn on pruning for tokens',
      format: Boolean,
      default: true,
      env: 'TOKEN_PRUNING_ENABLED',
    },
    maxAge: {
      doc: 'Age at which to prune. (Set to 0 to disable token pruning)',
      format: 'duration',
      default: '1 month',
      env: 'TOKEN_PRUNING_MAX_AGE',
    },
  },
  verifierVersion: {
    doc: 'verifer version for new and changed passwords',
    format: 'int',
    env: 'VERIFIER_VERSION',
    default: 1,
  },
  snsTopicArn: {
    doc: 'Amazon SNS topic on which to send account event notifications. Set to "disabled" to turn off the notifier',
    format: String,
    env: 'SNS_TOPIC_ARN',
    default: '',
  },
  snsTopicEndpoint: {
    doc: 'Amazon SNS topic endpoint',
    format: String,
    env: 'SNS_TOPIC_ENDPOINT',
    default: undefined,
  },
  emailNotifications: {
    region: {
      doc: 'The region where the queues live, most likely the same region we are sending email e.g. us-east-1, us-west-2',
      format: String,
      env: 'BOUNCE_REGION',
      default: '',
    },
    bounceQueueUrl: {
      doc: 'The bounce queue URL to use (should include https://sqs.<region>.amazonaws.com/<account-id>/<queue-name>)',
      format: String,
      env: 'BOUNCE_QUEUE_URL',
      default: '',
    },
    complaintQueueUrl: {
      doc: 'The complaint queue URL to use (should include https://sqs.<region>.amazonaws.com/<account-id>/<queue-name>)',
      format: String,
      env: 'COMPLAINT_QUEUE_URL',
      default: '',
    },
    deliveryQueueUrl: {
      doc: 'The email delivery queue URL to use (should include https://sqs.<region>.amazonaws.com/<account-id>/<queue-name>)',
      format: String,
      env: 'DELIVERY_QUEUE_URL',
      default: '',
    },
    deliveryDelayQueueUrl: {
      doc: 'The email delivery delay queue URL to use (should include https://sqs.<region>.amazonaws.com/<account-id>/<queue-name>)',
      format: String,
      env: 'DELIVERY_DELAY_QUEUE_URL',
      default: '',
    },
    notificationQueueUrl: {
      doc: 'Queue URL for notifications from fxa-email-service (eventually this will be the only email-related queue)',
      format: String,
      env: 'NOTIFICATION_QUEUE_URL',
      default: '',
    },
  },
  profileServerMessaging: {
    region: {
      doc: 'The region where the queues live',
      format: String,
      env: 'PROFILE_MESSAGING_REGION',
      default: '',
    },
    profileUpdatesQueueUrl: {
      doc: 'The queue URL to use (should include https://sqs.<region>.amazonaws.com/<account-id>/<queue-name>)',
      format: String,
      env: 'PROFILE_UPDATES_QUEUE_URL',
      default: '',
    },
  },
  profileServer: {
    url: {
      doc: 'The url of the corresponding fxa-profile-server instance',
      env: 'PROFILE_SERVER_URL',
      format: 'url',
      default: 'https://profile.accounts.firefox.com',
    },
    secretBearerToken: {
      default: 'YOU MUST CHANGE ME',
      doc: 'Secret for server-to-server bearer token auth for fxa-profile-server',
      env: 'PROFILE_SERVER_AUTH_SECRET_BEARER_TOKEN',
      format: 'String',
    },
  },
  useHttps: {
    doc: 'set to true to serve directly over https',
    env: 'USE_TLS',
    default: false,
  },
  keyPath: {
    doc: 'path to SSL key in PEM format if serving over https',
    env: 'TLS_KEY_PATH',
    default: path.resolve(__dirname, '../key.pem'),
  },
  certPath: {
    doc: 'path to SSL certificate in PEM format if serving over https',
    env: 'TLS_CERT_PATH',
    default: path.resolve(__dirname, '../cert.pem'),
  },
  lockoutEnabled: {
    doc: 'Is account lockout enabled',
    format: Boolean,
    env: 'LOCKOUT_ENABLED',
    default: false,
  },
  // A safety switch to disable device metadata updates,
  // in case problems with the client logic cause server overload.
  deviceUpdatesEnabled: {
    doc: 'Are updates to device metadata enabled?',
    format: Boolean,
    env: 'DEVICE_UPDATES_ENABLED',
    default: true,
  },
  // A safety switch to disable device-driven notifications,
  // in case problems with the client logic cause server overload.
  deviceNotificationsEnabled: {
    doc: 'Are device-driven notifications enabled?',
    format: Boolean,
    env: 'DEVICE_NOTIFICATIONS_ENABLED',
    default: true,
  },
  subhub: {
    enabled: {
      doc: 'Indicates whether talking to the SubHub server is enabled',
      format: Boolean,
      default: false,
      env: 'SUBHUB_ENABLED',
    },
    useStubs: {
      doc: 'Indicates whether to use stub methods for SubHub instead of talking to the server',
      format: Boolean,
      default: false,
      env: 'SUBHUB_USE_STUBS',
    },
    stubs: {
      plans: {
        doc: 'Stub data used for plans',
        format: Array,
        env: 'SUBHUB_STUB_PLANS',
        default: [],
      },
    },
    url: {
      doc: 'SubHub Server URL',
      format: 'url',
      default: 'https://subhub.services.mozilla.com/',
      env: 'SUBHUB_URL',
    },
    key: {
      doc: 'Authentication key to use when accessing SubHub server',
      format: String,
      default: 'YOU MUST CHANGE ME',
      env: 'SUBHUB_KEY',
    },
    customerCacheTtlSeconds: {
      doc: 'The number of seconds to cache a Stripe Customer response',
      format: 'int',
      default: 3600,
      env: 'SUBHUB_CUSTOMER_CACHE_TTL_SECONDS',
    },
    plansCacheTtlSeconds: {
      doc: 'The number of seconds to cache the list of plans from subhub',
      format: 'int',
      default: 64000000, // about a couple years
      env: 'SUBHUB_PLANS_CACHE_TTL_SECONDS',
    },
    stripeTaxRatesCacheTtlSeconds: {
      doc: 'The number of seconds to cache tax rates from Stripe',
      format: 'int',
      default: 64000000, // about a couple years
      env: 'SUBHUB_TAX_RATES_CACHE_TTL_SECONDS',
    },
  },
  subscriptions: {
    enabled: {
      doc: 'Indicates whether subscriptions APIs are enabled',
      format: Boolean,
      env: 'SUBSCRIPTIONS_ENABLED',
      default: false,
    },
    paymentsServer: {
      url: {
        doc: 'The url of the corresponding fxa-payments-server instance',
        env: 'PAYMENTS_SERVER_URL',
        format: 'url',
        default: 'https://subscriptions.firefox.com',
      },
    },
    paypalNvpSigCredentials: {
      enabled: {
        doc: 'Indicates whether PayPal APIs are enabled',
        format: Boolean,
        env: 'SUBSCRIPTIONS_PAYPAL_ENABLED',
        default: false,
      },
      sandbox: {
        doc: 'PayPal Sandbox mode',
        format: Boolean,
        env: 'PAYPAL_SANDBOX',
        default: true,
      },
      user: {
        doc: 'PayPal NVP API User name',
        format: String,
        default: 'user',
        env: 'PAYPAL_NVP_USER',
      },
      pwd: {
        doc: 'PayPal NVP API password',
        format: String,
        default: 'user',
        env: 'PAYPAL_NVP_PWD',
      },
      signature: {
        doc: 'PayPal NVP API signature',
        format: String,
        default: 'user',
        env: 'PAYPAL_NVP_SIGNATURE',
      },
    },
    appStore: {
      credentials: {
        doc: 'Map of AppStore Connect credentials by app bundle ID',
        format: Object,
        default: {
          // Cannot use an actual bundleId (e.g. 'org.mozilla.ios.FirefoxVPN') as the key
          // due to https://github.com/mozilla/node-convict/issues/250
          org_mozilla_ios_FirefoxVPN: {
            issuerId: 'issuer_id',
            serverApiKey: 'key',
            serverApiKeyId: 'key_id',
          },
        },
        env: 'APP_STORE_CREDENTIALS',
      },
      enabled: {
        doc: 'Indicates whether the App Store API is enabled',
        format: Boolean,
        default: false,
        env: 'SUBSCRIPTIONS_APP_STORE_API_ENABLED',
      },
      sandbox: {
        doc: 'Apple App Store Sandbox mode',
        format: Boolean,
        env: 'APP_STORE_SANDBOX',
        default: true,
      },
    },
    playApiServiceAccount: {
      credentials: {
        client_email: {
          default: 'test@localtest.com',
          doc: 'The email of the service account to use for Play API calls',
          env: 'SUBSCRIPTIONS_PLAY_CLIENT_EMAIL_CREDENTIAL',
          format: String,
        },
        private_key: {
          default: '',
          doc: 'The private key of the service account to use for Play API calls',
          env: 'SUBSCRIPTIONS_PLAY_PRIVATE_KEY_CREDENTIAL',
          format: String,
        },
      },
      keyFilename: {
        default: '',
        doc: 'Path to GCP key file',
        env: 'SUBSCRIPTIONS_PLAY_KEY_FILE',
        format: String,
      },
      projectId: {
        default: '',
        doc: 'GCP Project id for Play Store Account',
        env: 'SUBSCRIPTIONS_PLAY_API_PROJECT_ID',
        format: String,
      },
      enabled: {
        doc: 'Indicates whether the Play API is enabled',
        format: Boolean,
        default: false,
        env: 'SUBSCRIPTIONS_PLAY_API_ENABLED',
      },
    },
    productConfigsFirestore: {
      enabled: {
        default: false,
        doc: 'Whether to use Firestore for product configurations',
        env: 'SUBSCRIPTIONS_FIRESTORE_CONFIGS_ENABLED',
        format: Boolean,
      },
      schemaValidation: {
        cdnUrlRegex: {
          default: ['^https://cdn.accounts.firefox.com'],
          doc: 'CDN URL Regex',
          env: 'SUBSCRIPTIONS_FIRESTORE_CONFIGS_CDN_URL_REGEX',
          format: Array,
        },
      },
    },
    sharedSecret: {
      doc: 'Shared secret for authentication between backend subscription services',
      format: String,
      default: 'YOU MUST CHANGE ME',
      env: 'SUBSCRIPTIONS_SHARED_SECRET',
    },
    stripeApiKey: {
      default: '',
      env: 'SUBHUB_STRIPE_APIKEY',
      format: String,
      doc: 'Stripe API key for direct Stripe integration',
    },
    stripeWebhookPayloadLimit: {
      default: 1048576,
      env: 'STRIPE_WEBHOOK_PAYLOAD_LIMIT',
      format: 'int',
      doc: 'The maximum payload size in bytes that will be accepted by the Stripe webhook endpoint',
    },
    stripeWebhookSecret: {
      default: '',
      env: 'STRIPE_WEBHOOK_SECRET',
      format: String,
      doc: 'A shared secret to authenticate Stripe webhook requests',
    },
    taxIds: {
      doc: 'Mapping of currency to tax ID to show on invoices.',
      format: Object,
      default: {
        EUR: 'EU1234',
        CHF: 'CH1234',
      },
      env: 'TAXIDS',
    },
    transactionalEmails: {
      // See also: https://jira.mozilla.com/browse/FXA-1148
      enabled: {
        doc: 'Indicates whether FxA sends transactional lifecycle emails for subscriptions (i.e. versus Marketing Cloud)',
        format: Boolean,
        env: 'SUBSCRIPTIONS_TRANSACTIONAL_EMAILS_ENABLED',
        default: true,
      },
    },
    unsupportedLocations: {
      doc: 'list of unsupported locations according to ToS',
      default: [
        'CN',
        'KP',
        'IR',
        'SY',
        'CU',
        'SD',
        'BY',
        'IQ',
        'OM',
        'RU',
        'TR',
        'TM',
        'AE',
      ],
      env: 'SUBSCRIPTIONS_UNSUPPORTED_LOCATIONS',
      format: Array,
    },
    freeAccessProgramJournal: {
      collectionName: {
        doc: 'Firestore collection holding the free-access-program reconciler journal.',
        format: String,
        env: 'FREE_ACCESS_PROGRAM_JOURNAL_COLLECTION_NAME',
        default: 'subplat-free-access-program-journal',
      },
    },
    freeAccessProgram: {
      enabled: {
        doc: 'Indicates whether the Free Access Program is enabled',
        format: Boolean,
        env: 'FREE_ACCESS_PROGRAM_ENABLED',
        default: false,
      },
      lookupTimeoutMs: {
        doc: 'Maximum time a subscription capability lookup waits for Free Access Program capabilities before returning without them',
        format: 'nat',
        env: 'FREE_ACCESS_PROGRAM_LOOKUP_TIMEOUT_MS',
        default: 1000,
      },
    },
  },
  currenciesToCountries: {
    doc: 'Mapping from ISO 4217 three-letter currency codes to list of ISO 3166-1 alpha-2 two-letter country codes: {"EUR": ["DE", "FR"], "USD": ["CA", "GB", "US" ]}  Requirement for only one currency per country. Tested at runtime. Must be uppercased.',
    format: Object,
    default: {
      USD: ['US', 'GB', 'NZ', 'MY', 'SG', 'CA', 'AS', 'GU', 'MP', 'PR', 'VI'],
      EUR: ['FR', 'DE'],
    },
    env: 'CURRENCIES',
  },
  oauth: {
    url: {
      format: 'url',
      doc: 'URL at which to verify OAuth tokens',
      default: 'http://localhost:9000',
      env: 'OAUTH_URL',
    },
    keepAlive: {
      format: Boolean,
      doc: 'Use HTTP keep-alive connections when talking to oauth server',
      env: 'OAUTH_KEEPALIVE',
      default: false,
    },
    clientIds: {
      doc: 'Mappings from client id to service name: { "id1": "name-1", "id2": "name-2" }',
      format: Object,
      default: {},
      env: 'OAUTH_CLIENT_IDS',
    },
    oldSyncClientIds: {
      doc: 'Client IDs of sync clients that migrated to OAuth. Used only by routes/oauth/token.js to label the account.signed metrics event service as "sync" for continuity with the retired BrowserID /certificate/sign flow',
      format: Array,
      default: ['5882386c6d801776', '1b1a3e44c54fbb58'],
      env: 'OAUTH_OLD_SYNC_CLIENT_IDS',
    },
    deviceManagementClientIds: {
      doc: 'OAuth client_ids whose refresh tokens may register, read, destroy, notify, read own commands, and invoke commands for devices. Replaces the legacy oldsync-scope-only gate so Firefox sign-ins without Sync can still manage devices.',
      format: Array,
      default: [
        '5882386c6d801776', // Firefox Desktop
        '1b1a3e44c54fbb58', // Firefox iOS
        '3332a18d142636cb', // Firefox Android (Fennec)
        'a2270f727f45f648', // Firefox Android (Fenix)
        '3c49430b43dfba77', // Android Components Reference Browser
      ],
      env: 'OAUTH_DEVICE_MANAGEMENT_CLIENT_IDS',
    },
    // A safety switch for disabling new signins/signups from particular clients,
    // as a hedge against unexpected client behaviour.
    disableNewConnectionsForClients: {
      doc: 'Comma-separated list of oauth client ids for which new connections should be temporarily refused',
      env: 'OAUTH_DISABLE_NEW_CONNECTIONS_FOR_CLIENTS',
      format: Array,
      default: [],
    },
    pairingSecondFactorMaxAge: {
      doc: 'How recently a 2FA account must have passed its second factor on the session before it may authorize a device pairing',
      format: 'duration',
      default: '5 minutes',
      env: 'OAUTH_PAIRING_SECOND_FACTOR_MAX_AGE',
    },
    // Some safety switches to disable oauth-based device API operations,
    // in case problems with the client logic cause server overload.
    deviceAccessEnabled: {
      doc: 'Is oauth-based access to the devices API allowed at all?',
      format: Boolean,
      env: 'OAUTH_DEVICE_ACCESS_ENABLED',
      default: true,
    },
    deviceCommandsEnabled: {
      doc: 'Are oauth-based devices allowed to use  device commands?',
      format: Boolean,
      env: 'OAUTH_DEVICE_COMMANDS_ENABLED',
      default: true,
    },
    clientInfoCacheTTL: {
      doc: 'TTL for OAuth client details (in milliseconds)',
      format: 'duration',
      default: '3 days',
      env: 'OAUTH_CLIENT_INFO_CACHE_TTL',
    },
    secretKey: {
      doc: 'Shared secret for signing auth-to-oauth server JWT assertions',
      env: 'OAUTH_SERVER_SECRET_KEY',
      format: String,
      default: 'megaz0rd',
    },
    jwtSecretKeys: {
      doc: 'Comma-separated list of secret keys for verifying oauth-to-auth server JWTs',
      env: 'OAUTH_SERVER_SECRETS',
      format: Array,
      default: ['megaz0rd'],
    },
  },
  oauthServer: {
    admin: {
      whitelist: {
        doc: 'An array of regexes. Passing any one will get through.',
        default: ['@mozilla\\.com$'],
      },
    },
    allowHttpRedirects: {
      arg: 'allowHttpRedirects',
      doc: 'If true, then it allows http OAuth redirect uris',
      env: 'ALLOW_HTTP_REDIRECTS',
      format: 'Boolean',
      default: false,
    },
    audience: {
      doc: 'audience for oauth JWTs',
      format: 'url',
      default: 'http://localhost:9000',
      env: 'OAUTH_URL',
    },
    auth: {
      jwtSecretKey: {
        default: 'megaz0rd',
        doc: 'Shared secret for signing oauth-to-auth server JWT assertions',
        format: 'String',
        env: 'AUTH_SERVER_SHARED_SECRET',
      },
      url: {
        default: 'http://localhost:9000',
        doc: 'The auth-server public URL',
        env: 'AUTH_SERVER_URL',
        format: 'url',
      },
    },
    authServerSecrets: {
      doc: 'Comma-separated list of secret keys for verifying server-to-server JWTs',
      env: 'AUTH_SERVER_SECRETS',
      format: 'Array',
      default: [],
    },
    browserid: {
      issuer: {
        doc: 'We only accept assertions from this issuer',
        env: 'ISSUER',
        default: 'api.accounts.firefox.com',
      },
    },
    clients: {
      doc: 'Some pre-defined clients that will be inserted into the DB',
      env: 'OAUTH_CLIENTS',
      format: 'Array',
      default: [],
    },
    clientManagement: {
      enabled: {
        doc: 'Enable client management in OAuth server routes. Do NOT set this to true in production.',
        default: false,
        format: 'Boolean',
        env: 'CLIENT_MANAGEMENT_ENABLED',
      },
    },
    disabledClients: {
      doc: 'Comma-separated list of client ids for which service should be temporarily refused',
      env: 'OAUTH_CLIENTS_DISABLED',
      format: 'Array',
      default: [],
    },
    scopes: {
      doc: 'Some pre-defined list of scopes that will be inserted into the DB',
      env: 'OAUTH_SCOPES',
      format: 'Array',
      default: [],
    },
    clientAddressDepth: {
      doc: 'location of the client ip address in the remote address chain',
      env: 'CLIENT_ADDRESS_DEPTH',
      default: 3,
    },
    contentUrl: {
      doc: 'URL to UI page in fxa-content-server that starts OAuth flow',
      format: 'url',
      env: 'CONTENT_URL',
      default: 'https://accounts.firefox.com/oauth/',
    },
    db: {
      driver: {
        env: 'DB',
        format: ['mysql'],
        default: 'mysql',
      },
      autoUpdateClients: {
        doc: 'If true, update clients from config file settings',
        env: 'DB_AUTO_UPDATE_CLIENTS',
        format: 'Boolean',
        default: true,
      },
    },
    env: {
      arg: 'node-env',
      doc: 'The current node.js environment',
      env: 'NODE_ENV',
      format: ['dev', 'test', 'stage', 'prod'],
      default: 'prod',
    },
    events: {
      enabled: {
        doc: 'Whether or not config.events has to be properly set in production',
        default: true,
        format: 'Boolean',
        env: 'EVENTS_ENABLED',
      },
      region: {
        doc: 'AWS Region of fxa account events',
        default: '',
        format: 'String',
        env: 'FXA_EVENTS_REGION',
      },
      queueUrl: {
        doc: 'SQS queue url for fxa account events',
        default: '',
        format: 'String',
        env: 'FXA_EVENTS_QUEUE_URL',
      },
    },
    expiration: {
      accessToken: {
        doc: 'Access Tokens maximum expiration (can live shorter)',
        format: 'duration',
        // Warning: here be dragons. 365 minutes is 6 hours plus 5 minutes.
        // This value is intended to be just slightly larger than the constant
        // that determines if a JWT is stored in the database or not,
        // SHORT_ACCESS_TTL_TOKEN_IN_MS (found in @fxa/accounts/oauth), currently
        // 6 hours. We want to keep this FXA_EXPIRATION_ACCESS_TOKEN default
        // value greater than 6 hours, because tokens not backed by the
        // database are validated slightly differently (see lib/oauth/token).
        // Setting this FXA_EXPIRATION_ACCESS_TOKEN config value at or below
        // SHORT_ACCESS_TTL_TOKEN_IN_MS should be done with caution. See #5143
        // and the discussion in #6368.
        default: '365 minutes',
        env: 'FXA_EXPIRATION_ACCESS_TOKEN',
      },
      accessTokenExpiryEpoch: {
        doc: 'Timestamp after which access token expiry is actively enforced',
        format: 'timestamp',
        default: '2017-01-01',
        env: 'FXA_EXPIRATION_ACCESS_TOKEN_EXPIRY_EPOCH',
      },
      code: {
        doc: 'Clients must trade codes for tokens before they expire',
        format: 'duration',
        default: '15 minutes',
        env: 'FXA_EXPIRATION_CODE',
      },
    },
    refreshToken: {
      updateAfter: {
        doc: 'lastUsedAt only gets updated in MySQL after this delay',
        format: 'duration',
        default: '24 hours',
        env: 'FXA_REFRESH_TOKEN_UPDATE_AFTER',
      },
    },
    accountActivity: {
      sampleRate: {
        doc: 'Decimal value between 0 & 1 representing the percentage of account activity events that should be recorded. For example, 0.25 means 25% of events will be recorded.',
        format: Number,
        default: 0,
        env: 'FXA_ACCOUNT_ACTIVITY_SAMPLE_RATE',
      },
      updateAfter: {
        doc: 'lastSeenAt in accountActivity is only updated in MySQL after this delay per (userId, clientId). Mirrors refreshToken.updateAfter.',
        format: 'duration',
        default: '24 hours',
        env: 'FXA_ACCOUNT_ACTIVITY_UPDATE_AFTER',
      },
    },
    // FXA-14159 bandaid: Firefox Desktop mints a VPN-scoped access token for
    // every signed-in user via the fxa-credentials grant, inflating VPN's
    // services-DAU. When enabled, the token endpoint consults accountAuthorizations
    // for real VPN consent and, when absent, tags the access_token_created Glean
    // event with exclude_dau so the DAU rollup filters it (the token is still
    // granted). The lookup is per-uid rollout-gated and Redis-cached to protect
    // the OAuth DB. Remove these configs and all associated code once 1) Desktop
    // moves to refresh tokens (~Fx 155), 2) VPN stops using the fxa-credentials grant
    // for this, and 3) when we are OK with dropping this for older browser versions.
    // This does still overcount some users, see FXA-14159 comments.
    vpnInDesktopDauBandaid: {
      rolloutRate: {
        doc: 'Fraction (0-1) of eligible fxa-credentials grants for which the accountAuthorizations lookup runs, bucketed deterministically per-uid. 0 disables the bandaid; ramp per-env (e.g. 0.2 -> 0.5 -> 1).',
        format: Number,
        default: 0,
        env: 'OAUTH_DESKTOP_VPN_DAU_FIX_ROLLOUT_RATE',
      },
      cacheTtl: {
        doc: 'How long the per-uid VPN authorization result (positive and negative) is cached in Redis before the OAuth DB is consulted again.',
        format: 'duration',
        default: '12 hours',
        env: 'OAUTH_DESKTOP_VPN_DAU_FIX_CACHE_TTL',
      },
    },
    tokenExchange: {
      allowedClientIds: {
        doc: 'Client IDs allowed to perform token exchange (only Firefox mobile clients as of FXA-12925)',
        format: Array,
        default: [
          '1b1a3e44c54fbb58',
          '3332a18d142636cb',
          'a2270f727f45f648',
          '3c49430b43dfba77',
          '5882386c6d801776',
        ],
        env: 'OAUTH_TOKEN_EXCHANGE_CLIENT_IDS',
      },
      allowedScopes: {
        doc: 'Scopes that can be requested via token exchange grant type',
        format: Array,
        default: ['https://identity.mozilla.com/apps/relay'],
        env: 'OAUTH_TOKEN_EXCHANGE_ALLOWED_SCOPES',
      },
    },
    exchange: {
      serviceScopes: {
        doc: 'Map from browser-service name to its authoritative scope URL. Drives token-exchange scope resolution, /authorization service= validation, and the per-RP ToS audit. Adding a new browser service is a config change plus deploy, with no schema migration required.',
        format: Object,
        default: {
          sync: 'https://identity.mozilla.com/apps/oldsync',
          relay: 'https://identity.mozilla.com/apps/relay',
          smartwindow: 'https://identity.mozilla.com/apps/smartwindow',
          vpn: 'https://identity.mozilla.com/apps/vpn',
          monitor: 'https://identity.mozilla.com/apps/monitor',
        },
        env: 'OAUTH_EXCHANGE_SERVICE_SCOPES',
      },
      denySilentForServices: {
        doc: 'Services for which silent token-exchange is always rejected, irrespective of accountAuthorizations rows. Wins over bypass. Today: sync, the Sync refresh token is the keys-bearing master credential.',
        format: Array,
        default: ['sync'],
        env: 'OAUTH_EXCHANGE_DENY_SILENT_FOR_SERVICES',
      },
      bypassConsentForServices: {
        doc: 'Services granted at token-exchange without consulting accountAuthorizations. Transitional; remove once application-services ships a 4xx rejection handler in iOS/Android Relay clients.',
        format: Array,
        default: ['relay'],
        env: 'OAUTH_EXCHANGE_BYPASS_CONSENT_FOR_SERVICES',
      },
      allowedClientsForService: {
        doc: "Per-service allowlist of OAuth client_ids permitted to write an accountAuthorizations row. A service absent from this map has no restriction; a service present with an empty list rejects all writes. Prevents a non-Mozilla RP from forging consent for a privileged service (e.g. claiming VPN consent on the user behalf). Deauthorization reads it too: a covering refresh token from any listed client sustains the service's rows, so a browser that reached VPN via token exchange keeps the consent alive after the app that showed the ToS disconnects. A service with no entry falls back to own-client only.",
        format: Object,
        default: {
          vpn: [
            '5882386c6d801776',
            '1b1a3e44c54fbb58',
            '3332a18d142636cb',
            'a2270f727f45f648',
            '3c49430b43dfba77',
            'e6eb0d1e856335fc',
          ],
          relay: [
            '5882386c6d801776',
            '1b1a3e44c54fbb58',
            '3332a18d142636cb',
            'a2270f727f45f648',
            '3c49430b43dfba77',
            '9ebfe2c2f9ea3c58',
          ],
          smartwindow: ['5882386c6d801776'],
          monitor: ['5882386c6d801776', '946bfd23df91404c', '802d56ef2a9af9fa'],
          sync: [
            '5882386c6d801776',
            '1b1a3e44c54fbb58',
            '3332a18d142636cb',
            'a2270f727f45f648',
            '3c49430b43dfba77',
          ],
        },
        env: 'OAUTH_EXCHANGE_ALLOWED_CLIENTS_FOR_SERVICE',
      },
      serviceForClient: {
        doc: "Bandaid (FXA-14724). OAuth client_id (hex) -> service for first-party clients that sign in without their service's canonical scope (Monitor web, the Mozilla VPN app); /oauth/authorization and the accountAuthorizations backfill attribute those sign-ins to the service. Entries for services missing from serviceScopes are ignored. Remove each entry once that client requests its canonical scope (FXA-14813).",
        format: Object,
        default: {
          '802d56ef2a9af9fa': 'monitor',
          e6eb0d1e856335fc: 'vpn',
        },
        env: 'OAUTH_EXCHANGE_SERVICE_FOR_CLIENT',
      },
    },
    authorization: {
      serviceScopes: {
        doc: 'Per-service scope set granted by the /oauth/authorization gate when the client omits scope= and provides service= (ADR 0049). The full array is granted unconditionally. The keysConditionalScope below is added when keysJwe is present in the request, so non-Sync browser-service flows can opt into Sync once the user enters a password.',
        format: Object,
        default: {
          sync: ['https://identity.mozilla.com/apps/oldsync', 'profile'],
          relay: ['https://identity.mozilla.com/apps/relay', 'profile'],
          smartwindow: [
            'https://identity.mozilla.com/apps/smartwindow',
            'profile:uid',
          ],
          vpn: ['https://identity.mozilla.com/apps/vpn', 'profile'],
          monitor: ['https://identity.mozilla.com/apps/monitor', 'profile'],
        },
        env: 'OAUTH_AUTHORIZATION_SERVICE_SCOPES',
      },
      keysConditionalScope: {
        doc: 'Scope added to ADR 0049 resolutions when keysJwe is present in the /oauth/authorization request (i.e. the user entered a password and the client computed wrapped keys). Lets non-Sync Firefox-service flows opt into Sync without each per-service serviceScopes entry having to duplicate apps/oldsync.',
        format: 'String',
        default: 'https://identity.mozilla.com/apps/oldsync',
        env: 'OAUTH_AUTHORIZATION_KEYS_CONDITIONAL_SCOPE',
      },
    },
    git: {
      commit: {
        doc: 'Commit SHA when in stage/production',
        format: 'String',
        default: '',
      },
    },
    jwtAccessTokens: {
      enabled: {
        doc: 'Whether or not JWT access tokens are enabled',
        default: true,
        format: 'Boolean',
        env: 'JWT_ACCESS_TOKENS_ENABLED',
      },
      enabledClientIds: {
        doc: 'JWT access tokens are only returned for client_ids in this list',
        default: [],
        format: 'Array',
        env: 'JWT_ACCESS_TOKENS_ENABLED_CLIENT_IDS',
      },
    },
    localRedirects: {
      doc: 'When true, `localhost`, `127.0.0.1`, and `[::1]` are always legal redirects.',
      default: false,
      env: 'FXA_OAUTH_LOCAL_REDIRECTS',
    },
    mysql: {
      createSchema: { default: false, env: 'CREATE_MYSQL_SCHEMA' },
      user: { default: 'root', env: 'MYSQL_USERNAME' },
      password: { default: '', env: 'MYSQL_PASSWORD' },
      database: { default: 'fxa_oauth', env: 'MYSQL_DATABASE' },
      host: { default: 'localhost', env: 'MYSQL_HOST' },
      port: { default: '3306', env: 'MYSQL_PORT' },
      connectionLimit: {
        doc: 'The maximum number of connections that the pool can use at once.',
        default: 10,
        env: 'MYSQL_CONNECTION_LIMIT',
      },
      queueLimit: {
        doc: 'The maximum number of connection requests the pool will queue before returning an error.',
        default: 0,
        env: 'MYSQL_QUEUE_LIMIT',
      },
      idleLimitMs: {
        doc: 'The number of milliseconds a connection can be idle before it is closed.',
        format: Number,
        default: 10000,
        env: 'MYSQL_IDLE_LIMIT_MS',
      },
      timezone: {
        default: 'Z',
        doc: 'The timezone configured on the MySQL server. This is used to type cast server date/time values to JavaScript `Date` object. Can be `local`, `Z`, or an offset in the form of or an offset in the form +HH:MM or -HH:MM.',
        env: 'MYSQL_TIMEZONE',
        format: 'String',
      },
    },
    openid: {
      keyFile: {
        doc: 'Path to private key JWK to sign various kinds of JWT tokens',
        default: '',
        format: 'String',
        env: 'FXA_OPENID_KEYFILE',
      },
      newKeyFile: {
        doc: 'Path to private key JWK that will be used to sign JWTs in the future',
        default: '',
        format: 'String',
        env: 'FXA_OPENID_NEWKEYFILE',
      },
      oldKeyFile: {
        doc: 'Path to public key JWK that was used to sign JWTs in the past',
        default: '',
        format: 'String',
        env: 'FXA_OPENID_OLDKEYFILE',
      },
      key: {
        doc: 'Private key JWK to sign various kinds of JWT tokens',
        default: {},
        env: 'FXA_OPENID_KEY',
      },
      newKey: {
        doc: 'Private key JWK that will be used to sign JWTs in the future',
        default: {},
        env: 'FXA_OPENID_NEWKEY',
      },
      oldKey: {
        doc: 'Public key JWK that was used to sign JWTs in the past',
        default: {},
        env: 'FXA_OPENID_OLDKEY',
      },
      unsafelyAllowMissingActiveKey: {
        doc: 'Do not error out if there is no active key; should only be used when initializing keys',
        default: false,
        format: 'Boolean',
        env: 'FXA_OPENID_UNSAFELY_ALLOW_MISSING_ACTIVE_KEY',
      },
      issuer: {
        doc: 'The value of the `iss` property of the id_token',
        default: 'https://accounts.firefox.com',
        env: 'FXA_OPENID_ISSUER',
      },
      ttl: {
        doc: 'Number of milliseconds until id_token should expire',
        default: '5 minutes',
        format: 'duration',
        env: 'FXA_OPENID_TTL',
      },
    },
    ppid: {
      enabled: {
        doc: 'Whether pairwise pseudonymous identifiers (PPIDs) are enabled',
        default: false,
        format: 'Boolean',
        env: 'PPID_ENABLED',
      },
      enabledClientIds: {
        doc: 'client_ids that receive PPIDs',
        default: [],
        format: 'Array',
        env: 'PPID_CLIENT_IDS',
      },
      rotatingClientIds: {
        doc: 'client_ids that receive automatically rotating PPIDs based on server time',
        default: [],
        format: 'Array',
        env: 'PPID_ROTATING_CLIENT_IDS',
      },
      rotationPeriodMS: {
        doc: 'salt used in HKDF for PPIDs, converted to milliseconds',
        format: 'duration',
        default: '6 hours',
        env: 'PPID_ROTATION_PERIOD',
      },
      salt: {
        doc: 'salt used in HKDF for PPIDs',
        default: 'YOU MUST CHANGE ME',
        format: 'String',
        env: 'PPID_SALT',
      },
    },
    publicUrl: {
      format: 'url',
      default: 'http://localhost:9000',
      env: 'PUBLIC_URL',
    },
    server: {
      host: { env: 'HOST', default: 'localhost' },
      port: { env: 'PORT', format: 'port', default: 9000 },
    },
    serverInternal: {
      host: { env: 'HOST_INTERNAL', default: 'localhost' },
      port: { env: 'PORT_INTERNAL', format: 'port', default: 9011 },
    },
    i18n: {
      defaultLanguage: {
        default: 'en',
        format: 'String',
        env: 'DEFAULT_LANG',
      },
      supportedLanguages: {
        default: [],
        format: 'Array',
        env: 'SUPPORTED_LANGS',
      },
    },
    unique: {
      clientSecret: {
        doc: 'Bytes of generated client_secrets',
        default: 32,
      },
      code: { doc: 'Bytes of generated codes', default: 32 },
      id: { doc: 'Bytes of generated DB ids', default: 8 },
      token: { doc: 'Bytes of generated tokens', default: 32 },
      developerId: { doc: 'Bytes of generated developer ids', default: 16 },
    },
    cacheControl: {
      doc: 'Hapi: a string with the value of the "Cache-Control" header when caching is disabled',
      format: 'String',
      default: 'private, no-cache, no-store, must-revalidate',
    },
    strictScopeValidation: {
      doc: 'If true, removes OAuth scopes that are invalid',
      env: 'OAUTH_STRICT_SCOPE_VALIDATION',
      format: 'Boolean',
      default: false,
    },
  },
  metrics: {
    flow_id_key: {
      default: 'YOU MUST CHANGE ME',
      doc: 'FlowId validation key, as used by content-server',
      format: String,
      env: 'FLOW_ID_KEY',
    },
    flow_id_expiry: {
      doc: 'Time after which flowIds are considered stale.',
      format: 'duration',
      default: '2 hours',
      env: 'FLOW_ID_EXPIRY',
    },
  },
  statsd: {
    enabled: {
      doc: 'Enable StatsD',
      format: Boolean,
      default: false,
      env: 'STATSD_ENABLE',
    },
    sampleRate: {
      doc: 'Sampling rate for StatsD',
      format: Number,
      default: 1,
      env: 'STATSD_SAMPLE_RATE',
    },
    maxBufferSize: {
      doc: 'StatsD message buffer size in number of characters',
      format: Number,
      default: 500,
      env: 'STATSD_BUFFER_SIZE',
    },
    host: {
      doc: 'StatsD host to report to',
      format: String,
      default: 'localhost',
      env: 'DD_AGENT_HOST',
    },
    port: {
      doc: 'Port number of StatsD server',
      format: Number,
      default: 8125,
      env: 'DD_DOGSTATSD_PORT',
    },
    prefix: {
      doc: 'StatsD metrics name prefix',
      format: String,
      default: 'fxa-auth-server.',
      env: 'STATSD_PREFIX',
    },
  },
  corsOrigin: {
    doc: 'Value for the Access-Control-Allow-Origin response header',
    format: Array,
    env: 'CORS_ORIGIN',
    default: ['*'],
  },
  clientAddressDepth: {
    doc: 'location of the client ip address in the remote address chain',
    format: Number,
    env: 'CLIENT_ADDRESS_DEPTH',
    default: 3,
  },
  remoteAddressChainOverride: {
    doc: 'Override address chain with this chain. Should be comma separated list of IPs',
    format: String,
    env: 'REMOTE_ADDRESS_CHAIN_OVERRIDE',
    default: '',
  },
  // Sign-in confirmation is decided in this order: a suspicious request,
  // forceGlobally, forcedSyncEmailAddresses and forcedHeuristicEmailAddresses
  // each force it and skip every bypass; otherwise a recognized device, a
  // recently verified IP, a new account, and skipForEmailRegex each bypass it.
  // TOTP is required regardless.
  signinConfirmation: {
    forcedSyncEmailAddresses: {
      doc: 'Force Sync-style sign-in confirmation (mustVerify: 1) for matching emails. The session cannot complete an OAuth grant until the emailed code is entered, as when scoped keys are requested. Overrides the skip settings below.',
      format: RegExp,
      default: /.+@mozilla\.com$/,
      env: 'SIGNIN_CONFIRMATION_FORCE_EMAIL_REGEX',
    },
    forcedHeuristicEmailAddresses: {
      doc: 'Force the heuristic (non-Sync non-2FA) unverified session state for matching emails: sign-in confirmation with mustVerify: 0. The session is created unverified, RP redirect flows outside servicesWithEmailVerification continue without a code, and Settings asks for it later. This is the state the heuristics produce for older accounts.',
      format: RegExp,
      default: /^unverifiedsession.*@restmail\.net$/,
      env: 'SIGNIN_CONFIRMATION_FORCE_HEURISTIC_EMAIL_REGEX',
    },
    skipForEmailRegex: {
      doc: 'Skip sign-in confirmation for matching emails even when scoped keys are requested. A customs suspect verdict, the forced regexes above, and TOTP still apply.',
      format: RegExp,
      default: /^$/,
      env: 'SIGNIN_CONFIRMATION_SKIP_FOR_EMAIL_REGEX',
    },
    skipForNewAccounts: {
      enabled: {
        doc: 'Skip all sign-in email confirmations for newly-created accounts. Set false locally to put any account into the heuristic (non-Sync non-2FA) unverified session state.',
        default: true,
        env: 'SIGNIN_CONFIRMATION_SKIP_FOR_NEW_ACCOUNTS',
      },
      maxAge: {
        doc: 'Maximum age at which an account is considered "new".',
        format: 'duration',
        default: '48 hours',
        env: 'SIGNIN_CONFIRMATION_MAX_AGE_OF_NEW_ACCOUNTS',
      },
    },
    tokenVerificationCode: {
      codeLength: {
        doc: '(Deprecated) Number of digits to make up a token code',
        default: 6,
        env: 'SIGNIN_TOKEN_CODE_LENGTH',
      },
      codeLifetime: {
        doc: '(Deprecated) How long code should be valid for',
        format: 'duration',
        default: '20 minutes',
        env: 'SIGNIN_TOKEN_CODE_LIFETIME',
      },
    },
    forceGlobally: {
      doc: 'Force the Sync-style state (mustVerify: 1) for every account, as a suspicious request or a scoped-key request would. Per-email equivalent: forcedSyncEmailAddresses.',
      format: Boolean,
      default: false,
      env: 'SIGNIN_CONFIRMATION_FORCE_GLOBALLY',
    },
    deviceFingerprinting: {
      enabled: {
        doc: 'Enable device fingerprinting based verification skip',
        format: Boolean,
        default: false,
        env: 'SIGNIN_CONFIRMATION_DEVICE_FINGERPRINTING_ENABLED',
      },
      reportOnlyMode: {
        doc: 'When true, logs device matches but does not skip verification',
        format: Boolean,
        default: true,
        env: 'SIGNIN_CONFIRMATION_DEVICE_FINGERPRINTING_REPORT_ONLY',
      },
      duration: {
        doc: 'How long a recognized device can skip verification',
        default: '7 days',
        format: 'duration',
        env: 'SIGNIN_CONFIRMATION_DEVICE_FINGERPRINTING_DURATION',
      },
    },
  },
  forcePasswordChange: {
    forcedEmailAddresses: {
      doc: 'Force password change for email addresses matching this regex.',
      format: RegExp,
      default: /^$/, // default is no one
      env: 'FORCE_PASSWORD_CHANGE_EMAIL_REGEX',
    },
  },
  securityHistory: {
    ipProfiling: {
      allowedRecency: {
        doc: 'Length of time since previously verified event to allow skipping confirmation',
        default: '7 days',
        format: 'duration',
        env: 'IP_PROFILING_RECENCY',
      },
    },
    ipHmacKey: {
      doc: 'A secret to hash IP addresses for security history events',
      default: 'changeme',
      env: 'IP_HMAC_KEY',
    },
  },
  lastAccessTimeUpdates: {
    enabled: {
      doc: 'enable updates to the lastAccessTime session token property',
      format: Boolean,
      default: true,
      env: 'LASTACCESSTIME_UPDATES_ENABLED',
    },
    sampleRate: {
      doc: 'sample rate for updates to the lastAccessTime session token property, in the range 0..1',
      format: Number,
      default: 0.3,
      env: 'LASTACCESSTIME_UPDATES_SAMPLE_RATE',
    },
    earliestSaneTimestamp: {
      doc: 'timestamp used as the basis of the fallback value for lastAccessTimeFormatted, currently pinned to the deployment of 1.96.4 / a0940d7dc51e2ba20fa18aa3a830810e35c9a9d9',
      format: 'timestamp',
      default: 1507081020000,
      env: 'LASTACCESSTIME_EARLIEST_SANE_TIMESTAMP',
    },
    onOAuthTokenCreation: {
      doc: 'update lastAccessTime in Redis when the session token is used to create an OAuth token',
      format: Boolean,
      default: true,
      env: 'LASTACCESSTIME_UPDATES_ON_OAUTH_TOKEN_CREATION',
    },
    minIntervalSeconds: {
      doc: 'minimum seconds between lastAccessTime-only Redis writes for the same session token; 0 writes on every call',
      format: 'nat',
      default: 60,
      env: 'LASTACCESSTIME_UPDATES_MIN_INTERVAL_SECONDS',
    },
  },
  signinUnblock: {
    codeLength: {
      doc: 'Number of alphanumeric digits to make up an unblockCode',
      default: 8,
      env: 'SIGNIN_UNBLOCK_CODE_LENGTH',
    },
    codeLifetime: {
      doc: 'How long an unblockCode should be valid for',
      format: 'duration',
      default: '1 hour',
      env: 'SIGNIN_UNBLOCK_CODE_LIFETIME',
    },
    forcedEmailAddresses: {
      doc: 'If feature enabled, force sign-in unblock for email addresses matching this regex.',
      format: RegExp,
      default: /^$/, // default is no one
      env: 'SIGNIN_UNBLOCK_FORCED_EMAILS',
    },
  },
  push: {
    allowedServerRegex: {
      doc: 'RegExp that validates the URI format of the Push Server',
      format: RegExp,
      // eslint-disable-next-line no-useless-escape
      default:
        /^https:\/\/[a-zA-Z0-9._-]+(\.services\.mozilla\.com|autopush\.dev\.mozaws\.net|autopush\.stage\.mozaws\.net)(?::\d+)?(\/.*)?$/,
    },
  },
  pushbox: {
    enabled: {
      doc: 'Indicates whether Pushbox integration enabled',
      format: Boolean,
      default: false,
      env: 'PUSHBOX_ENABLED',
    },
    maxTTL: {
      doc: 'Maximum TTL to set on items written to pushbox',
      format: 'duration',
      default: '28 days',
      env: 'PUSHBOX_MAX_TTL',
    },
    database: makeMySQLConfig('PUSHBOX', 'pushbox'),
  },
  secondaryEmail: {
    minUnverifiedAccountTime: {
      doc: 'The minimum amount of time an account can be unverified before another account can use it for secondary email',
      default: '1 day',
      format: 'duration',
      env: 'SECONDARY_EMAIL_MIN_UNVERIFIED_ACCOUNT_TIME',
    },
    pendingTtlSeconds: {
      doc: 'TTL in seconds for pending secondary email reservations (Redis)',
      format: 'nat',
      default: 600,
      env: 'SECONDARY_EMAIL_PENDING_TTL_SECONDS',
    },
  },
  signinCodeSize: {
    doc: 'signinCode size in bytes',
    default: 6,
    format: 'nat',
    env: 'SIGNIN_CODE_SIZE',
  },
  servicesWithEmailVerification: {
    doc: 'For users in a non-2FA non-Sync unverified session state going through an RP redirect flow, we skip 1) redirecting the user to enter emailed code verification page, and we skip 2) sending that email verification. Services in this list will NOT skip the redirect or email, and are blocked in the BE from completing the oauth flow by hitting our API directly in this state. Content-server has this config as well.',
    default: ['32aaeb6f1c21316a', '98e6508e88680e1a'],
    format: Array,
    env: 'SERVICES_WITH_EMAIL_VERIFICATION',
  },
  emailStatusPollingTimeout: {
    doc: 'how long before emails status polling is considered stale',
    default: '1 month',
    format: 'duration',
    env: 'EMAIL_STATUS_POLLING_TIMEOUT',
  },
  sentry: {
    dsn: {
      doc: 'Sentry DSN for error and log reporting',
      default: '',
      format: 'String',
      env: 'SENTRY_DSN',
    },
    env: {
      doc: 'Environment name to report to sentry. This is the most reliable way to determine the active environment.',
      default: 'local',
      format: ['local', 'ci', 'dev', 'stage', 'prod'],
      env: 'SENTRY_ENV',
    },
    sampleRate: {
      doc: 'Rate at which sentry errors are captured.',
      default: 1.0,
      format: 'Number',
      env: 'SENTRY_SAMPLE_RATE',
    },
    serverName: {
      doc: 'Name used by sentry to identify the server.',
      default: 'fxa-auth-server',
      format: 'String',
      env: 'SENTRY_SERVER_NAME',
    },
    tracesSampleRate: {
      doc: 'Rate at which sentry traces are captured',
      default: 0,
      format: 'Number',
      env: 'SENTRY_TRACES_SAMPLE_RATE',
    },
  },
  totp: {
    serviceName: {
      doc: 'Default service name to appear in authenticator',
      default: 'Mozilla',
      format: 'String',
      env: 'TOTP_SERVICE_NAME',
    },
    step: {
      doc: 'Default time step size (seconds)',
      default: 30,
      format: 'nat',
      env: 'TOTP_STEP_SIZE',
    },
    window: {
      doc: 'Tokens in the previous x-windows that should be considered valid',
      default: 1,
      format: 'nat',
      env: 'TOTP_WINDOW',
    },
    recoveryCodes: {
      length: {
        doc: 'The length of a backup authentication code',
        default: 10,
        format: 'nat',
        env: 'RECOVERY_CODE_LENGTH',
      },
      count: {
        doc: 'Number of backup authentication codes to create',
        default: 8,
        env: 'RECOVERY_CODE_COUNT',
      },
      notifyLowCount: {
        doc: 'Notify the user when there are less than these many backup authentication codes',
        default: 2,
        env: 'RECOVERY_CODE_NOTIFY_LOW_COUNT',
      },
    },
  },
  verificationReminders: {
    rolloutRate: {
      doc: 'Rollout rate for verification reminder emails, in the range 0 .. 1',
      default: 1,
      env: 'VERIFICATION_REMINDERS_ROLLOUT_RATE',
      format: Number,
    },
    firstInterval: {
      doc: 'Time since account creation after which the first reminder is sent',
      default: '1 day',
      env: 'VERIFICATION_REMINDERS_FIRST_INTERVAL',
      format: 'duration',
    },
    secondInterval: {
      doc: 'Time since account creation after which the second reminder is sent',
      default: '5 days',
      env: 'VERIFICATION_REMINDERS_SECOND_INTERVAL',
      format: 'duration',
    },
    finalInterval: {
      doc: 'Time since account creation after which the final reminder is sent',
      default: '15 days',
      env: 'VERIFICATION_REMINDERS_FINAL_INTERVAL',
      format: 'duration',
    },
    redis: {
      prefix: {
        default: 'verificationReminders:',
        doc: 'Key prefix for the verification reminders Redis pool',
        env: 'VERIFICATION_REMINDERS_REDIS_PREFIX',
        format: String,
      },
      maxConnections: {
        default: 10,
        doc: 'Maximum connection count for the verification reminders Redis pool',
        env: 'VERIFICATION_REMINDERS_REDIS_MAX_CONNECTIONS',
        format: 'nat',
      },
      minConnections: {
        default: 1,
        doc: 'Minimum connection count for the verification reminders Redis pool',
        env: 'VERIFICATION_REMINDERS_REDIS_MIN_CONNECTIONS',
        format: 'nat',
      },
    },
  },
  subscriptionAccountReminders: {
    rolloutRate: {
      doc: 'Rollout rate for subscriptionAccount reminder emails, in the range 0 .. 1',
      default: 1,
      env: 'SUBSCRIPTION_ACCOUNT_REMINDERS_ROLLOUT_RATE',
      format: Number,
    },
    firstInterval: {
      doc: 'Time since account creation after which the first reminder is sent',
      default: '1 day',
      env: 'SUBSCRIPTION_ACCOUNT_REMINDERS_FIRST_INTERVAL',
      format: 'duration',
    },
    secondInterval: {
      doc: 'Time since account creation after which the second reminder is sent',
      default: '5 days',
      env: 'SUBSCRIPTION_ACCOUNT_REMINDERS_SECOND_INTERVAL',
      format: 'duration',
    },
    redis: {
      prefix: {
        default: 'subscriptionAccountReminders:',
        doc: 'Key prefix for the verification reminders Redis pool',
        env: 'SUBSCRIPTION_ACCOUNT_REMINDERS_REDIS_PREFIX',
        format: String,
      },
      maxConnections: {
        default: 10,
        doc: 'Maximum connection count for the subscriptionAccount reminders Redis pool',
        env: 'SUBSCRIPTION_ACCOUNT_REMINDERS_REDIS_MAX_CONNECTIONS',
        format: 'nat',
      },
      minConnections: {
        default: 1,
        doc: 'Minimum connection count for the subscriptionAccount reminders Redis pool',
        env: 'SUBSCRIPTION_ACCOUNT_REMINDERS_REDIS_MIN_CONNECTIONS',
        format: 'nat',
      },
    },
  },
  cadReminders: {
    rolloutRate: {
      doc: 'Rollout rate in the range 0 .. 1',
      default: 1,
      env: 'CAD_REMINDERS_ROLLOUT_RATE',
      format: Number,
    },
    firstInterval: {
      doc: 'Time which the first reminder is sent',
      default: '8 hours',
      env: 'CAD_REMINDERS_FIRST_INTERVAL',
      format: 'duration',
    },
    secondInterval: {
      doc: 'Time which the second reminder is sent',
      default: '3 days',
      env: 'CAD_REMINDERS_SECOND_INTERVAL',
      format: 'duration',
    },
    redis: {
      prefix: {
        default: 'cadReminders:',
        doc: 'Key prefix for the cad reminders Redis pool',
        env: 'CAD_REMINDERS_REDIS_PREFIX',
        format: String,
      },
      maxConnections: {
        default: 10,
        doc: 'Maximum connection count for the cad reminders Redis pool',
        env: 'CAD_REMINDERS_REDIS_MAX_CONNECTIONS',
        format: 'nat',
      },
      minConnections: {
        default: 1,
        doc: 'Minimum connection count for the cad reminders Redis pool',
        env: 'CAD_REMINDERS_REDIS_MIN_CONNECTIONS',
        format: 'nat',
      },
    },
  },
  zendesk: {
    username: {
      doc: 'Zendesk Username for support interaction',
      default: '',
      env: 'ZENDESK_USERNAME',
      format: String,
    },
    token: {
      doc: 'Zendesk Token for support interaction',
      default: '',
      env: 'ZENDESK_TOKEN',
      format: String,
    },
    useOAuth: {
      doc: 'Authenticate to Zendesk with OAuth client credentials instead of username and API token',
      default: false,
      env: 'ZENDESK_USE_OAUTH',
      format: Boolean,
    },
    oauthClientId: {
      doc: 'Zendesk OAuth client identifier, used when zendesk.useOAuth is true',
      default: '',
      env: 'ZENDESK_OAUTH_CLIENT_ID',
      format: String,
    },
    oauthClientSecret: {
      doc: 'Zendesk OAuth client secret, used when zendesk.useOAuth is true',
      default: '',
      env: 'ZENDESK_OAUTH_CLIENT_SECRET',
      format: String,
    },
    subdomain: {
      doc: 'Zendesk subdomain for support interaction',
      default: 'mozilladev',
      env: 'ZENDESK_SUBDOMAIN',
      format: String,
    },
    productNameFieldId: {
      doc: 'Zendesk support ticket custom field for the product name',
      default: 360022027772,
      env: 'ZENDESK_PRODUCT_NAME_FIELD_ID',
      format: Number,
    },
    productFieldId: {
      doc: 'Zendesk support ticket custom field for the product drop down',
      default: 360047198211,
      env: 'ZENDESK_PRODUCT_FIELD_ID',
      format: Number,
    },
    locationCityFieldId: {
      doc: 'Zendesk support ticket custom field for the city of the location',
      default: 360026463311,
      env: 'ZENDESK_LOCATION_CITY_FIELD_ID',
      format: Number,
    },
    locationStateFieldId: {
      doc: 'Zendesk support ticket custom field for the state/region of the location',
      default: 360026463491,
      env: 'ZENDESK_LOCATION_STATE_FIELD_ID',
      format: Number,
    },
    locationCountryFieldId: {
      doc: 'Zendesk support ticket custom field for the country of the location',
      default: 360026463511,
      env: 'ZENDESK_LOCATION_COUNTRY_FIELD_ID',
      format: Number,
    },
    topicFieldId: {
      doc: 'Zendesk support ticket custom field for topic',
      default: 360028484432,
      env: 'ZENDESK_TOPIC_FIELD_ID',
      format: Number,
    },
    categoryFieldId: {
      doc: 'Zendesk support ticket category field for category drop down',
      default: 360047206172,
      env: 'ZENDESK_CATEGORY_FIELD_ID',
      format: Number,
    },
    appFieldId: {
      doc: 'Zendesk support ticket custom field for product specific app or service',
      default: 360030780972,
      env: 'ZENDESK_APP_FIELD_ID',
      format: Number,
    },
    productPlatformFieldId: {
      doc: 'Zendesk support ticket custom field for the product platform',
      default: 360047272851,
      env: 'ZENDESK_PRODUCT_PLATFORM_FIELD_ID',
      format: Number,
    },
    productVersionFieldId: {
      doc: 'Zendesk support ticket custom field for product version',
      default: 360047246812,
      env: 'ZENDESK_PRODUCT_VERSION_FIELD_ID',
      format: Number,
    },
  },
  otp: {
    hashKey: {
      default: 'YOU MUST CHANGE ME',
      doc: 'HMAC key for the password reset, passwordless and recovery phone OTP codes that are stored in Redis. A plain hash of a 6 to 8 digit code is easy to reverse, so the key must stay secret.',
      env: 'OTP_HASH_KEY',
      format: String,
      sensitive: true,
    },
    step: {
      doc: 'Default time step size (seconds)',
      default: 10 * 60,
      format: 'nat',
      env: 'OTP_SIGNUP_STEP_SIZE',
    },
    window: {
      doc: 'Tokens in the previous x-windows that should be considered valid',
      default: 1,
      format: 'nat',
      env: 'OTP_SIGNUP_WINDOW',
    },
    digits: {
      doc: 'Number of digits in token',
      default: 6,
      format: 'nat',
      env: 'OTP_SIGNUP_DIGIT',
    },
  },
  passwordlessOtp: {
    enabled: {
      doc: 'Enable passwordless authentication feature',
      default: false,
      format: Boolean,
      env: 'PASSWORDLESS_ENABLED',
    },
    allowedClientServices: {
      doc: 'Map of client IDs to their allowed services for passwordless authentication. Format: {"clientId": {"allowedServices": ["service1", "service2"]}}. Use "*" in allowedServices for all services. Empty array denies all services.',
      format: Object,
      default: {},
      env: 'PASSWORDLESS_ALLOWED_CLIENT_SERVICES',
    },
    digits: {
      doc: 'Number of digits in passwordless OTP code',
      default: 6,
      format: 'nat',
      env: 'OTP_PASSWORDLESS_DIGITS',
    },
    ttl: {
      doc: 'Duration in seconds when the passwordless OTP is valid',
      default: 10 * 60,
      format: 'nat',
      env: 'OTP_PASSWORDLESS_TTL',
    },
  },
  accountDestroy: {
    requireVerifiedAccount: {
      doc: 'Whether or not the account must be verified in order to destroy it.',
      default: false,
      format: Boolean,
      env: 'ACCOUNT_DESTROY__REQUIRE_VERIFIED_ACCOUNT',
    },
    requireVerifiedSession: {
      doc: 'Whether or not the account must have a verified session in order to destroy it.',
      default: true,
      format: Boolean,
      env: 'ACCOUNT_DESTROY__REQUIRE_VERIFIED_SESSION',
    },
    onCreateIfUnverified: {
      doc: 'Whether or not the account record should be deleted during account creation if the email has not yet been verified..',
      default: true,
      format: Boolean,
      env: 'ACCOUNT_DESTROY__ON_CREATE_IF_UNVERIFIED',
    },
  },
  passwordForgotOtp: {
    digits: {
      doc: 'Number of digits in token',
      default: 8,
      format: 'nat',
      env: 'OTP_PASSWORD_FORGOT_DIGITS',
    },
    ttl: {
      doc: 'Duration in seconds when the OTP is valid',
      default: 10 * 60,
      format: 'nat',
      env: 'OTP_PASSWORD_FORGOT_TTL',
    },
  },
  syncTokenserverUrl: {
    default: 'http://localhost:8000/token',
    doc: 'The url of the Firefox Sync tokenserver',
    env: 'SYNC_TOKENSERVER_URL',
    format: 'url',
  },
  syncDataDeletion: {
    enabled: {
      default: false,
      doc: 'Enable POST /account/sync_data/destroy. Tokenserver only serves the delete when its fxa_delete_data_enabled setting is on.',
      env: 'SYNC_DATA_DELETION__ENABLED',
      format: Boolean,
    },
  },
  support: {
    secretBearerToken: {
      default: 'YOU MUST CHANGE ME',
      doc: 'Shared secret to access the support endpoint.',
      env: 'SUPPORT_AUTH_SECRET_BEARER_TOKEN',
      format: 'String',
    },
    ticketPayloadLimit: {
      default: 131072,
      doc: 'The payload limit in bytes, default is 2^17',
      env: 'SUPPORT_TICKET_PAYLOAD_LIMIT',
      format: Number,
    },
  },
  tracing: tracingConfig,
  accountEvents: {
    enabled: {
      default: true,
      doc: 'Flag to enable account event logging. Currently only email based events',
      env: 'ACCOUNT_EVENTS_ENABLED',
      format: Boolean,
    },
  },
  gleanMetrics: {
    enabled: {
      default: true,
      doc: 'Enable Glean metrics logging',
      env: 'AUTH_GLEAN_ENABLED',
      format: Boolean,
    },
    applicationId: {
      default: 'accounts_backend_dev',
      doc: 'The Glean application id',
      env: 'AUTH_GLEAN_APP_ID',
      format: String,
    },
    channel: {
      default: 'development',
      doc: 'The application channel, e.g. development, stage, production, etc.',
      env: 'AUTH_GLEAN_APP_CHANNEL',
      format: String,
    },
    loggerAppName: {
      default: 'fxa-auth-api',
      doc: 'Used to form the mozlog logger name',
      env: 'AUTH_GLEAN_LOGGER_APP_NAME',
      format: String,
    },
  },
  cms: {
    enabled: {
      default: false,
      doc: 'Whether to use CMS',
      env: 'CMS_ENABLED',
      format: Boolean,
    },
    legacyMapper: {
      mapperCacheTTL: {
        default: 60,
        doc: 'Strapi client Firestore cache TTL in seconds',
        env: 'CMS_LEGACY_MAPPER_CACHE_TTL',
        format: Number,
      },
    },
    webhookCacheInvalidation: {
      enabled: {
        default: false,
        doc: 'Invalidate CMS cache by webhook',
        env: 'CMS_WEBHOOK_CACHE_INVALIDATION_ENABLED',
        format: Boolean,
      },
      secret: {
        default: 'Bearer CHANGEME',
        doc: 'The secret used in the Authorization header for the webhook',
        env: 'CMS_WEBHOOK_CACHE_INVALIDATION_SECRET',
        format: String,
      },
    },
    strapiClient: {
      graphqlApiUri: {
        default: 'http://localhost:1337/graphql',
        doc: 'Base URL for GraphQL API',
        env: 'STRAPI_CLIENT_GRAPHQL_API_URI',
        format: String,
      },
      apiKey: {
        default: '',
        doc: 'GraphQL Content API key for Strapi to fetch RP-provided content',
        env: 'STRAPI_CLIENT_API_KEY',
        format: String,
      },
      memCacheTTL: {
        default: 300,
        doc: 'Strapi client memory cache TTL in seconds',
        env: 'STRAPI_CLIENT_MEM_CACHE_TTL',
        format: Number,
      },
      firestoreCacheCollectionName: {
        default: 'fxa-auth-server-strapi-query-cache',
        doc: 'Firestore collection name to store CMS query cache',
        env: 'STRAPI_CLIENT_FIRESTORE_CACHE_COLLECTION_NAME',
        format: String,
      },
      firestoreCacheTTL: {
        default: 1800,
        doc: 'Strapi client Firestore cache TTL in seconds',
        env: 'STRAPI_CLIENT_FIRESTORE_CACHE_TTL',
        format: Number,
      },
      firestoreOfflineCacheTTL: {
        default: 604800,
        doc: 'Strapi client Firestore offline cache TTL in seconds, used for when Strapi is down',
        env: 'STRAPI_CLIENT_FIRESTORE_OFFLINE_CACHE_TTL',
        format: Number,
      },
      webhookSecret: {
        default: 'PLACEHOLDER',
        doc: 'Strapi client webhook secret',
        env: 'STRAPI_CLIENT_WEBHOOK_SECRET',
        format: String,
      },
    },
  },
  cloudTasks: CloudTasksConvictConfigFactory(),
  cloudScheduler: {
    oidc: {
      aud: {
        default: '',
        doc: 'The audience value of the id token payload.',
        env: `AUTH_CLOUDSCHEDULER_OIDC_AUD`,
        format: String,
      },
      serviceAccountEmail: {
        default: '',
        doc: 'The GCP service account email address.',
        env: `AUTH_CLOUDSCHEDULER_OIDC_EMAIL`,
        format: String,
      },
    },
    deleteUnverifiedAccounts: {
      sinceDays: {
        default: 15,
        doc: 'The time since which unverified accounts should be deleted.',
        env: `AUTH_CLOUDSCHEDULER_DELETE_UNVERIFIED_ACCOUNTS_SINCE_DAYS`,
        format: Number,
      },
      durationDays: {
        default: 15,
        doc:
          'The duration to delete accounts from the since day. For example, ' +
          'if sinceDay is 15 and duration is 15, unverified accounts created ' +
          'between 15 and 30 days ago will be deleted.',
        env: `AUTH_CLOUDSCHEDULER_DELETE_UNVERIFIED_ACCOUNTS_DURATION_DAYS`,
        format: Number,
      },
      taskLimit: {
        default: 200,
        env: `AUTH_CLOUDSCHEDULER_DELETE_UNVERIFIED_ACCOUNTS_TASK_LIMIT`,
        format: Number,
      },
    },
  },
  rateLimit: {
    ignoreIPs: {
      default: undefined,
      doc: 'Set of IPs to ignore while rate limiting. Rules will not apply to these values.',
      env: 'RATE_LIMIT__IGNORE_IPS',
      format: Array,
    },
    ignoreUIDs: {
      default: undefined,
      doc: 'Set of UIDs to ignore while rate limiting. Rules will not apply to these values.',
      env: 'RATE_LIMIT__IGNORE_UIDS',
      format: Array,
    },
    ignoreEmails: {
      default: undefined,
      doc: 'Set of emails to ignore while rate limiting. Rules will not apply to these values. Values can be a string or parsable regex.',
      env: 'RATE_LIMIT__IGNORE_EMAILS',
      format: Array,
    },
    rules: {
      default: fs.readFileSync(`${__dirname}/rate-limit-rules.txt`, 'utf8'),
      doc: 'Rules for rate limiting user actions. These are essentially customs v2 rules.',
      env: 'RATE_LIMIT__RULES',
      format: String,
    },
    checkAllEndpoints: {
      default: true,
      doc: 'Enables automatic rate limiting checks on all end points. Action will be {HTTP_METHOD}_${PATH.replaceAll("/","_")}',
      env: 'RATE_LIMIT__CHECK_ALL_ENDPOINTS',
      format: Boolean,
    },
    skipEndpoints: {
      default: [
        '/__lbheartbeat__',
        '/config',
        '/__heartbeat__',
        '/__version__',
        '/',
        // Versioned path — must match request.route.path.
        '/v1/introspect',
      ],
      doc: 'When checkAllEndpoints is true, this is allows certain endpoints to be skipped from the automatic customs check.',
      env: 'RATE_LIMIT__SKIP_ENDPOINTS',
      format: Array,
    },
    emailAliasNormalization: {
      default: JSON.stringify([
        { domain: 'mozilla.com', regex: '\\+.*', replace: '' },
      ]),
      doc: 'List of email domain configurations for alias normalization. Each entry should have domain, regex, and replace properties. Example: [{domain: "mozilla.com", regex: "\\+[^@]+", replace: ""}]',
      env: 'RATE_LIMIT__EMAIL_ALIAS_NORMALIZATION',
      format: String,
    },
    bigquery: {
      enabled: {
        default: false,
        doc: 'Enable logging rate limit checks to BigQuery',
        env: 'RATE_LIMIT__BIGQUERY__ENABLED',
        format: Boolean,
      },
      projectId: {
        default: '',
        doc: 'GCP project ID for BigQuery',
        env: 'RATE_LIMIT__BIGQUERY__PROJECT_ID',
        format: String,
      },
      dataset: {
        default: 'fxa',
        doc: 'BigQuery dataset name',
        env: 'RATE_LIMIT__BIGQUERY__DATASET',
        format: String,
      },
      table: {
        default: 'rate_limit_checks_v2',
        doc: 'BigQuery table name',
        env: 'RATE_LIMIT__BIGQUERY__TABLE',
        format: String,
      },
      flushIntervalMs: {
        default: 5000,
        doc: 'How often to flush buffered events to BigQuery (ms)',
        env: 'RATE_LIMIT__BIGQUERY__FLUSH_INTERVAL_MS',
        format: Number,
      },
      batchSize: {
        default: 100,
        doc: 'Max events to buffer before flushing to BigQuery',
        env: 'RATE_LIMIT__BIGQUERY__BATCH_SIZE',
        format: Number,
      },
    },
  },
  recoveryPhone: {
    enabled: {
      default: false,
      doc: 'Enable recovery phone feature',
      env: 'RECOVERY_PHONE__ENABLED',
      format: Boolean,
    },
    allowedRegions: {
      default: ['CA', 'US'],
      doc: 'Allowed regions for recovery phone',
      env: 'RECOVERY_PHONE__ALLOWED_REGIONS',
      format: Array,
    },
    otp: {
      kind: {
        default: 'recovery-phone-code',
        doc: 'An identifier for the type of otp codes being sent out',
        env: 'RECOVERY_PHONE__OTP__KIND',
        format: String,
      },
      digits: {
        default: 6,
        doc: 'The number of digits in an otp code',
        env: 'RECOVERY_PHONE__OTP__DIGITS',
        format: Number,
      },
    },
    maxRegistrationsPerNumber: {
      default: 5,
      doc: 'Max number of uids that can be associated to the same phone number.',
      env: 'RECOVERY_PHONE__MAX_UID_PER_NUMBER',
      format: Number,
    },
    sms: {
      from: {
        default: ['15005550006'],
        doc: 'The twilio number messages are sent from.',
        env: 'RECOVERY_PHONE__SMS__FROM',
        format: Array,
      },
      maxMessageSegmentLength: {
        default: 1,
        doc: 'Max allowed sms message segment length',
        env: 'RECOVERY_PHONE__SMS__MAX_MESSAGE_SEGMENT_LENGTH',
        format: Number,
      },
      validNumberPrefixes: {
        default: ['+1'], // USA and Canada
        doc: 'Allowed phone number prefixes. Controls the numbers that a message can be sent to.',
        env: 'RECOVERY_PHONE__SMS__VALID_NUMBER_PREFIXES',
        format: Array,
      },
      validCountryCodes: {
        default: ['US', 'CA'], // USA and Canada
        doc: 'Allowed phone number prefixes. Controls the countries that a message can be sent to.',
        env: 'RECOVERY_PHONE__SMS__VALID_COUNTRY_CODES',
        format: Array,
      },
      maxRetries: {
        default: 3,
        doc: 'Number of times an sms message can be retried in the event a sms sending rate limit is encountered. Note that we use an exponential back off here. e.g. 3 would mean up to a 1s, 2s and then 4s retry.',
        env: 'RECOVERY_PHONE__SMS__MAX_RETRIES',
        format: Number,
      },
      smsPumpingRiskThreshold: {
        default: 75,
        doc: 'Max sms pumping risk score allowed. Value is from 0 to 100. e.g. 74-90 is moderate risk. See twilio docs for more info. https://www.twilio.com/docs/lookup/v2-api/sms-pumping-risk',
        env: 'RECOVERY_PHONE__SMS__SMS_PUMPING_RISK_THRESHOLD',
        format: Number,
      },
      extraLookupFields: {
        default: [],
        doc: 'Extra data to fetch about phone numbers being registered for sms backup.',
        env: 'RECOVERY_PHONE__SMS__EXTRA_LOOKUP_FIELDS',
        format: Array,
      },
    },
  },
  passkeys: {
    enabled: {
      default: false,
      doc: 'Primary switch for passkeys. Must be true for registrationEnabled or authenticationEnabled to take effect.',
      env: 'PASSKEYS__ENABLED',
      format: Boolean,
    },
    registrationEnabled: {
      default: false,
      doc: 'Enable passkey registration and management (add/view/delete/rename). Requires passkeys.enabled.',
      env: 'PASSKEYS__REGISTRATION_ENABLED',
      format: Boolean,
    },
    authenticationEnabled: {
      default: false,
      doc: 'Enable passkey authentication (sign in with passkey). Requires passkeys.enabled.',
      env: 'PASSKEYS__AUTHENTICATION_ENABLED',
      format: Boolean,
    },
    passwordlessSyncEnabled: {
      default: false,
      doc: 'Enable passwordless sync sign-in, where kB is recovered from a passkey-wrapped envelope instead of the password. Requires passkeys.enabled.',
      env: 'PASSKEYS__PASSWORDLESS_SYNC_ENABLED',
      format: Boolean,
    },
    rpId: {
      default: '',
      doc: 'WebAuthn Relying Party ID. Must match the domain of the deployment (e.g. "accounts.firefox.com"). Required when passkeys are enabled.',
      env: 'PASSKEYS__RP_ID',
      format: String,
    },
    allowedOrigins: {
      default: [],
      doc: 'List of allowed origins for WebAuthn registration and authentication ceremonies. Must be full origins (scheme + host + optional port), e.g. ["https://accounts.firefox.com"]. Must have at least one entry when passkeys are enabled.',
      env: 'PASSKEYS__ALLOWED_ORIGINS',
      format: Array,
    },
    challengeTimeout: {
      default: 300000,
      doc: 'Time in milliseconds before a WebAuthn challenge expires. Defaults to 300000 ms (5 minutes).',
      env: 'PASSKEYS__CHALLENGE_TIMEOUT',
      format: Number,
    },
    maxPasskeysPerUser: {
      default: 10,
      doc: 'Maximum number of passkeys a single user account may register.',
      env: 'PASSKEYS__MAX_PASSKEYS_PER_USER',
      format: Number,
    },
    residentKey: {
      default: 'required',
      doc: 'WebAuthn resident-key (discoverable credential) requirement. One of "required", "preferred", or "discouraged". Discoverable credential flow won\'t work if not set to "required".',
      env: 'PASSKEYS__RESIDENT_KEY',
      format: ['required', 'preferred', 'discouraged'],
    },
    authenticatorAttachment: {
      default: '',
      doc: 'Optional authenticator attachment preference. One of "platform" (device-bound) or "cross-platform" (roaming key)',
      env: 'PASSKEYS__AUTHENTICATOR_ATTACHMENT',
      format: ['platform', 'cross-platform', ''],
    },
    requestPrfAtRegistration: {
      default: false,
      doc: 'Request the WebAuthn PRF extension at passkey registration.',
      env: 'PASSKEYS__REQUEST_PRF_AT_REGISTRATION',
      format: Boolean,
    },
    prfSalt: {
      default: '',
      doc: 'Static base64url salt supplied as the WebAuthn PRF eval input',
      env: 'PASSKEYS__PRF_SALT',
      format: String,
    },
    requestPrfAtAuthentication: {
      default: 'off',
      doc: 'Scope of the WebAuthn PRF request at sign-in. "off" (kill switch) never requests PRF; "keys-required" requests it only for keys-required (Sync) sign-ins; "all" requests it for every passkey sign-in. Validated/normalized in buildPasskeyConfig (invalid → "off"); String format here so a bad value cannot crash startup.',
      env: 'PASSKEYS__REQUEST_PRF_AT_AUTHENTICATION',
      format: String,
    },
  },
  accountRiskBands: {
    enabled: {
      default: false,
      doc: 'Enable fraud risk bands: the band sync endpoint, and reading bands from accountRiskBands',
      env: 'ACCOUNT_RISK_BANDS__ENABLED',
      format: Boolean,
    },
  },
  twilio: {
    credentialMode: {
      default: '',
      doc: 'Which credential set to use. Options are "", "test", "default", or "apiKeys".',
      env: 'RECOVERY_PHONE__TWILIO__CREDENTIAL_MODE',
      format: String,
    },
    testAccountSid: {
      default: 'AC_REPLACEMEWITHKEY',
      doc: 'Twilio Testing Account ID. Note must be used for tests leveraging Twilio magic phone numbers. Required when credentialMode is test.',
      env: 'RECOVERY_PHONE__TWILIO__TEST_ACCOUNT_SID',
      format: String,
    },
    testAuthToken: {
      default: '',
      doc: 'Twilio Testing Account Auth Token. Note must be used for tests leverage Twilio magic phone numbers. Required when credentialMode is test.',
      env: 'RECOVERY_PHONE__TWILIO__TEST_AUTH_TOKEN',
      format: String,
    },
    accountSid: {
      default: 'AC_REPLACEMEWITHKEY',
      doc: 'Twilio Account ID.  Required when credentialMode is default or apiKeys.',
      env: 'RECOVERY_PHONE__TWILIO__ACCOUNT_SID',
      format: String,
    },
    authToken: {
      default: '',
      doc: 'Twilio Auth Token to access api. Note, using apiKey/apiSecret is preferred. Required when credentialMode is default.',
      env: 'RECOVERY_PHONE__TWILIO__AUTH_TOKEN',
    },
    apiKey: {
      default: '',
      doc: 'An api key used to access the twilio rest api. Required when credentialMode is apiKeys.',
      env: 'RECOVERY_PHONE__TWILIO__API_KEY',
    },
    apiSecret: {
      default: '',
      doc: 'A secret used in conjunction with the apiKey to access the twilio rest api. Required when credentialMode is apiKeys.',
      env: 'RECOVERY_PHONE__TWILIO__API_SECRET',
    },
    webhookUrl: {
      default: '',
      doc: 'Webhook url registered with twilio for message status updates',
      env: 'RECOVERY_PHONE__TWILIO__WEBHOOK_URL',
    },
    validateWebhookCalls: {
      default: true,
      doc: 'Controls if twilio signature is validated during webhook calls from twilio',
      env: 'RECOVERY_PHONE__TWILIO__VALIDATE_WEBHOOK_CALLS',
    },
    fxaPublicKey: {
      default: '',
      doc: 'A key used to to for validating signature in webhook calls.',
      env: 'RECOVERY_PHONE__TWILIO__FXA_PUBLIC_KEY',
    },
    fxaPrivateKey: {
      default: '',
      doc: 'A private key used for signing messages provided to twilio webhook calls.',
      env: 'RECOVERY_PHONE__TWILIO__FXA_PRIVATE_KEY',
    },
  },
  recordedFuture: {
    identityApiKey: {
      default: '',
      doc: 'API key to access the Identity API of Recorded Future',
      format: String,
      env: 'RECORDED_FUTURE__IDENTITY_API_KEY',
    },
  },
  cmsl10n: {
    enabled: {
      default: false,
      doc: 'Enable localization on the /cms/config endpoint. When enabled, the endpoint will attempt to fetch and merge localized FTL content with the base CMS configuration. When disabled, only the base configuration is returned.',
      env: 'CMS_L10N_ENABLED',
      format: Boolean,
    },
    strapiWebhook: {
      enabled: {
        default: false,
        doc: 'Enable Strapi webhook for creating l10n PRs',
        env: 'CMS_L10N_STRAPI_WEBHOOK_ENABLED',
        format: Boolean,
      },
      secret: {
        default: 'Bearer CHANGEME',
        doc: 'The secret used in the Authorization header for the webhook',
        env: 'CMS_L10N_STRAPI_WEBHOOK_SECRET',
        format: String,
      },
      strapiUrl: {
        default: 'http://localhost:1337',
        doc: 'Strapi webhook URL',
        env: 'CMS_L10N_STRAPI_WEBHOOK_STRAPI_URL',
        format: String,
      },
    },
    ftlUrl: {
      template: {
        default:
          'https://raw.githubusercontent.com/mozilla/fxa-cms-l10n/main/locales/{locale}/cms.ftl',
        doc: 'URL template for FTL files. Use {locale} placeholder for locale substitution',
        env: 'CMS_L10N_FTL_URL_TEMPLATE',
        format: String,
      },
      timeout: {
        default: 5000, // 5 seconds
        doc: 'Timeout for FTL requests in milliseconds',
        env: 'CMS_L10N_FTL_TIMEOUT',
        format: Number,
      },
    },
    ftlCache: {
      memoryTtl: {
        default: 900, // 15 minutes
        doc: 'TTL for FTL content in memory cache (seconds)',
        env: 'CMS_L10N_FTL_CACHE_MEMORY_TTL',
        format: Number,
      },
      firestoreTtl: {
        default: 3600, // 1 hour
        doc: 'TTL for FTL content in Firestore cache (seconds)',
        env: 'CMS_L10N_FTL_CACHE_FIRESTORE_TTL',
        format: Number,
      },
      firestoreOfflineTtl: {
        default: 604800, // 7 days
        doc: 'TTL for FTL content in Firestore offline cache (seconds)',
        env: 'CMS_L10N_FTL_CACHE_FIRESTORE_OFFLINE_TTL',
        format: Number,
      },
    },
    github: {
      token: {
        default: 'fake_test',
        doc: 'GitHub personal access token for creating PRs',
        env: 'CMS_L10N_GITHUB_TOKEN',
        format: String,
      },
      owner: {
        default: 'vbudhram',
        doc: 'GitHub repository owner',
        env: 'CMS_L10N_GITHUB_OWNER',
        format: String,
      },
      repo: {
        default: 'fxa-cms-l10n',
        doc: 'GitHub repository name',
        env: 'CMS_L10N_GITHUB_REPO',
        format: String,
      },
      branch: {
        default: 'main',
        doc: 'GitHub base branch for PRs',
        env: 'CMS_L10N_GITHUB_BRANCH',
        format: String,
      },
    },
  },
  mfa: {
    enabled: {
      default: true,
      doc: 'Flag for whether or not mfa are enabled.',
      format: Boolean,
      env: 'MFA__ENABLED',
    },
    actions: {
      default: [
        '2fa',
        'email',
        'recovery_key',
        'password',
        'passkey',
        'sync_data',
      ],
      doc: 'Actions protected by MFA',
      format: Array,
      env: 'MFA__ACTIONS',
    },
    jwt: {
      expiresInSec: {
        default: 60 * 10,
        doc: 'Duration that JWT tokens guarding mfa last for.',
        format: Number,
        env: 'MFA__JWT__EXPIRES_IN_SEC',
      },
      issuer: {
        default: 'accounts.firefox.com',
        doc: 'The value of the `iss` property of the id_token',
        format: String,
        env: 'MFA__JWT__ISSUER',
      },
      audience: {
        default: 'fxa',
        doc: 'The audience for the mfa token.',
        format: String,
        env: 'MFA__JWT__AUDIENCE',
      },
      secretKey: {
        default: 'foxes',
        doc: 'The secret key to sign tokens with. Do not share!',
        format: String,
        env: 'MFA__JWT__KEY',
      },
    },
    otp: {
      epoch: {
        default: undefined,
        doc: 'Overrides epoch otp options',
        format: Number,
        env: 'MFA__OTP__EPOCH',
      },
      step: {
        // The time interval to use. In this case 1 second
        default: 5 * 60,
        doc: 'Overrides step otp options',
        format: Number,
        env: 'MFA__OTP__STEP',
      },
      window: {
        // Number of steps contained in the window. In this case
        // 5 minutes worth of steps
        default: 1,
        doc: 'Overrides window otp options',
        format: Number,
        env: 'MFA__OTP__WINDOW',
      },
      digits: {
        default: 6,
        doc: 'Length of code',
        format: Number,
        env: 'MFA__OTP__DIGITS',
      },
    },
  },
  registeredClients: {
    refreshInterval: {
      default: 60_000,
      doc: 'The interval in ms at which we update the list of known registered client ids',
      env: 'REGISTERED_CLIENTS__REFRESH_INTERVAL',
      format: Number,
    },
  },
});

// handle configuration files.  you can specify a CSV list of configuration
// files to process, which will be overlayed in order, in the CONFIG_FILES
// environment variable.

let envConfig = path.join(__dirname, `${convictConf.get('env')}.json`);
envConfig = `${envConfig},${process.env.CONFIG_FILES || ''}`;
const files = envConfig.split(',').filter(fs.existsSync);
convictConf.loadFile(files);
convictConf.validate();

// set the public url as the issuer domain for assertions
convictConf.set('domain', url.parse(convictConf.get('publicUrl')).host);

// derive fxa-auth-mailer configuration from our content-server url
const baseUri = convictConf.get('contentServer.url');
convictConf.set('smtp.accountSettingsUrl', `${baseUri}/settings`);
convictConf.set(
  'smtp.accountRecoveryCodesUrl',
  `${baseUri}/settings/two_step_authentication/replace_codes`
);
convictConf.set(
  'smtp.twoFactorSupportUrl',
  'https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication'
);
convictConf.set('smtp.verificationUrl', `${baseUri}/verify_email`);
convictConf.set('smtp.passwordResetUrl', `${baseUri}/complete_reset_password`);
convictConf.set('smtp.initiatePasswordResetUrl', `${baseUri}/reset_password`);
convictConf.set(
  'smtp.initiatePasswordChangeUrl',
  `${baseUri}/settings/change_password`
);
convictConf.set('smtp.verifyLoginUrl', `${baseUri}/complete_signin`);
convictConf.set(
  'smtp.accountFinishSetupUrl',
  `${baseUri}/post_verify/finish_account_setup/set_password`
);
convictConf.set('smtp.reportSignInUrl', `${baseUri}/report_signin`);
convictConf.set(
  'smtp.revokeAccountRecoveryUrl',
  `${baseUri}/settings#recovery-key`
);
convictConf.set(
  'smtp.createAccountRecoveryUrl',
  `${baseUri}/settings/account_recovery`
);
convictConf.set(
  'smtp.manageTwoFactorSettingsUrl',
  `${baseUri}/settings#two-step-authentication`
);
convictConf.set(
  'smtp.verifyPrimaryEmailUrl',
  `${baseUri}/verify_primary_email`
);
convictConf.set('smtp.syncUrl', `${baseUri}/connect_another_device`);

convictConf.set('isProduction', convictConf.get('env') === 'prod');

//sns endpoint is not to be set in production
if (convictConf.has('snsTopicEndpoint') && convictConf.get('env') !== 'dev') {
  throw new Error('snsTopicEndpoint is only allowed in dev env');
}

if (convictConf.get('env') === 'dev') {
  if (!process.env.AWS_ACCESS_KEY_ID) {
    process.env.AWS_ACCESS_KEY_ID = 'DEV_KEY_ID';
  }
  if (!process.env.AWS_SECRET_ACCESS_KEY) {
    process.env.AWS_SECRET_ACCESS_KEY = 'DEV_ACCESS_KEY';
  }
}

if (convictConf.get('oauthServer.openid.keyFile')) {
  const keyFile = path.resolve(
    __dirname,
    '..',
    convictConf.get('oauthServer.openid.keyFile')
  );
  convictConf.set('oauthServer.openid.keyFile', keyFile);
  // If the file doesnt exist, or contains an empty object, then there's no active key.
  convictConf.set('oauthServer.openid.key', null);
  if (fs.existsSync(keyFile)) {
    const key = JSON.parse(fs.readFileSync(keyFile, 'utf-8'));
    if (key && Object.keys(key).length > 0) {
      convictConf.set('oauthServer.openid.key', key);
    }
  }
} else if (
  Object.keys(convictConf.get('oauthServer.openid.key')).length === 0
) {
  convictConf.set('oauthServer.openid.key', null);
}

if (convictConf.get('oauthServer.openid.newKeyFile')) {
  const newKeyFile = path.resolve(
    __dirname,
    '..',
    convictConf.get('oauthServer.openid.newKeyFile')
  );
  convictConf.set('oauthServer.openid.newKeyFile', newKeyFile);
  // If the file doesnt exist, or contains an empty object, then there's no new key.
  convictConf.set('oauthServer.openid.newKey', null);
  if (fs.existsSync(newKeyFile)) {
    const newKey = JSON.parse(fs.readFileSync(newKeyFile, 'utf-8'));
    if (newKey && Object.keys(newKey).length > 0) {
      convictConf.set('oauthServer.openid.newKey', newKey);
    }
  }
} else if (
  Object.keys(convictConf.get('oauthServer.openid.newKey')).length === 0
) {
  convictConf.set('oauthServer.openid.newKey', null);
}

if (convictConf.get('oauthServer.openid.oldKeyFile')) {
  const oldKeyFile = path.resolve(
    __dirname,
    '..',
    convictConf.get('oauthServer.openid.oldKeyFile')
  );
  convictConf.set('oauthServer.openid.oldKeyFile', oldKeyFile);
  // If the file doesnt exist, or contains an empty object, then there's no old key.
  convictConf.set('oauthServer.openid.oldKey', null);
  if (fs.existsSync(oldKeyFile)) {
    const oldKey = JSON.parse(fs.readFileSync(oldKeyFile, 'utf-8'));
    if (oldKey && Object.keys(oldKey).length > 0) {
      convictConf.set('oauthServer.openid.oldKey', oldKey);
    }
  }
} else if (
  Object.keys(convictConf.get('oauthServer.openid.oldKey')).length === 0
) {
  convictConf.set('oauthServer.openid.oldKey', null);
}

// Ensure secrets are not set to their default values in production.
if (convictConf.get('isProduction')) {
  const SECRET_SETTINGS = [
    'metrics.flow_id_key',
    'mfa.jwt.secretKey',
    'oauth.jwtSecretKeys',
    'oauth.secretKey',
    'profileServer.secretBearerToken',
    'sessionTokenHandle.key',
  ];
  for (const key of SECRET_SETTINGS) {
    if (convictConf.get(key) === convictConf.default(key)) {
      throw new Error(`Config '${key}' must be set in production`);
    }
  }
}

// Sole root of trust for every `strategy: 'mfa'` route. An HS256 key shorter
// than its 256-bit MAC can be brute-forced offline from any captured token.
// Stage is held to the same bar so a weak key fails there first.
if (['prod', 'stage'].includes(convictConf.get('env'))) {
  const MFA_JWT_KEY_MIN_BYTES = 32;
  const mfaJwtKey = convictConf.get('mfa.jwt.secretKey');
  if (Buffer.byteLength(mfaJwtKey, 'utf8') < MFA_JWT_KEY_MIN_BYTES) {
    throw new Error(
      `Config 'mfa.jwt.secretKey' must be at least ${MFA_JWT_KEY_MIN_BYTES} bytes in production and stage`
    );
  }
}

// Stage holds real users' OTP codes too, so it needs a real HMAC key.
if (['prod', 'stage'].includes(convictConf.get('env'))) {
  const OTP_HASH_KEY_MIN_BYTES = 32;
  const otpHashKey = convictConf.get('otp.hashKey');
  if (otpHashKey === convictConf.default('otp.hashKey')) {
    throw new Error("Config 'otp.hashKey' must be set in production and stage");
  }
  if (Buffer.byteLength(otpHashKey, 'utf8') < OTP_HASH_KEY_MIN_BYTES) {
    throw new Error(
      `Config 'otp.hashKey' must be at least ${OTP_HASH_KEY_MIN_BYTES} bytes in production and stage`
    );
  }
}

// A JWKS override redirects id_token trust away from the real provider. It
// exists for the local mock IdP and must never reach a deployed environment.
if (convictConf.get('env') !== 'dev') {
  for (const key of ['googleAuthConfig.jwksUri', 'appleAuthConfig.jwksUri']) {
    if (convictConf.get(key)) {
      throw new Error(`Config '${key}' may only be set when NODE_ENV=dev`);
    }
  }
}

// The OpenID Connect provider needs an issuer and a client id. Its URLs carry
// the client secret, the code and the keys of its id_tokens, so they need
// HTTPS outside dev (a provider on a loopback host is fine), and can't hold a
// user name or password. Endpoints from discovery are checked when fetched.
if (convictConf.get('oidcAuthConfig.enabled')) {
  for (const key of [
    'oidcAuthConfig.issuer',
    'oidcAuthConfig.clientId',
  ] as const) {
    if (!convictConf.get(key).trim()) {
      throw new Error(
        `Config '${key}' must be set when oidcAuthConfig.enabled is on`
      );
    }
  }
  // The issuer is used as it is: in the discovery URL and in the exact iss
  // checks, so surrounding whitespace would fail every sign-in.
  const issuer = convictConf.get('oidcAuthConfig.issuer');
  if (issuer !== issuer.trim()) {
    throw new Error(
      "Config 'oidcAuthConfig.issuer' may not have leading or trailing whitespace"
    );
  }
  for (const key of [
    'oidcAuthConfig.issuer',
    'oidcAuthConfig.tokenEndpoint',
    'oidcAuthConfig.jwksUri',
  ] as const) {
    const value = convictConf.get(key);
    if (value && !isAllowedOidcUrl(value, convictConf.get('env'))) {
      throw new Error(
        `Config '${key}' must be an https URL without a user name or password (http only on a loopback host or with NODE_ENV=dev)`
      );
    }
  }
  const unusableAlgs = configuredOidcAlgs(
    convictConf.get('oidcAuthConfig.idTokenSigningAlgs')
  ).filter((alg) => !OIDC_ASYMMETRIC_ALGS.includes(alg));
  if (unusableAlgs.length) {
    throw new Error(
      `Config 'oidcAuthConfig.idTokenSigningAlgs' may only list ${OIDC_ASYMMETRIC_ALGS.join(', ')}, not ${unusableAlgs.join(', ')}`
    );
  }
}

// The emulator flag lets the cloud-tasks routes run without OIDC auth.
// CI sets it with NODE_ENV=test, so only deployed environments are refused.
if (
  convictConf.get('cloudTasks.useLocalEmulator') &&
  ['prod', 'stage'].includes(convictConf.get('env'))
) {
  throw new Error(
    "Config 'cloudTasks.useLocalEmulator' must not be set in production or stage"
  );
}

export type conf = typeof convictConf;
export type ConfigType = ReturnType<conf['getProperties']>;

export { convictConf as config };
export default convictConf;
