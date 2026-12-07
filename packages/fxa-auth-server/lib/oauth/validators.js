/* eslint-disable no-useless-escape */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

const Joi = require('joi');
const ScopeSet = require('@fxa/accounts/oauth').scopeSetHelpers;
const authServerValidators = require('../routes/validators');

const { config } = require('../../config');

exports.HEX_STRING = /^(?:[0-9a-f]{2})+$/;
exports.B64URL_STRING = /^[A-Za-z0-9-_]+$/;
exports.BASIC_AUTH_HEADER = /^Basic\s+([a-zA-Z0-9+=\/]+)$/i;

exports.clientId = Joi.string()
  .length(config.get('oauthServer.unique.id') * 2) // hex = bytes*2
  .regex(exports.HEX_STRING)
  .required();

exports.clientSecret = Joi.string()
  .length(config.get('oauthServer.unique.clientSecret') * 2) // hex = bytes*2
  .regex(exports.HEX_STRING)
  .required();

exports.codeVerifier = Joi.string()
  .min(43)
  .max(128)
  .regex(exports.B64URL_STRING); // https://tools.ietf.org/html/rfc7636#section-4.1

exports.token = Joi.string()
  .length(config.get('oauthServer.unique.token') * 2)
  .regex(exports.HEX_STRING);

exports.sessionTokenId = authServerValidators.sessionTokenId;
exports.sessionToken = authServerValidators.sessionToken;

// Matches the refreshTokens.scope and codes.scope columns. Requests and
// responses share it so clients can send back any scope we return. Raising
// it also grows JWT access tokens, so check the `jwt` bound below.
const MAX_SCOPE_LENGTH = 512;
exports.MAX_SCOPE_LENGTH = MAX_SCOPE_LENGTH;
const scopeString = Joi.string().max(MAX_SCOPE_LENGTH).allow('');
exports.scope = Joi.extend({
  type: 'scope',
  base: Joi.any(), // We're not returning a string, so don't base this on Joi.string().
  messages: {
    'scope.base': 'needs to be a valid scope string',
  },
  prepare(value, helpers) {
    // Enforce the length limit before parsing.
    const { error } = scopeString.validate(value);
    if (error) {
      return { errors: helpers.error('scope.base') };
    }
    try {
      return { value: ScopeSet.fromString(value || '') };
    } catch (err) {
      return { errors: helpers.error('scope.base') };
    }
  },
}).scope();

// For responses only: a plain string, since stored scopes were already parsed
// when loaded.
exports.responseScope = Joi.string().max(MAX_SCOPE_LENGTH).allow('');

exports.redirectUri = Joi.string()
  .max(256)
  .regex(/^[a-zA-Z0-9\-_\/.:?=&]+$/);

// taken from mozilla/persona/lib/validate.js
exports.assertion = Joi.string()
  .min(50)
  .max(10240)
  .regex(/^[a-zA-Z0-9_\-\.~=]+$/);

exports.jwe = Joi.string()
  .max(1024)
  // JWE token format: 'protectedheader.encryptedkey.iv.cyphertext.authenticationtag'
  .regex(
    /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/
  );

exports.jwt = Joi.string()
  .max(2048)
  // JWT format: 'header.payload.signature'
  .regex(/^([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)\.([a-zA-Z0-9\-_]+)$/);

exports.accessToken = Joi.alternatives().try(exports.token, exports.jwt);

exports.ppidSeed = authServerValidators.ppidSeed.default(0);

exports.resourceUrl = authServerValidators.resourceUrl;
exports.pkceCodeChallengeMethod = authServerValidators.pkceCodeChallengeMethod;
exports.pkceCodeChallenge = authServerValidators.pkceCodeChallenge;
exports.pkceCodeVerifier = authServerValidators.pkceCodeVerifier;
exports.refreshToken = authServerValidators.refreshToken;
exports.authorizationCode = authServerValidators.authorizationCode;
exports.url = authServerValidators.url;
exports.hexString = authServerValidators.hexString;
exports.service = authServerValidators.service;
