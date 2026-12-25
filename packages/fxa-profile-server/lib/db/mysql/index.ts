/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import mysql = require('mysql2');
import { promisify } from 'util';
type Id = Buffer | string;
const buf = (v: Id): Buffer => (Buffer.isBuffer(v) ? v : Buffer.from(v, 'hex'));

import AppError = require('../../error');
import config = require('../../config');
import loggerFactory = require('../../logging');

const logger = loggerFactory('db.mysql');

const REQUIRED_SQL_MODES = ['STRICT_ALL_TABLES', 'NO_ENGINE_SUBSTITUTION'];
const REQUIRED_CHARSET = 'UTF8MB4_BIN';

function MysqlStore(this: any, options: Record<string, any>) {
  if (options.charset && options.charset !== REQUIRED_CHARSET) {
    logger.error('createDatabase.invalidCharset', { charset: options.charset });
    throw new Error('You cannot use any charset besides ' + REQUIRED_CHARSET);
  } else {
    options.charset = REQUIRED_CHARSET;
  }
  options.typeCast = function (field: any, next: () => unknown) {
    if (field.type === 'TINY' && field.length === 1) {
      return field.string() === '1';
    }
    return next();
  };
  // mysql2 logs an error for each unknown pool option.
  delete options.createSchema;
  this._pool = mysql.createPool(options);
}

type MysqlStoreClass = typeof MysqlStore &
  (new (options: Record<string, any>) => any);

MysqlStore.connect = function mysqlConnect(options: Record<string, any>) {
  return Promise.resolve(new (MysqlStore as MysqlStoreClass)(options));
};

const Q_AVATAR_INSERT =
  'INSERT INTO avatars (id, url, userId, providerId) ' + 'VALUES (?, ?, ?, ?)';
const Q_AVATAR_UPDATE =
  'INSERT INTO avatar_selected (userId, avatarId) ' +
  'VALUES (?, ?) ON DUPLICATE KEY UPDATE avatarId = VALUES(avatarId)';
const Q_AVATAR_GET = 'SELECT * FROM avatars WHERE id=?';
const Q_SELECTED_AVATAR =
  'SELECT avatars.* FROM avatars LEFT JOIN ' +
  'avatar_selected ON (avatars.id = avatar_selected.avatarId) WHERE ' +
  'avatars.userId=? AND avatar_selected.avatarId IS NOT NULL';
const Q_AVATAR_DELETE = 'DELETE FROM avatars WHERE id=?';
const Q_USER_AVATARS_DELETE = 'DELETE FROM avatars where userId=?';

const Q_PROVIDER_INSERT = 'INSERT INTO avatar_providers (name) VALUES (?)';
const Q_PROVIDER_GET_BY_NAME = 'SELECT * FROM avatar_providers WHERE name=?';
const Q_PROVIDER_GET_BY_ID = 'SELECT * FROM avatar_providers WHERE id=?';

const Q_PROFILE_DISPLAY_NAME_UPDATE =
  'INSERT INTO profile ' +
  '(userId, displayName) VALUES (?, ?) ON DUPLICATE KEY UPDATE ' +
  'displayName = VALUES(displayName)';
const Q_PROFILE_DISPLAY_NAME_GET =
  'SELECT displayName FROM profile ' + 'WHERE userId=?';
const Q_PROFILE_DELETE = 'DELETE FROM profile WHERE userId=?';

function firstRow(rows: any[]) {
  return rows[0];
}

