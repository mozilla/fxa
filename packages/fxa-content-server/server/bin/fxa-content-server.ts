#!/usr/bin/env node

/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { NextFunction, Request, Response } from 'express';

// Initializes sentry
import '../lib/sentry';
import Sentry = require('@sentry/node');

// setup version first for the rest of the modules
import loggerFactory = require('../lib/logging/log');
const logger = loggerFactory('server.main');
import version = require('../lib/version');

logger.info(`source set to: ${version.source}`);
logger.info(`version set to: ${version.version}`);
logger.info(`commit hash set to: ${version.commit}`);
logger.info(`fxa-content-server-l10n commit hash set to: ${version.l10n}`);
import config = require('../lib/configuration');
import { addReactRoutes } from '../lib/routes/react-app';

import bodyParser = require('body-parser');
import cookieParser = require('cookie-parser');
import express = require('express');
import fs = require('fs');
import helmet = require('helmet');
import https = require('https');
import path = require('path');
import serveStatic = require('serve-static');

import statsd = require('../lib/statsd');
import { express as fxaExpress } from '@fxa/shared/express';
const { cors, routing } = fxaExpress();
import {
  createSettingsProxy,
  modifySettingsStatic,
  serveSettingsPage,
  settingsBuildDirectory,
} from '../lib/settings';

import { userAgent } from '@fxa/shared/user-agent';
// @ts-expect-error the function falls back to its default parser without an argument
if (!userAgent.isToVersionStringSupported()) {
  // npm@3 installs the incorrect version of node-uap, one without `toVersionString`.
  // To ensure the correct version is installed, check toVersionString is available.
  logger.critical('dependency.version.error', {
    error: 'node-uap does not support toVersionString()',
  });
  process.exit(1);
}

const isMain = require.main === module;
if (isMain) {
  // ./server is our current working directory
  process.chdir(path.join(__dirname, '..', '..', 'server'));
}

// Side effect - Adds default_fxa and dev_fxa to express.logger formats
import routeLogging = require('../lib/logging/route_logging');

import noindex = require('../lib/noindex');
import fourOhFour = require('../lib/404');
import serverErrorHandler = require('../lib/500');
import csp = require('../lib/csp');
import blockingRules = require('../lib/csp/blocking');
import reportOnlyRules = require('../lib/csp/report-only');
const cspRulesBlocking = blockingRules(config);
const cspRulesReportOnly = reportOnlyRules(config);
import coop = require('../lib/coop');
import gleanFactory = require('../lib/glean');
const glean = gleanFactory(config.getProperties());

const STATIC_DIRECTORY = path.join(
  __dirname,
  '..',
  '..',
  config.get('static_directory')
);

