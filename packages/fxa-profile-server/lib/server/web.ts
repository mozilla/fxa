/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import configuration = require('../config');
import loggerFactory = require('../logging');

import Hapi = require('@hapi/hapi');
import Sentry = require('@sentry/node');
import { scopeSetHelpers as ScopeSet } from '@fxa/accounts/oauth';

import AppError = require('../error');
import summary = require('../logging/summary');

const logger = loggerFactory('server.web');
const config = configuration.getProperties();

type RouteDefinition = { config: Record<string, any> };

function trimLocale(header?: string) {
  if (!header) {
    return header;
  }
  if (header.length < 256) {
    return header.trim();
  }
  var parts = header.split(',');
  var str = parts[0];
  if (str.length >= 255) {
    return null;
  }
  for (var i = 1; i < parts.length && str.length + parts[i].length < 255; i++) {
    str += ',' + parts[i];
  }
  return str.trim();
}

// This is the webserver. It's what the outside always talks to. It
// handles the whole Profile API.
export const create = async function createServer() {
  var useRedis = config.serverCache.useRedis;
  var cacheProvider: { constructor: any; options: Record<string, any> } = {
    constructor: useRedis
      ? require('@hapi/catbox-redis')
      : require('@hapi/catbox-memory'),
    options: {},
  };
  if (useRedis) {
    cacheProvider.options.host = config.serverCache.redis.host;
    cacheProvider.options.port = config.serverCache.redis.port;
    cacheProvider.options.partition = config.serverCache.redis.keyPrefix;
    cacheProvider.options.password = config.serverCache.redis.password;
  }
  var isProd = config.env === 'production';
  var server = new Hapi.Server({
    cache: {
      provider: cacheProvider,
    },
    debug: false,
    host: config.server.host,
    port: config.server.port,
    routes: {
      cors: {
        additionalExposedHeaders: ['Timestamp', 'Accept-Language'],
        additionalHeaders: ['sentry-trace', 'baggage', 'fxa-ci'],
        // If we're accepting CORS from any origin then use Hapi's "ignore" mode,
        // which is more forgiving of missing Origin header.
        origin: ['*'],
      },
      // Byte-range slicing is meaningless for a JSON API and triggers Hapi's
      // 206 partial-content path on otherwise-fine responses (FXA-13625).
      // Static image serving lives on a separate server (server/_static.ts).
      response: {
        ranges: false,
      },
      security: {
        hsts: {
          maxAge: 31536000,
          // @ts-expect-error Hapi accepts this spelling too, but its types do not list it
          includeSubdomains: true,
        },
        xframe: true,
        xss: 'enabled',
        noOpen: false,
        noSniff: true,
      },
      // This is a bearer-token API and reads no cookies, but browsers still
      // attach any `.firefox.com`-scoped cookie to same-site requests such as
      // the monogram avatar `<img>`. Hapi parses cookies in `onPreAuth` and
      // rejects RFC 6265 violations with a 400 before routing, so a single
      // third-party cookie holding unencoded JSON takes down every route.
      state: {
        parse: false,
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
    },
  });
  server.validator(require('joi'));

  function reportSentryError(err: any, request: Hapi.Request) {
    if (!config.sentry || !config.sentry.dsn) {
      return;
    }

    const statusCode = err?.output?.statusCode || err?.statusCode || 500;
    if (statusCode < 500) {
      return;
    }

    let exception = '';
    if (err && err.stack) {
      try {
        exception = err.stack.split('\n')[0];
      } catch (e) {
        // ignore bad stack frames
      }
    }

    Sentry.withScope((scope) => {
      if (request && request.sentryScope) {
        scope.addEventProcessor((sentryEvent) => {
          // As of sentry v9, this should automatically happen by adding, Sentry.requestDataIntegration()
          // Leaving note here for historical context.
          // sentryEvent.request = Sentry.extractRequestData(request.raw.req);
          sentryEvent.level = 'error';
          return sentryEvent;
        });
      }
      scope.setExtra('exception', exception);
      scope.setExtra('statusCode', statusCode);
      Sentry.captureException(err);
    });
  }

  // configure Sentry
  if (config.sentry && config.sentry.dsn) {
    // Attach a new Sentry scope to the request for breadcrumbs/tags/extras
    server.ext({
      type: 'onRequest',
      method(request, h) {
        request.sentryScope = new Sentry.Scope();

        // Make a transaction per request so we can get performance monitoring. There are
        // some limitations to this approach, and distributed tracing will be off due to
        // hapi's architecture.
        //
        // See https://github.com/getsentry/sentry-javascript/issues/2172 for more into. It
        // looks like there might be some other solutions that are more complex, but would work
        // with hapi and distributed tracing.
        //
        const transaction = Sentry.startInactiveSpan({
          op: 'profile-server',
          name: `${request.method.toUpperCase()} ${request.path}`,
          forceTransaction: true,
          // As of sentry v9, this should automatically happen by adding, Sentry.requestDataIntegration()
          // Leaving note here for historical context.
          // request: Sentry.extractRequestData(request.raw.req),
        });

        request.app.sentry = {
          transaction,
        };

        return h.continue;
      },
    });
  }

  server.auth.scheme('oauth', function () {
    return {
      authenticate: async function (req, h) {
        var auth = req.headers.authorization;
        var url = config.oauth.url + '/verify';
        logger.debug('auth', auth);
        if (!auth || auth.indexOf('Bearer') !== 0) {
          throw AppError.unauthorized('Bearer token not provided');
        }
        var token = auth.split(' ')[1];

        async function makeReq() {
          let resp;
          try {
            resp = await fetch(url, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ token: token }),
            });
          } catch (err) {
            logger.error('oauth.error', err);
            throw AppError.oauthError(err);
          }

          if (resp.status >= 500) {
            const err = resp.statusText || 'unknown';
            logger.error('oauth.error', err);
            throw AppError.oauthError(err);
          }

          // Only an object can carry credentials, so anything else — a parse
          // failure or a bare JSON primitive — is treated as absent.
          let body: Record<string, any> | null = null;
          try {
            const parsed = JSON.parse(await resp.text());
            if (
              parsed &&
              typeof parsed === 'object' &&
              !Array.isArray(parsed)
            ) {
              body = parsed;
            }
          } catch (e) {
            body = null;
          }

          if (body == null) {
            logger.error('oauth.error', 'no response body');
            throw AppError.oauthError('no response body');
          }
          if (body.code >= 400) {
            logger.debug('unauthorized', body);
            throw AppError.unauthorized(body.message);
          }
          logger.debug('auth.valid', body);
          body.token = token;
          return body;
        }

        return h.authenticated({
          credentials: await makeReq(),
        });
      },
    };
  });

  server.auth.strategy('oauth', 'oauth');

  server.auth.scheme('secretBearerToken', function () {
    return {
      authenticate: async function (req, h) {
        // HACK: get fresh copy of secretBearerToken from config because tests change it.
        var expectedToken = require('../config').get('secretBearerToken');
        var auth = req.headers.authorization;
        logger.debug('auth', auth);
        if (!auth || auth.indexOf('Bearer') !== 0) {
          throw AppError.unauthorized('Bearer token not provided');
        }
        var token = auth.split(' ')[1];
        if (token === expectedToken) {
          return h.authenticated({ credentials: token });
        } else {
          throw AppError.unauthorized();
        }
      },
    };
  });

  server.auth.strategy('secretBearerToken', 'secretBearerToken');

  // server method for caching profile
  await server.register({
    plugin: {
      name: 'profileCache',
      version: '1.0.0',
      register: require('../profileCache'),
    },
    options: config.serverCache,
  });

  var routes = require('../routing');
  if (isProd) {
    logger.info('production', 'Disabling response schema validation');
    routes.forEach(function (route: RouteDefinition) {
      delete route.config.response;
    });
  }

  // Expand the scope list on each route to include all super-scopes,
  // so that Hapi can easily check them via simple string comparison.
  routes = routes
    .map(function (routeDefinition: RouteDefinition) {
      // create a copy of the route definition to avoid cross-unit test
      // contamination since we make local changes to the definition object.
      // Only route.config.auth.scope is mutated, so shallow-spread those
      // three levels rather than deep-cloning the whole object (which would
      // fail on handler functions).
      const auth = routeDefinition.config.auth;
      const route = {
        ...routeDefinition,
        config: {
          ...routeDefinition.config,
          auth: auth ? { ...auth } : auth,
        },
      };
      var scope = route.config.auth && route.config.auth.scope;
      if (scope) {
        route.config.auth.scope =
          ScopeSet.fromArray(scope).getImplicantValues();
      }
      return route;
    })
    .map(function (route: RouteDefinition) {
      if (route.config.cache === undefined) {
        route.config.cache = {
          otherwise: 'private, no-cache, no-store, must-revalidate',
        };
      }
      return route;
    });

  await server.route(routes);

  server.ext('onPreAuth', function (request, h) {
    // Construct source-ip-address chain for logging.
    var xff = (request.headers['x-forwarded-for'] || '').split(/\s*,\s*/);
    xff.push(request.info.remoteAddress);
    // Remove empty items from the list, in case of badly-formed header.
    xff = xff.filter(function (x: string) {
      return x;
    });
    // Skip over entries for our own infra, loadbalancers, etc.
    var clientAddressIndex = xff.length - (config.clientAddressDepth || 1);
    if (clientAddressIndex < 0) {
      clientAddressIndex = 0;
    }
    request.app.remoteAddressChain = xff;
    request.app.clientAddress = xff[clientAddressIndex];

    request.app.acceptLanguage = trimLocale(request.headers['accept-language']);

    if (request.headers.authorization) {
      // Log some helpful details for debugging authentication problems.
      logger.debug('server.onPreAuth');
      // @ts-expect-error Hapi keeps the id at request.info.id, so this logs undefined
      logger.debug('rid', request.id);
      logger.debug('path', request.path);
      logger.debug('auth', request.headers.authorization);
      logger.debug('type', request.headers['content-type'] || '');
    }
    return h.continue;
  });

  server.ext('onPreResponse', (request) => {
    var response: any = request.response;
    if (response.isBoom) {
      reportSentryError(response, request);

      response = AppError.translate(response);
    }
    summary(request, response);

    return response;
  });

  if (config.sentry && config.sentry.dsn) {
    server.events.on('start', () => {
      Sentry.captureMessage('Profile server started', {
        level: 'info',
        tags: {
          service: 'fxa-profile-server',
          environment: config.env,
        },
        extra: {
          host: config.server.host,
          port: config.server.port,
        },
      });
    });
  }

  return server;
};
