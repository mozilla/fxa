/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*  Base class for handling various types of token.
 *
 *  This module provides the basic functionality for handling authentication
 *  tokens.  There are different types of token for use in different contexts
 *  but they all operate in essentially the same way:
 *
 *    - Each token is created from an initial data seed of 32 random bytes.
 *
 *    - From the seed data we HKDF-derive three 32-byte values: an id,
 *      an authKey and a bundleKey.
 *
 *    - The id/authKey pair can be used as part of a request-signing
 *      authentication scheme.
 *
 *    - The bundleKey can be used to encrypt data as part of the request.
 *
 *    - The token may have additional metadata details such as uid or email,
 *      which are specific to the type of token.
 *
 */

import Bundle = require('./bundle');
import hkdf = require('../crypto/hkdf');
import random = require('../crypto/random');

const KEYS = ['data', 'id', 'authKey', 'bundleKey'];

export = (log, config) => {
  // Token constructor.
  //
  // This directly populates the token from its keys and metadata details.
  // You probably want to call a helper rather than use this directly.
  //
  function Token(this: any, keys, details) {
    KEYS.forEach((name) => {
      this[name] = keys[name] && keys[name].toString('hex');
    });
    this.uid = details.uid || null;
    this.lifetime = details.lifetime || Infinity;
    this.createdAt = details.createdAt || 0;
  }

  // Create a new token of the given type.
  // This uses randomly-generated seed data to derive the keys.
  //
  Token.createNewToken = async function (TokenType, details) {
    // Avoid modifying the argument.
    details = Object.assign({}, details);
    details.createdAt = Date.now();
    const bytes = await random(32);
    const keys = await Token.deriveTokenKeys(TokenType, bytes);
    return new TokenType(keys, details);
  };

  // Re-create an existing token of the given type.
  // This uses known seed data to derive the keys.
  //
  Token.createTokenFromHexData = async function (TokenType, hexData, details) {
    const data = Buffer.from(hexData, 'hex');
    const keys = await Token.deriveTokenKeys(TokenType, data);
    return new TokenType(keys, details || {});
  };

  // Derive id, authKey and bundleKey from token seed data.
  //
  Token.deriveTokenKeys = async function (TokenType, data) {
    const keyMaterial = await hkdf(data, TokenType.tokenTypeID, null, 3 * 32);
    return {
      data: data,
      id: keyMaterial.slice(0, 32),
      authKey: keyMaterial.slice(32, 64),
      bundleKey: keyMaterial.slice(64, 96),
    };
  };

  // Convenience method to bundle a payload using token bundleKey.
  //
  Token.prototype.bundle = function (this: any, keyInfo, payload) {
    log.trace('Token.bundle');
    return Bundle.bundle(this.bundleKey, keyInfo, payload);
  };

  // Convenience method to unbundle a payload using token bundleKey.
  //
  Token.prototype.unbundle = function (this: any, keyInfo, payload) {
    log.trace('Token.unbundle');
    return Bundle.unbundle(this.bundleKey, keyInfo, payload);
  };

  Token.prototype.ttl = function (this: any, asOf) {
    asOf = asOf || Date.now();
    const ttl = (this.lifetime - (asOf - this.createdAt)) / 1000;
    return Math.max(Math.ceil(ttl), 0);
  };

  Token.prototype.expired = function (this: any, asOf) {
    return this.ttl(asOf) === 0;
  };

  // Properties defined for HAWK
  Object.defineProperties(Token.prototype, {
    key: {
      get: function (this: any) {
        return Buffer.from(this.authKey, 'hex');
      },
    },
    algorithm: {
      get: function (this: any) {
        return 'sha256';
      },
    },
  });

  return Token;
};