function makeApp() {
  const app = express();
  const settingsPath = '/settings';

  app.use(
    helmet.frameguard({
      action: 'deny',
    })
  );

  app.use(
    helmet.referrerPolicy({
      policy: 'no-referrer',
    })
  );
  app.use(helmet.xssFilter());
  app.use(
    helmet.hsts({
      // @ts-expect-error helmet no longer has this option and ignores it
      force: true,
      includeSubDomains: true,
      maxAge: config.get('hsts_max_age'),
    })
  );
  app.use(helmet.noSniff());

  if (config.get('csp.enabled')) {
    app.use(csp({ rules: cspRulesBlocking }));
  }
  if (config.get('csp.reportOnlyEnabled')) {
    // There has to be more than a `reportUri`
    // to enable reportOnly CSP.
    if (Object.keys(cspRulesReportOnly.directives).length > 1) {
      app.use(csp({ rules: cspRulesReportOnly }));
    }
  }
  app.use(coop());

  app.disable('x-powered-by');

  app.use(routeLogging());
  app.use(cookieParser());
  app.use(
    bodyParser.text({
      type: 'text/plain',
    })
  );

  // chrome sends 'application/csp-report' and firefox < 48 sends
  // 'application/json'. 'application/csp-report' is correct:
  // https://w3c.github.io/webappsec/specs/content-security-policy/
  // https://bugzilla.mozilla.org/show_bug.cgi?id=1192840
  app.use(
    bodyParser.json({
      // the 3 entries:
      // json file types,
      // all json content-types
      // csp reports
      type: ['json', '*/json', 'application/csp-report'],
    })
  );
  app.use(
    bodyParser.urlencoded({
      extended: true,
    })
  );

  if (isCorsRequired()) {
    // JS, CSS and web font resources served from a CDN
    // will be ignored unless CORS headers are present.
    const corsOptions = {
      origin: config.get('public_url'),
    };

    app.route(/\.(js|css|woff|woff2|eot|ttf)$/).get(cors(corsOptions));
  }

  app.use(noindex);

  const routes = require('../lib/routes')(config, statsd, glean);
  const routeLogger = loggerFactory('server.routes');
  const routeHelpers = routing(app, routeLogger);

  function addNonSettingsRoutes(middleware) {
    routes.forEach(routeHelpers.addRoute);
    addReactRoutes(app, middleware, config);

    // must come after route handling but before wildcard routes
    app.use(
      serveStatic(STATIC_DIRECTORY, {
        maxAge: config.get('static_max_age'),
      })
    );
  }

  if (config.get('proxy_settings')) {
    app.use(settingsPath, createSettingsProxy);
    addNonSettingsRoutes(serveSettingsPage);
  } else {
    app.get(settingsPath, modifySettingsStatic);
    addNonSettingsRoutes(serveSettingsPage);
    app.use(
      settingsPath,
      serveStatic(settingsBuildDirectory, {
        maxAge: config.get('static_max_age'),
      })
    );
    app.get(settingsPath + '/*splat', modifySettingsStatic);
  }

  // it's a four-oh-four not found.
  app.use(fourOhFour);

  // Handler for CORS errors
  app.use((err, req: Request, res: Response, next: NextFunction) => {
    if (err.message === 'CORS Error') {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'CORS Error',
        statusCode: 401,
      });
    } else {
      next(err);
    }
  });

  // log and capture any errors
  app.use((err, req: Request, res: Response, next: NextFunction) => {
    // in order to track down the culprit of sentry issue, https://sentry.prod.mozaws.net/operations/fxa-content-server-prod/issues/6602579/events/latest/
    if (err.joi && err.joi.isJoi)
      console.error(
        'GLOBAL SENTRY JOI ERROR: ',
        req.path,
        req.query,
        req.originalUrl
      );
    routeHelpers.validationErrorHandler(err, req, res, next);
  });

  // server error!
  app.use(serverErrorHandler);

  return app;
}

let app;
let port;

function catchStartUpErrors(e) {
  if ('EACCES' === e.code) {
    logger.error('Permission Denied, maybe you should run this with sudo?');
  } else if ('EADDRINUSE' === e.code) {
    logger.error(
      'Unable to listen for connections, this service might already be running?'
    );
  }
  console.error(e);
  process.exit(1);
}

function listen(theApp) {
  app = theApp || app;
  if (config.get('use_https')) {
    // Development only... Ops runs this behind nginx
    port = config.get('port');
    const tlsoptions = {
      cert: fs.readFileSync(config.get('cert_path')),
      key: fs.readFileSync(config.get('key_path')),
    };

    https.createServer(tlsoptions, app).listen(port);
    app.on('error', catchStartUpErrors);
  } else {
    port = config.get('port');
    app.listen(port, '0.0.0.0').on('error', catchStartUpErrors);
  }
  if (isMain) {
    logger.info('Firefox Account Content server listening on port', port);
    logger.info(
      `Config scopedKeys.validation: ${JSON.stringify(
        config.get('scopedKeys.validation')
      )}`
    );
    Sentry.captureMessage('Content server started', {
      level: 'info',
      tags: {
        service: 'fxa-content-server',
        env: config.get('env'),
      },
    });
  }
  return true;
}

function makeHttpRedirectApp() {
  const redirectProtocol = config.get('use_https') ? 'https://' : 'http://';
  const redirectPort = port === 443 ? '' : ':' + port;

  const httpApp = express();
  httpApp.get('/{*splat}', function (req: Request, res: Response) {
    const redirectTo = redirectProtocol + req.hostname + redirectPort + req.url;

    res.redirect(301, redirectTo);
  });

  return httpApp;
}

function listenHttpRedirectApp(httpApp) {
  const httpPort = config.get('use_https')
    ? config.get('redirect_port')
    : config.get('http_port');

  httpApp.listen(httpPort, '0.0.0.0');
  if (isMain) {
    logger.info(
      'Firefox Account HTTP redirect server listening on port',
      httpPort
    );
  }
}

function isCorsRequired() {
  return config.get('static_resource_url') !== config.get('public_url');
}

if (isMain) {
  app = makeApp();
  listen(app);

  const httpApp = makeHttpRedirectApp();
  listenHttpRedirectApp(httpApp);
}

export { listen, listenHttpRedirectApp, makeApp, makeHttpRedirectApp };
