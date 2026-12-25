/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import hkdf = require('./hkdf');
import butil = require('./butil');

export = function (log, config) {
  const scrypt = require('./scrypt')(log, config);

  const hashVersions = {
    0: function (authPW, authSalt) {
      return Promise.resolve(butil.xorBuffers(authPW, authSalt));
    },
    1: function (authPW, authSalt) {
      return scrypt.hash(authPW, authSalt, 65536, 8, 1, 32);
    },
  };

  function Password(this: any, authPW, authSalt, version?, clientVersion?) {
    version = typeof version === 'number' ? version : 1;
    this.authPW = Buffer.from(authPW, 'hex');
    this.authSalt = Buffer.from(authSalt, 'hex');
    this.version = version;
    // In many cases, we don't know the version the client used until it has been checked
    // against the database. See signin utils and checkPassword for implementation details.
    this.clientVersion = clientVersion || 1;
    this.stretchPromise = hashVersions[version](this.authPW, this.authSalt);
    this.verifyHashPromise = this.stretchPromise.then(hkdfVerify);
  }

  Password.prototype.stretchedPassword = function (this: any) {
    return this.stretchPromise;
  };

  Password.prototype.verifyHash = function (this: any) {
    return this.verifyHashPromise;
  };

  Password.prototype.matches = async function (this: any, verifyHash) {
    const hash = await this.verifyHash();
    return butil.buffersAreEqual(hash, verifyHash);
  };

  Password.prototype.unwrap = async function (this: any, wrapped, context) {
    context = context || 'wrapwrapKey';
    const stretched = await this.stretchedPassword();
    const wrapper = await hkdf(stretched, context, null, 32);
    return butil.xorBuffers(wrapper, wrapped).toString('hex');
  };
  Password.prototype.wrap = Password.prototype.unwrap;

  async function hkdfVerify(stretched) {
    const buf = await hkdf(stretched, 'verifyHash', null, 32);
    return buf.toString('hex');
  }

  Password.stat = function () {
    // Reset the high-water-mark whenever it is read.
    const numPendingHWM = scrypt.numPendingHWM;
    scrypt.numPendingHWM = scrypt.numPending;
    return {
      stat: 'scrypt',
      maxPending: scrypt.maxPending,
      numPending: scrypt.numPending,
      numPendingHWM: numPendingHWM,
    };
  };

  return Password;
};