MysqlStore.prototype = {
  ping: function ping() {
    logger.debug('ping');
    return this._withConnection(function (conn: any) {
      return new Promise<void>(function (resolve, reject) {
        conn.ping(function (err: Error | null) {
          if (err) {
            logger.error('ping', err);
            reject(err);
          } else {
            resolve();
          }
        });
      });
    });
  },

  addAvatar: function addAvatar(
    id: Id,
    uid: Id,
    url: string,
    provider: string
  ) {
    id = buf(id);
    uid = buf(uid);
    var store = this;
    return this.getProviderByName(provider).then(function (prov: any) {
      if (!prov) {
        throw AppError.unsupportedProvider(url);
      }

      return store
        ._write(Q_AVATAR_INSERT, [id, url, uid, prov.id])
        .then(function () {
          // always select the newly uploaded avatar
          return store._write(Q_AVATAR_UPDATE, [uid, id]);
        });
    });
  },

  getAvatar: function getAvatar(id: Id) {
    return this._readOne(Q_AVATAR_GET, [buf(id)]);
  },

  getSelectedAvatar: function getSelectedAvatar(uid: Id) {
    return this._readOne(Q_SELECTED_AVATAR, [buf(uid)]);
  },

  deleteAvatar: function deleteAvatar(id: Id) {
    return this._write(Q_AVATAR_DELETE, [buf(id)]);
  },

  deleteUserAvatars: function deleteUserAvatars(uid: Id) {
    return this._write(Q_USER_AVATARS_DELETE, [buf(uid)]);
  },

  addProvider: function addProvider(name: string) {
    return this._write(Q_PROVIDER_INSERT, [name]);
  },

  getProviderByName: function getProviderByName(name: string) {
    return this._readOne(Q_PROVIDER_GET_BY_NAME, [name]);
  },

  getProviderById: function getProviderById(id: number) {
    return this._readOne(Q_PROVIDER_GET_BY_ID, [id]);
  },

  setDisplayName: function setDisplayName(uid: Id, displayName: string) {
    return this._write(Q_PROFILE_DISPLAY_NAME_UPDATE, [buf(uid), displayName]);
  },

  getDisplayName: function getDisplayName(uid: Id) {
    return this._readOne(Q_PROFILE_DISPLAY_NAME_GET, [buf(uid)]);
  },

  removeProfile: function removeProfile(uid: Id) {
    return this._write(Q_PROFILE_DELETE, [buf(uid)]);
  },

  _write: function _write(sql: string, params?: unknown[]) {
    return this._query(sql, params);
  },

  _read: function _read(sql: string, params?: unknown[]) {
    return this._query(sql, params);
  },

  _readOne: function _readOne(sql: string, params?: unknown[]) {
    return this._read(sql, params).then(firstRow);
  },

  _getConnection: async function _getConnection() {
    const pool = this._pool;
    const conn = await promisify(pool.getConnection.bind(pool))();
    if (conn._fxa_initialized) {
      return conn;
    }
    try {
      // Enforce sane defaults on every new connection.
      // These *should* be set by the database by default, but it's nice
      // to have an additional layer of protection here.
      const query = promisify(conn.query.bind(conn));
      // Always communicate timestamps in UTC.
      await query("SET time_zone = '+00:00'");
      // Always use full 4-byte UTF-8 for communicating unicode.
      await query('SET NAMES utf8mb4 COLLATE utf8mb4_bin;');
      // Always have certain modes active. The complexity here is to
      // preserve any extra modes active by default on the server.
      // We also try to preserve the order of the existing mode flags,
      // just in case the order has some obscure effect we don't know about.
      const rows = await query('SELECT @@sql_mode AS mode');
      const modes = rows[0]['mode'].split(',');
      let needToSetMode = false;
      for (const requiredMode of REQUIRED_SQL_MODES) {
        if (modes.indexOf(requiredMode) === -1) {
          modes.push(requiredMode);
          needToSetMode = true;
        }
      }
      if (needToSetMode) {
        const mode = modes.join(',');
        await query("SET SESSION sql_mode = '" + mode + "'");
      }
    } catch (err) {
      // The caller never sees this connection, so it cannot release it.
      conn.release();
      throw err;
    }
    // Avoid repeating all that work for existing connections.
    conn._fxa_initialized = true;
    return conn;
  },

  // Release the connection once `fn` settles, whatever the outcome.
  _withConnection: async function _withConnection(
    fn: (conn: any) => Promise<unknown>
  ) {
    const conn = await this._getConnection();
    try {
      return await fn(conn);
    } finally {
      conn.release();
    }
  },

  _query: function _query(sql: string, params?: unknown[]) {
    return this._withConnection(function (conn: any) {
      return new Promise(function (resolve, reject) {
        conn.query(
          sql,
          params || [],
          function (err: Error | null, results: unknown) {
            if (err) {
              reject(err);
            } else {
              resolve(results);
            }
          }
        );
      });
    });
  },

  disconnect: function disconnect() {
    return new Promise<void>((resolve, reject) => {
      this._pool.end((err: Error | null) => {
        if (err) {
          return reject(err);
        }
        return resolve();
      });
    });
  },
};

if (config.get('env') === 'test') {
  MysqlStore.prototype._clear = function clear() {
    var store = this;
    return this._write('DELETE FROM avatar_selected;')
      .then(function () {
        return store._write('DELETE FROM avatars;');
      })
      .then(function () {
        return store._write('DELETE FROM avatar_providers;');
      });
  };
}

export = MysqlStore as MysqlStoreClass;
