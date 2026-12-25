/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// This file was created by react-scripts' (create-react-app) eject script.

import fs from 'fs';
import evalSourceMapMiddleware from 'react-dev-utils/evalSourceMapMiddleware';
import noopServiceWorkerMiddleware from 'react-dev-utils/noopServiceWorkerMiddleware';
import ignoredFiles from 'react-dev-utils/ignoredFiles';
import redirectServedPath from 'react-dev-utils/redirectServedPathMiddleware';
import paths from './paths';
import getHttpsConfig from './getHttpsConfig';
import compression from 'compression';
import type { Request, Response } from 'express';
import type { Configuration } from 'webpack-dev-server';

const host = process.env.HOST || '0.0.0.0';
const sockHost = process.env.WDS_SOCKET_HOST;
const sockPath = process.env.WDS_SOCKET_PATH; // default: '/ws'
const sockPort = process.env.WDS_SOCKET_PORT;

export default function (
  proxy: Configuration['proxy'],
  allowedHost: string
): Configuration {
  const disableFirewall =
    !proxy || process.env.DANGEROUSLY_DISABLE_HOST_CHECK === 'true';
  const httpsConfig = getHttpsConfig();
  // webpack-dev-server v5 replaced the top-level `https` option with `server`.
  // getHttpsConfig() returns `false` (http), `true` (https with a generated
  // cert), or a `{ cert, key }` object (https with those files).
  let server: Configuration['server'] = 'http';
  if (httpsConfig === true) {
    server = 'https';
  } else if (typeof httpsConfig === 'object') {
    server = { type: 'https', options: httpsConfig };
  }
  return {
    // WebpackDevServer 2.4.3 introduced a security fix that prevents remote
    // websites from potentially accessing local content through DNS rebinding:
    // https://github.com/webpack/webpack-dev-server/issues/887
    // https://medium.com/webpack/webpack-dev-server-middleware-security-issues-1489d950874a
    // However, it made several existing use cases such as development in cloud
    // environment or subdomains in development significantly more complicated:
    // https://github.com/facebook/create-react-app/issues/2271
    // https://github.com/facebook/create-react-app/issues/2233
    // While we're investigating better solutions, for now we will take a
    // compromise. Since our WDS configuration only serves files in the `public`
    // folder we won't consider accessing them a vulnerability. However, if you
    // use the `proxy` feature, it gets more dangerous because it can expose
    // remote code execution vulnerabilities in backends like Django and Rails.
    // So we will disable the host check normally, but enable it if you have
    // specified the `proxy` setting. Finally, we let you override it if you
    // really know what you're doing with a special environment variable.
    // Note: ["localhost", ".localhost"] will support subdomains - but we might
    // want to allow setting the allowedHosts manually for more complex setups
    allowedHosts: disableFirewall ? 'all' : [allowedHost],
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*',
    },
    // This is the default webpack gzip compression option for generated files
    // but we need to use the compression middleware directly to avoid a content-
    // encoding problems when modifying the public HTML file. See #19012 / #19127
    compress: false,
    static: {
      // By default WebpackDevServer serves physical files from current directory
      // in addition to all the virtual build products that it serves from memory.
      // This is confusing because those files won’t automatically be available in
      // production build folder unless we copy them. However, copying the whole
      // project directory is dangerous because we may expose sensitive files.
      // Instead, we establish a convention that only files in `public` directory
      // get served. Our build script will copy `public` into the `build` folder.
      // In `index.html`, you can get URL of `public` folder with %PUBLIC_URL%:
      // <link rel="icon" href="%PUBLIC_URL%/favicon.ico">
      // In JavaScript code, you can access it with `process.env.PUBLIC_URL`.
      // Note that we only recommend to use `public` folder as an escape hatch
      // for files like `favicon.ico`, `manifest.json`, and libraries that are
      // for some reason broken when imported through webpack. If you just want to
      // use an image, put it in `src` and `import` it from JavaScript instead.
      directory: paths.appPublic,
      publicPath: [paths.publicUrlOrPath],
      // By default files from `contentBase` will not trigger a page reload.
      watch: {
        // Reportedly, this avoids CPU overload on some systems.
        // https://github.com/facebook/create-react-app/issues/293
        // src/node_modules is not ignored to support absolute imports
        // https://github.com/facebook/create-react-app/issues/1065
        ignored: ignoredFiles(paths.appSrc),
      },
    },
    client: {
      webSocketURL: {
        // Enable custom sockjs pathname for websocket connection to hot reloading server.
        // Enable custom sockjs hostname, pathname and port for websocket connection
        // to hot reloading server.
        hostname: sockHost,
        pathname: sockPath,
        port: sockPort,
      },
      overlay: {
        errors: true,
        warnings: false,
        runtimeErrors: false,
      },
    },
    devMiddleware: {
      // It is important to tell WebpackDevServer to use the same "publicPath" path as
      // we specified in the webpack config. When homepage is '.', default to serving
      // from the root.
      // remove last slash so user can land on `/test` instead of `/test/`
      publicPath: paths.publicUrlOrPath.slice(0, -1),
    },

    server,
    host,
    historyApiFallback: {
      // Paths with dots should still use the history fallback.
      // See https://github.com/facebook/create-react-app/issues/387.
      disableDotRule: true,
      index: paths.publicUrlOrPath,
    },
    proxy,
    // v5 removed onBeforeSetupMiddleware/onAfterSetupMiddleware; register the
    // same middlewares via setupMiddlewares (unshift = before, push = after).
    setupMiddlewares: (middlewares, devServer) => {
      // Fetch source contents from webpack for the error overlay, and register
      // any user-provided proxy middleware, before the internal middlewares.
      // evalSourceMapMiddleware must stay ahead of redirectServedPath below.
      middlewares.unshift(evalSourceMapMiddleware(devServer));
      if (fs.existsSync(paths.proxySetup)) {
        require(paths.proxySetup)(devServer.app);
      }

      // gzip compression of generated files with our own middleware, kept at the
      // front to avoid content-encoding issues (see #19012 / #19127). The HTML
      // is exempt because fxa-content-server proxies it and rewrites the body as
      // text, which a compressed response does not survive.
      function compressAsset(req: Request, res: Response) {
        const type = String(res.getHeader('Content-Type') || '');
        return !type.includes('text/html') && compression.filter(req, res);
      }
      middlewares.unshift(
        compression({ threshold: '4kb', filter: compressAsset })
      );

      // After the internal middlewares: redirect to `PUBLIC_URL`, and reset any
      // service worker previously registered for this host:port.
      middlewares.push(
        redirectServedPath(paths.publicUrlOrPath),
        noopServiceWorkerMiddleware(paths.publicUrlOrPath)
      );

      return middlewares;
    },
  };
}
