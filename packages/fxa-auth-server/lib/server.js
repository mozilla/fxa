/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

'use strict';

const fs = require('fs');
const Hapi = require('@hapi/hapi');
const HapiSwagger = require('hapi-swagger');
const { buildOpenApi, hideZodRoutesFromSwagger } = require('./openapi');
const path = require('path');
const { getRemoteAddressChain } = require('./getRemoteAddressChain');
const userAgent = require('fxa-shared/lib/user-agent').parseToScalars;
const schemeRefreshToken = require('./routes/auth-schemes/refresh-token');
const authOauth = require('./routes/auth-schemes/auth-oauth');
const sharedSecretAuth = require('./routes/auth-schemes/shared-secret');
const pubsubAuth = require('./routes/auth-schemes/pubsub');
const googleOIDC = require('./routes/auth-schemes/google-oidc');
const { HEX_STRING } = require('./routes/validators');
const Sentry = require('@sentry/node');
const { configureSentry } = require('./sentry');
const { resolveClientTags } = require('./metrics/client-tags');
const { swaggerOptions } = require('../docs/swagger/swagger-options');
const { Account } = require('fxa-shared/db/models/auth');
const { determineLocale } = require('../../../libs/shared/l10n/src');
const { logErrorWithGlean } = require('./metrics/glean');
const { retryAfterHeaderValue } = require('@fxa/accounts/errors');
const mfa = require('./routes/auth-schemes/mfa');
const verifiedSessionToken = require('./routes/auth-schemes/verified-session-token');

function trimLocale(header) {
  if (!header) {
    return header;
  }
  if (header.length < 256) {
    return header.trim();
  }
  const parts = header.split(',');
  let str = parts[0];
  if (str.length >= 255) {
    return null;
  }
  for (let i = 1; i < parts.length && str.length + parts[i].length < 255; i++) {
    str += `,${parts[i]}`;
  }
  return str.trim();
}

// Only Joi's `string.pattern.*` messages embed the failing value, which in a
// response payload is user data. They render it quoted, so redact that form
// rather than every occurrence, which would shred a message on a short value.
function redactValue(message, value) {
  if (typeof value !== 'string' || value === '') {
    return message;
  }
  return message.replaceAll(`"${value}"`, '"<redacted>"');
}

// Joi collapses a nested `alternatives()` failure into a single
// `alternatives.match` and hides the real cause under `context.details`. Walk
// down to the leaves so the failing field and its constraint survive.
function flattenValidationDetails(details) {
  const leaves = new Map();
  const walk = (list) => {
    for (const detail of list || []) {
      const nested = detail.context?.details;
      if (nested?.length) {
        walk(nested);
        continue;
      }
      // Array indexes are data, not schema. Collapse them so the same failure
      // at items 0 and 3 groups as one Sentry issue instead of two.
      const path = (detail.path || [])
        .map((segment) => (typeof segment === 'number' ? '*' : segment))
        .join('.');
      // Path and type alone collide: an alternatives() of two string patterns
      // reports `string.pattern.base` twice on the same path. The pattern is
      // schema, not response data, so it is safe to report and stable.
      const constraint = detail.context?.regex?.source ?? '';
      leaves.set(`${path}:${detail.type}:${constraint}`, {
        path,
        type: detail.type,
        constraint,
        message: redactValue(detail.message, detail.context?.value),
      });
    }
  };
  walk(details);
  // Plain codepoint order, not localeCompare: two hosts on different ICU
  // collations must not fingerprint the same failure two ways.
  return [...leaves.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([, leaf]) => leaf);
}

function logValidationError(response, log) {
  log.error('server.ValidationError', response);

  const details = flattenValidationDetails(response.details);
  const summary = details
    .map((d) => `${d.path || '<root>'} (${d.type})`)
    .join(', ');
  const message = details.length
    ? `Response validation failed: ${summary}`
    : 'Response validation failed';

  Sentry.withScope((scope) => {
    scope.setContext('validationError', { details });
    if (details.length) {
      // Group on the field and the constraint, not on the collapsed top-level
      // message, which is identical for every alternatives() mismatch.
      scope.setFingerprint([
        'response-validation',
        ...details.map((d) => `${d.path}:${d.type}:${d.constraint}`),
      ]);
    }
    Sentry.captureMessage(message, 'error');
  });
}

