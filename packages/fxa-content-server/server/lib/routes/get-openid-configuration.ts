/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Request, Response } from 'express';
import config = require('../configuration');

const authorizationEndpoint = config.get('public_url') + '/authorization';
const introspectionEndpoint = config.get('oauth_url') + '/v1/introspect';
const issuer = config.get('public_url');
const jwksEndpoint = config.get('oauth_url') + '/v1/jwks';
const revocationEndpoint = config.get('oauth_url') + '/v1/destroy';
const tokenEndpoint = config.get('oauth_url') + '/v1/token';
const userInfoEndpoint = config.get('profile_url') + '/v1/profile';
const verifyEndpoint = config.get('oauth_url') + '/v1/verify';

const openidConfig = {
  /*eslint-disable camelcase */
  authorization_endpoint: authorizationEndpoint,
  introspection_endpoint: introspectionEndpoint,
  issuer: issuer,
  jwks_uri: jwksEndpoint,
  revocation_endpoint: revocationEndpoint,
  token_endpoint: tokenEndpoint,
  userinfo_endpoint: userInfoEndpoint,
  verify_endpoint: verifyEndpoint,
};

const c = config.get('openid_configuration');
// eslint-disable-next-line no-unused-vars
for (const key in c) {
  openidConfig[key] = c[key];
}

export = function (config) {
  return {
    cors: {
      methods: 'GET',
      origin: '*',
      preflightContinue: false,
    },
    method: 'get',
    path: '/.well-known/openid-configuration',
    process: function (req: Request, res: Response) {
      // taken from https://accounts.google.com/.well-known/openid-configuration
      res.header('Cache-Control', 'public, max-age=3600');

      // charset must be set on json responses.
      res.charset = 'utf-8';

      res.json(openidConfig);
    },
  };
};
