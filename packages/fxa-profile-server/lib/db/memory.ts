/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import config = require('../config');

type Id = Buffer | string;

/*
 * MemoryStore structure:
 * MemoryStore = {
 *   avatars: {
 *     <id>: {
 *       id: <id>,
 *       url: <string>,
 *       userId: <uid>,
 *       providerId: <providers.id>
 *     }
 *   },
 *   providers: {
 *     <id>: {
 *       id: <id>,
 *       name: <string>
 *     }
 *   },
 *   selected: {
 *     <uid>: {
 *       userId: <uid>,
 *       avatarId: <avatar.id>
 *     }
 *   },
 *   profile: {
 *     <uid>: {
 *      displayName: <string>
 *     }
 *   }
 * }
 */
function MemoryStore(this: any) {
  if (!((this as unknown) instanceof MemoryStore)) {
    return new (MemoryStore as any)();
  }
  this.avatars = {};
  this.providers = {};
  this.selected = {};
  this.profile = {};
}

MemoryStore.connect = function memoryConnect() {
  return Promise.resolve(new (MemoryStore as any)());
};

MemoryStore.prototype = {
  ping: function ping() {
    return Promise.resolve();
  },

  addAvatar: function addAvatar(
    id: Id,
    uid: Id,
    url: string,
    provider: string
  ) {
    var avatar = {
      id: id,
      url: url,
      providerId: provider,
      userId: uid,
    };
    this.avatars[id.toString('hex')] = avatar;
    this.selected[uid.toString('hex')] = {
      userId: uid,
      avatarId: id,
    };
    return Promise.resolve();
  },

  getAvatar: function getAvatar(id: Id) {
    return Promise.resolve(this.avatars[id.toString('hex')]);
  },

  getSelectedAvatar: function getSelectedAvatar(uid: Id) {
    var selected = this.selected[uid.toString('hex')];
    if (selected) {
      var avatar = this.avatars[selected.avatarId.toString('hex')];
      return Promise.resolve(avatar);
    }
    return Promise.resolve();
  },

  deleteAvatar: function deleteAvatar(id: Id) {
    delete this.avatars[id.toString('hex')];
    return Promise.resolve();
  },

  // The selection goes too, the way the mysql `avatar_selected` foreign key
  // cascades.
  deleteUserAvatars: function deleteUserAvatars(uid: Id) {
    var userId = uid.toString('hex');
    Object.keys(this.avatars).forEach((id) => {
      if (this.avatars[id].userId.toString('hex') === userId) {
        delete this.avatars[id];
      }
    });
    delete this.selected[userId];
    return Promise.resolve();
  },

  addProvider: function addProvider(name: string) {
    this.providers[name] = name;
    return Promise.resolve(name);
  },

  getProviderByName: function getProviderByName(name: string) {
    return Promise.resolve({ id: name, name: name });
  },

  getProviderById: function getProviderById(id: string) {
    return Promise.resolve({ id: id, name: id });
  },

  removeProfile: function removeProfile(uid: Id) {
    delete this.profile[uid.toString('hex')];
    return Promise.resolve();
  },

  getDisplayName: function (uid: Id) {
    var id = uid.toString('hex');
    var name = this.profile[id] ? this.profile[id].displayName : undefined;
    return Promise.resolve({ displayName: name });
  },

  setDisplayName: function (uid: Id, displayName: string) {
    var id = uid.toString('hex');
    if (this.profile[id]) {
      this.profile[id].displayName = displayName;
    } else {
      this.profile[id] = { displayName: displayName };
    }
    return Promise.resolve();
  },

  disconnect: function disconnect() {
    return Promise.resolve();
  },
};

if (config.get('env') === 'test') {
  MemoryStore.prototype._clear = function clear() {
    this.avatars = {};
    this.providers = {};
    this.selected = {};
    return Promise.resolve();
  };
}

export = MemoryStore;