function logEndpointErrors(response, log) {
  // When requests to DB timeout and fail for unknown reason they are an 'EndpointError'.
  // The error response hides error information from the user, but we log it here
  // to better understand the DB timeouts.
  if (response.__proto__ && response.__proto__.name === 'EndpointError') {
    const endpointLog = {
      message: response.message,
      reason: response.reason,
    };
    if (response.attempt && response.attempt.method) {
      // log the DB attempt to understand the action
      endpointLog.method = response.attempt.method;
    }
    log.error('server.EndpointError', endpointLog);
  }
}

function translateStripeErrors(response) {
  if (response?.type === 'StripeAuthenticationError') {
    response.output = {
      statusCode: response.statusCode,
      payload: {
        ...response.output.payload,
        statusCode: response.statusCode,
        error: response.type,
        message: response.message,
      },
    };
  }

  return response;
}

async function create(
  log,
  error,
  config,
  routes,
  db,
  statsd,
  glean,
  customs,
  oauthDb
) {
  const getGeoData = require('./geodb')(log);
  const { getRegisteredClientIds } = require('./registeredClients');
  const metricsContext = require('./metrics/context')(log, config);
  const metricsEvents = require('./metrics/events')(log, config, glean);
  const { sharedSecret: SUBSCRIPTIONS_SECRET } = config.subscriptions;

  function makeCredentialFn(dbGetFn) {
    return function (id) {
      log.trace('DB.getToken', { id: id });
      if (!HEX_STRING.test(id)) {
        return null;
      }

      return (async () => {
        const token = await dbGetFn(id);

        // Only the session-token lookup returns accounts.disabledAt. The
        // other token kinds are refused at creation instead (db.ts).
        if (token.disabledAt) {
          log.info('auth.token.account_disabled', { uid: token.uid });
          statsd.increment('auth.token.account_disabled', [
            `kind:${token.constructor.tokenTypeID}`,
          ]);
          return null;
        }

        if (!token.expired(Date.now())) {
          return token;
        }

        const err = error.invalidToken('The authentication token has expired');
        if (token.constructor.tokenTypeID === 'sessionToken') {
          return (async () => {
            try {
              await db.pruneSessionTokens(token.uid, [token]);
            } catch (ignoreError) {
              // Ignore errors
            }
            throw err;
          })();
        }
        return null;
      })();
    };
  }

  const serverOptions = {
    host: config.listen.host,
    port: config.listen.port,
    routes: {
      cors: {
        additionalExposedHeaders: ['Timestamp', 'Accept-Language'],
        additionalHeaders: ['sentry-trace', 'baggage', 'fxa-ci'],
        // If we're accepting CORS from any origin then use Hapi's "ignore" mode,
        // which is more forgiving of missing Origin header.
        origin: config.corsOrigin[0] === '*' ? 'ignore' : config.corsOrigin,
      },
      security: {
        hsts: {
          maxAge: 31536000,
          includeSubdomains: true,
        },
        // Hapi defaults this to 'disabled'. Keep the header on.
        xss: 'enabled',
      },
      state: {
        parse: false,
      },
      payload: {
        maxBytes: 16384,
      },
      files: {
        relativeTo: path.dirname(__dirname),
      },
      validate: {
        options: {
          stripUnknown: true,
        },
        failAction: async (request, h, err) => {
          // Starting with Hapi 17, the framework hides the validation info
          // We want the full validation information and use it in `onPreResponse` below

          // See: https://github.com/hapijs/hapi/issues/3706#issuecomment-349765943
          throw err;
        },
      },
      response: { options: { abortEarly: false } },
      // TEMP (FXA-AUTH-2ST diag): if the log above reports side:'response-schema',
      // REPLACE the `response:` line above with the block below to capture the
      // failing response's key NAMES (not values) — i.e. which field matches no
      // response alternative. Global (affects all routes); re-throws to preserve
      // existing 500 behavior.
      // response: {
      //   options: { abortEarly: false },
      //   failAction: (request, h, err) => {
      //     log.error('oauth.response.validationError.debug', {
      //       path: request.route?.path,
      //       grantType: request.payload?.grant_type,
      //       responseKeys: request.response?.source
      //         ? Object.keys(request.response.source)
      //         : undefined,
      //       failedPaths: (err.details || []).map((d) =>
      //         Array.isArray(d.path) ? d.path.join('.') : d.path
      //       ),
      //     });
      //     throw err;
      //   },
      // },
    },
    load: {
      sampleInterval: 1000,
      maxEventLoopDelay: config.maxEventLoopDelay,
    },
  };

  if (config.useHttps) {
    serverOptions.tls = {
      key: fs.readFileSync(config.keyPath),
      cert: fs.readFileSync(config.certPath),
    };
  }

  const server = new Hapi.Server(serverOptions);
  const oauthRoutes = routes.oauthRoutes || [];
  server.validator(require('joi'));

  server.ext('onRequest', (request, h) => {
    log.begin('server.onRequest', request);
    return h.continue;
  });

  server.ext('onPreAuth', (request, h) => {
    defineLazyGetter(request.app, 'remoteAddressChain', () => {
      return getRemoteAddressChain(request, config.remoteAddressChainOverride);
    });

    defineLazyGetter(request.app, 'clientAddress', () => {
      const remoteAddressChain = request.app.remoteAddressChain;
      let clientAddressIndex =
        remoteAddressChain.length - (config.clientAddressDepth || 1);

      if (clientAddressIndex < 0) {
        clientAddressIndex = 0;
      }

      return remoteAddressChain[clientAddressIndex];
    });

    defineLazyGetter(request.app, 'acceptLanguage', () =>
      trimLocale(request.headers['accept-language'])
    );
    defineLazyGetter(request.app, 'locale', () =>
      determineLocale(request.app.acceptLanguage)
    );

    defineLazyGetter(request.app, 'ua', () =>
      userAgent(request.headers['user-agent'])
    );
    defineLazyGetter(request.app, 'geo', () =>
      getGeoData(request.app.clientAddress)
    );
    defineLazyGetter(request.app, 'metricsContext', () =>
      metricsContext.get(request)
    );

    defineLazyGetter(request.app, 'devices', () => {
      let uid;

      if (
        request.auth &&
        request.auth.credentials &&
        request.auth.credentials.uid
      ) {
        // sessionToken strategy comes with uid as uid
        uid = request.auth.credentials.uid;
      } else if (
        request.auth &&
        request.auth.credentials &&
        request.auth.credentials.user
      ) {
        // oauthToken strategy comes with uid as user
        uid = request.auth.credentials.user;
      } else if (request.payload && request.payload.uid) {
        uid = request.payload.uid;
      }

      return db.devices(uid);
    });

    defineLazyGetter(request.app, 'isMetricsEnabled', async () => {
      // This catches most but not all cases where the given uid
      // is opted out and saves us from making a db call further down.
      // Note that unverified accounts can not be opted out of metrics.

      let uid;
      if (
        request.auth &&
        request.auth.credentials &&
        request.auth.credentials.uid
      ) {
        // sessionToken strategy sets this property already
        return !request.auth.credentials.metricsOptOutAt;
      } else if (
        request.auth &&
        request.auth.credentials &&
        request.auth.credentials.user
      ) {
        // oauthToken strategy comes with uid as user
        uid = request.auth.credentials.user;
      } else if (request.payload && request.payload.uid) {
        // Some unauthenticated requests might set uid in payload, ex. `/account/status`
        uid = request.payload.uid;
      } else if (request.app.metricsEventUid) {
        // For access tokens, and webhooks, we stash the uid
        uid = request.app.metricsEventUid;
      } else if (request.payload && request.payload.email) {
        // last resort is to check if an email is in the payload
        try {
          const account = await Account.findByPrimaryEmail(
            request.payload.email
          );
          uid = account.uid;
        } catch (err) {
          // Unknown accounts will have the default experience
        }
      }

      if (!uid) {
        return true;
      }

      return Account.metricsEnabled(uid);
    });

    if (request.headers.authorization) {
      // Log some helpful details for debugging authentication problems.
      const authHeader = request.headers.authorization;
      const separatorIndex = authHeader.indexOf(' ');
      log.trace('server.onPreAuth', {
        rid: request.id,
        path: request.path,
        // Scheme only (e.g. "Hawk"/"Bearer"); a scheme-less header is redacted so
        // a bare token can't leak into logs.
        auth: separatorIndex > 0 ? authHeader.slice(0, separatorIndex) : '[redacted]',
        type: request.headers['content-type'] || '',
      });
    }

    return h.continue;
  });

  server.ext('onPreHandler', async (request, h) => {
    const features = request.payload && request.payload.features;
    request.app.features = new Set(Array.isArray(features) ? features : []);

    // Should fallback to the default rate-limit rule, or if no
    // default rule is configured, then no check is done.
    if (
      customs.v2Enabled() &&
      config.rateLimit.checkAllEndpoints &&
      !config.rateLimit.skipEndpoints.includes(request.route.path)
    ) {
      const action = `${request.method}_${request.route.path}`
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '_');

      await customs.checkIpOnly(request, action);
    }

    const tags = await resolveClientTags(
      request,
      await getRegisteredClientIds(oauthDb)
    );
    if (tags.clientId) {
      request.app.clientIdTag = tags.clientId;
      Sentry.setTag('clientId', tags.clientId);
    }
    if (tags.service) {
      request.app.serviceTag = tags.service;
      Sentry.setTag('service', tags.service);
    }

    return h.continue;
  });

  server.ext('onPreResponse', (request, h) => {
    let response = request.response;
    if (response.isBoom) {
      logEndpointErrors(response, log);
      logErrorWithGlean({ glean, request, error: response });

      // Do not log errors that either aren't a validation error or have a status code below 500
      // ValidationError that are 4xx status are request validation errors
      if (
        response?.__proto__.name === 'ValidationError' &&
        response.output &&
        response.output.statusCode >= 500
      ) {
        // TEMP (FXA-AUTH-2ST diag): grant_type is scrubbed in Sentry; capture it
        // here, plus whether this was request- or response-schema validation and
        // the failing Joi paths/types. NOTE: paths/types only — never
        // d.context.value, which may contain a token.
        log.error('oauth.token.validationError.debug', {
          path: request.route?.path,
          method: request.method,
          grantType: request.payload?.grant_type,
          side: request.app?.oauthTokenHandlerReached
            ? 'response-schema'
            : 'request-payload',
          rootType: response.details?.[0]?.type,
          failedPaths: (response.details || []).map((d) => ({
            path: Array.isArray(d.path) ? d.path.join('.') : d.path,
            type: d.type,
          })),
        });
        logValidationError(response, log);
      }

      if (config.env !== 'prod') {
        translateStripeErrors(response);
      }

      response = error.translate(request, response, oauthRoutes);
      if (config.env !== 'prod') {
        response.backtrace(request.app.traced);
      }

      // Clients need Retry-After to back off; payload is ms, header is seconds.
      if (
        response.output?.statusCode === 429 &&
        !response.output.headers?.['retry-after']
      ) {
        response.header(
          'retry-after',
          retryAfterHeaderValue(response.output.payload?.retryAfter)
        );
      }
    }
    response.header('Timestamp', `${Math.floor(Date.now() / 1000)}`);
    return response;
  });

  const metricReporter = metricFactory(statsd);
  server.events.on('response', (request) => {
    log.summary(request, request.response);
    metricReporter(request);
  });

  // Configure Sentry... Note, Sentry will already be initialized by this point,
  // but this will add a couple hooks into hapi request life cycle so that transactions
  // can be created.
  await configureSentry(server, config);

  server.decorate('request', 'stashMetricsContext', metricsContext.stash);
  server.decorate('request', 'gatherMetricsContext', metricsContext.gather);
  server.decorate(
    'request',
    'propagateMetricsContext',
    metricsContext.propagate
  );
  server.decorate('request', 'clearMetricsContext', metricsContext.clear);
  server.decorate('request', 'validateMetricsContext', metricsContext.validate);
  server.decorate(
    'request',
    'setMetricsFlowCompleteSignal',
    metricsContext.setFlowCompleteSignal
  );

  server.decorate('request', 'emitMetricsEvent', metricsEvents.emit);
  server.decorate(
    'request',
    'emitRouteFlowEvent',
    metricsEvents.emitRouteFlowEvent
  );

  server.stat = function () {
    return {
      stat: 'mem',
      rss: server.load.rss,
      heapUsed: server.load.heapUsed,
    };
  };

  await server.register(require('hapi-auth-jwt2'));

  const hawkFxAToken = require('./routes/auth-schemes/hawk-fxa-token');
  // Register auth strategies for all token types. These strategies support Hawk (without validation) and FxA token types.
  // `statsd`+`kind` drive the `auth.strategy.used{scheme,kind,path}` metric
  // that tracks Hawk vs Bearer traffic during the FXA-9392 migration.
  server.auth.scheme(
    'fxa-hawk-session-token',
    hawkFxAToken.strategy(makeCredentialFn(db.sessionToken.bind(db)), {
      throwOnFailure: true,
      statsd,
      kind: 'sessionToken',
    })
  );
  server.auth.scheme(
    'fxa-hawk-keyFetch-token',
    hawkFxAToken.strategy(makeCredentialFn(db.keyFetchToken.bind(db)), {
      throwOnFailure: true,
      statsd,
      kind: 'keyFetchToken',
    })
  );
  server.auth.scheme(
    'fxa-hawk-keyFetch-with-verification-token',
    hawkFxAToken.strategy(
      makeCredentialFn(db.keyFetchTokenWithVerificationStatus.bind(db)),
      {
        throwOnFailure: true,
        statsd,
        kind: 'keyFetchTokenWithVerificationStatus',
      }
    )
  );
  server.auth.scheme(
    'fxa-hawk-accountReset-token',
    hawkFxAToken.strategy(makeCredentialFn(db.accountResetToken.bind(db)), {
      throwOnFailure: true,
      statsd,
      kind: 'accountResetToken',
    })
  );
  server.auth.scheme(
    'fxa-hawk-passwordForgot-token',
    hawkFxAToken.strategy(makeCredentialFn(db.passwordForgotToken.bind(db)), {
      throwOnFailure: true,
      statsd,
      kind: 'passwordForgotToken',
    })
  );
  server.auth.scheme(
    'fxa-hawk-passwordChange-token',
    hawkFxAToken.strategy(makeCredentialFn(db.passwordChangeToken.bind(db)), {
      throwOnFailure: true,
      statsd,
      kind: 'passwordChangeToken',
    })
  );

  // the recoveryKey/exists route accepts a session token or a password-forgot
  // token.  in order for Hapi to try all the strategies (until auth succeeds),
  // the strategy's authenticate function _must not_ throw on failed
  // authentication. otherwise, Hapi will stop at the first strategy that
  // throws.
  server.auth.scheme(
    'multi-strategy-fxa-hawk-session-token',
    hawkFxAToken.strategy(makeCredentialFn(db.sessionToken.bind(db)), {
      throwOnFailure: false,
      statsd,
      kind: 'sessionToken',
    })
  );
  server.auth.scheme(
    'multi-strategy-fxa-hawk-passwordForgot-token',
    hawkFxAToken.strategy(makeCredentialFn(db.passwordForgotToken.bind(db)), {
      throwOnFailure: false,
      statsd,
      kind: 'passwordForgotToken',
    })
  );

  server.auth.strategy('sessionToken', 'fxa-hawk-session-token');
  server.auth.strategy('keyFetchToken', 'fxa-hawk-keyFetch-token');
  server.auth.strategy(
    // This strategy fetches the keyFetchToken with its
    // verification state. It doesn't check that state.
    'keyFetchTokenWithVerificationStatus',
    'fxa-hawk-keyFetch-with-verification-token'
  );
  server.auth.strategy('accountResetToken', 'fxa-hawk-accountReset-token');
  server.auth.strategy('passwordForgotToken', 'fxa-hawk-passwordForgot-token');
  server.auth.strategy('passwordChangeToken', 'fxa-hawk-passwordChange-token');

  server.auth.strategy(
    'multiStrategySessionToken',
    'multi-strategy-fxa-hawk-session-token'
  );
  server.auth.strategy(
    'multiStrategyPasswordForgotToken',
    'multi-strategy-fxa-hawk-passwordForgot-token'
  );

  // Additive Bearer-token strategies for the Hawk -> Bearer migration
  // (FXA-9392, ADR-0022). Wire format: `Authorization: Bearer <prefix>_<hex>`
  // where `<prefix>` disambiguates token kinds. Routes are not wired yet; M2
  // flips the client and the first route batch.
  const bearerFxaToken = require('./routes/auth-schemes/bearer-fxa-token');
  server.auth.scheme(
    'fxa-bearer-session-token',
    bearerFxaToken.strategy(
      'sessionToken',
      makeCredentialFn(db.sessionToken.bind(db)),
      { throwOnFailure: true, statsd }
    )
  );
  server.auth.scheme(
    'fxa-bearer-keyFetch-token',
    bearerFxaToken.strategy(
      'keyFetchToken',
      makeCredentialFn(db.keyFetchToken.bind(db)),
      { throwOnFailure: true, statsd }
    )
  );
  server.auth.scheme(
    'fxa-bearer-keyFetch-with-verification-token',
    bearerFxaToken.strategy(
      'keyFetchTokenWithVerificationStatus',
      makeCredentialFn(db.keyFetchTokenWithVerificationStatus.bind(db)),
      { throwOnFailure: true, statsd }
    )
  );
  server.auth.scheme(
    'fxa-bearer-accountReset-token',
    bearerFxaToken.strategy(
      'accountResetToken',
      makeCredentialFn(db.accountResetToken.bind(db)),
      { throwOnFailure: true, statsd }
    )
  );
  server.auth.scheme(
    'fxa-bearer-passwordForgot-token',
    bearerFxaToken.strategy(
      'passwordForgotToken',
      makeCredentialFn(db.passwordForgotToken.bind(db)),
      { throwOnFailure: true, statsd }
    )
  );
  server.auth.scheme(
    'fxa-bearer-passwordChange-token',
    bearerFxaToken.strategy(
      'passwordChangeToken',
      makeCredentialFn(db.passwordChangeToken.bind(db)),
      { throwOnFailure: true, statsd }
    )
  );

  // Non-throwing variants for routes that chain Bearer with another strategy.
  server.auth.scheme(
    'multi-strategy-fxa-bearer-session-token',
    bearerFxaToken.strategy(
      'sessionToken',
      makeCredentialFn(db.sessionToken.bind(db)),
      { throwOnFailure: false, statsd }
    )
  );
  server.auth.scheme(
    'multi-strategy-fxa-bearer-passwordForgot-token',
    bearerFxaToken.strategy(
      'passwordForgotToken',
      makeCredentialFn(db.passwordForgotToken.bind(db)),
      { throwOnFailure: false, statsd }
    )
  );

  server.auth.strategy('sessionTokenBearer', 'fxa-bearer-session-token');
  server.auth.strategy('keyFetchTokenBearer', 'fxa-bearer-keyFetch-token');
  server.auth.strategy(
    'keyFetchTokenWithVerificationStatusBearer',
    'fxa-bearer-keyFetch-with-verification-token'
  );
  server.auth.strategy(
    'accountResetTokenBearer',
    'fxa-bearer-accountReset-token'
  );
  server.auth.strategy(
    'passwordForgotTokenBearer',
    'fxa-bearer-passwordForgot-token'
  );
  server.auth.strategy(
    'passwordChangeTokenBearer',
    'fxa-bearer-passwordChange-token'
  );
  server.auth.strategy(
    'multiStrategySessionTokenBearer',
    'multi-strategy-fxa-bearer-session-token'
  );
  server.auth.strategy(
    'multiStrategyPasswordForgotTokenBearer',
    'multi-strategy-fxa-bearer-passwordForgot-token'
  );

  server.auth.scheme(authOauth.AUTH_SCHEME, authOauth.strategy);
  server.auth.strategy('oauthToken', authOauth.AUTH_SCHEME, config.oauth);

  server.auth.scheme('fxa-oauth-refreshToken', schemeRefreshToken(config, db));

  server.auth.strategy('refreshToken', 'fxa-oauth-refreshToken');

  server.auth.scheme(
    'subscriptionsSecret',
    sharedSecretAuth.strategy(SUBSCRIPTIONS_SECRET)
  );
  server.auth.strategy('subscriptionsSecret', 'subscriptionsSecret');

  server.auth.scheme(
    'supportSecret',
    sharedSecretAuth.strategy(`Bearer ${config.support.secretBearerToken}`, {
      throwOnFailure: false,
    })
  );
  server.auth.strategy('supportSecret', 'supportSecret');

  server.auth.strategy('pubsub', 'jwt', pubsubAuth.strategy(config));

  server.auth.scheme(
    'cloudTasksOIDC',
    googleOIDC.strategy(config.cloudTasks.oidc)
  );
  server.auth.strategy('cloudTasksOIDC', 'cloudTasksOIDC');

  server.auth.scheme(
    'cloudSchedulerOIDC',
    googleOIDC.strategy(config.cloudScheduler.oidc)
  );
  server.auth.strategy('cloudSchedulerOIDC', 'cloudSchedulerOIDC');

  server.auth.scheme(
    'mfa',
    mfa.strategy(config, makeCredentialFn(db.sessionToken.bind(db)), db, statsd)
  );
  server.auth.strategy('mfa', 'mfa');

  server.auth.scheme(
    'verified-session-token',
    verifiedSessionToken.strategy(
      makeCredentialFn(db.sessionToken.bind(db)),
      db,
      config,
      statsd
    )
  );
  server.auth.strategy('verifiedSessionToken', 'verified-session-token');

  // Bearer counterpart — same post-lookup guard (email verified, token
  // verified, AAL2) as the Hawk-backed strategy above.
  server.auth.scheme(
    'verified-session-token-bearer',
    bearerFxaToken.strategy(
      'sessionToken',
      makeCredentialFn(db.sessionToken.bind(db)),
      {
        throwOnFailure: true,
        statsd,
        postAuthenticate: verifiedSessionToken.makePostLookupGuard(
          db,
          config,
          statsd
        ),
      }
    )
  );
  server.auth.strategy(
    'verifiedSessionTokenBearer',
    'verified-session-token-bearer'
  );

  // register all plugins and Swagger configuration
  await server.register([
    {
      plugin: HapiSwagger,
      options: swaggerOptions,
    },
  ]);

  const openApi = buildOpenApi(routes);
  hideZodRoutesFromSwagger(routes);
  server.route({
    method: 'GET',
    path: '/openapi.json',
    options: { auth: false },
    handler: () => openApi,
  });

  // routes should be registered after all auth strategies have initialized:
  // ref: http://hapijs.com/tutorials/auth

  server.route(routes);
  return server;
}

function defineLazyGetter(object, key, getter) {
  let value;
  Object.defineProperty(object, key, {
    get() {
      if (!value) {
        value = getter();
      }

      return value;
    },
  });
}

/**
 * Extracted from hapi-statsd but modified to work with hotshots.
 * The following function contains MIT licensed code from:
 *    https://github.com/mac-/hapi-statsd/blob/master/lib/hapi-statsd.js
 */
function metricFactory(statsdClient) {
  const pathSeparator = '_';

  function normalizePath(path) {
    path = path.indexOf('/') === 0 ? path.substr(1) : path;
    return path.replace(/\//g, pathSeparator);
  }

  function reportMetrics(request) {
    const statusCode = request.response.isBoom
      ? request.response.output.statusCode
      : request.response.statusCode;

    const errno =
      request.response.errno ||
      (request.response.source && request.response.source.errno) ||
      0;

    let path = request._route.path;
    const specials = request._core.router.specials;

    if (request._route === specials.notFound.route) {
      path = '/{notFound*}';
    } else if (specials.options && request._route === specials.options.route) {
      path = '/{cors*}';
    } else if (
      request._route.path === '/' &&
      request._route.method === 'options'
    ) {
      path = '/{cors*}';
    }

    const tags = {
      path: normalizePath(path),
      method: request.method.toUpperCase(),
      statusCode,
      errno,
    };
    if (request.app.clientIdTag) {
      tags.clientId = request.app.clientIdTag;
    }
    if (request.app.serviceTag) {
      tags.service = request.app.serviceTag;
    }
    statsdClient.timing(
      'url_request',
      request.info.completed - request.info.received,
      1,
      tags
    );
  }
  return reportMetrics;
}

module.exports = {
  create: create,
  // Functions below exported for testing
  _configureSentry: configureSentry,
  _logEndpointErrors: logEndpointErrors,
  _logValidationError: logValidationError,
  _trimLocale: trimLocale,
};
