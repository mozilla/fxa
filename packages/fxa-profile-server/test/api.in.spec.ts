/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import sinon from 'sinon';
import config from '../lib/config';
import { assertSecurityHeaders } from './lib/util';
const db = require('../lib/db');
const testServer = require('./lib/server');
const Static = require('./lib/static');
const img = require('../lib/img');
const mockFactory = require('./lib/mock');
const avatarShared = require('../lib/routes/avatar/_shared');

function randomHex(bytes: number): string {
  return crypto.randomBytes(bytes).toString('hex');
}

function uid(): string {
  return randomHex(16);
}

function avatarId(): string {
  return randomHex(16);
}

function token(): string {
  return randomHex(32);
}

const USERID = uid();

const SIZES = img.SIZES;

var imagePath = path.join(__dirname, 'lib', 'firefox.png');
var imageData = fs.readFileSync(imagePath);

const SIZE_SUFFIXES = Object.keys(SIZES).map(function (val) {
  if (val === 'default') {
    return '';
  }
  return '_' + val;
});

const GRAVATAR =
  'https://secure.gravatar.com/avatar/00000000000000000000000000000000';

const PUBLIC_URL = config.get('publicUrl');

describe('#integration - api', () => {
  let Server: any;
  let mock: any;

  beforeAll(async () => {
    Server = await testServer.create();
    mock = await mockFactory({ userid: USERID });

    return Server;
  });

  afterAll(async () => {
    try {
      // _teardown calls _clear (truncates tables) then finalize (closes pool).
      // _clear may not exist on all db backends (e.g. memory), so catch errors.
      await db._teardown();
    } catch (_e) {
      // ignore — _clear not available on this db backend
    }
    return Server.server.stop();
  });

  afterEach(() => {
    mock.done();
  });

  describe('/cache/{uid}', () => {
    const EXPECTED_UID = '8675309';
    const EXPECTED_TOKEN = 'thisisnotthedefault';

    let origSecretBearerToken: any = null;
    let mockProfileCacheDrop: sinon.SinonStub;

    beforeAll(() => {
      origSecretBearerToken = config.get('secretBearerToken');
      config.set('secretBearerToken', EXPECTED_TOKEN);
      mockProfileCacheDrop = sinon
        .stub(Server.server.methods.profileCache, 'drop')
        .callsFake((_uid: string) => Promise.resolve([]));
    });

    afterEach(() => {
      mockProfileCacheDrop.resetHistory();
    });

    afterAll(() => {
      config.set('secretBearerToken', origSecretBearerToken);
    });

    it('should invalidate cache for a user with valid bearer token', async () => {
      const res = await Server.api.delete({
        url: `/cache/${EXPECTED_UID}`,
        headers: {
          authorization: 'Bearer ' + EXPECTED_TOKEN,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(mockProfileCacheDrop.called).toBe(true);
      expect(mockProfileCacheDrop.args[0][0]).toBe(EXPECTED_UID);
    });

    it('should respond with 401 unauthorized for invalid bearer token', async () => {
      const res = await Server.api.delete({
        url: `/cache/${EXPECTED_UID}`,
        headers: {
          authorization: 'Bearer abadtoken',
        },
      });
      expect(res.statusCode).toBe(401);
      expect(mockProfileCacheDrop.called).toBe(false);
    });
  });

  describe('/profile', () => {
    var tok = token();
    var user = uid();

    beforeAll(async () => {
      await db.addAvatar(
        avatarId(),
        USERID,
        `${PUBLIC_URL}/v1/avatar/u`,
        'fxa'
      );
    });

    it('should return all of a profile', async () => {
      mock.tokenGood();
      mock.email('user@example.domain');
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(Object.keys(res.result)).toHaveLength(4);
      expect(res.result.uid).toBe(USERID);
      expect(res.result.email).toBe('user@example.domain');
      expect(res.result.avatar).toBe(`${PUBLIC_URL}/v1/avatar/u`);
      expect(res.result.avatarDefault).toBe(false);
      assertSecurityHeaders(res);
    });

    it('contract: GET /v1/profile returns the profile Firefox caches', async () => {
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        locale: 'en-US',
        authenticationMethods: ['pwd'],
        authenticatorAssuranceLevel: 1,
        metricsEnabled: true,
      });
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      // The serialized payload omits undefined values; res.result keeps them.
      const body = JSON.parse(res.payload);
      expect(Object.keys(body).sort()).toEqual([
        'amrValues',
        'avatar',
        'avatarDefault',
        'email',
        'locale',
        'metricsEnabled',
        'twoFactorAuthentication',
        'uid',
      ]);
      // Firefox iOS requires uid, email, avatar and avatarDefault.
      expect(body.uid).toBe(USERID);
      expect(body.email).toBe('user@example.domain');
      expect(body.avatar).toBe(`${PUBLIC_URL}/v1/avatar/u`);
      expect(body.avatarDefault).toBe(false);
      expect(body.locale).toBe('en-US');
      expect(body.amrValues).toEqual(['pwd']);
      // authenticatorAssuranceLevel 1 is below the 2FA level of 2.
      expect(body.twoFactorAuthentication).toBe(false);
      expect(body.metricsEnabled).toBe(true);
    });

    it('should return additionalEmails when the auth-server provides them', async () => {
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        additionalEmails: ['second@example.domain'],
      });
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.additionalEmails).toEqual(['second@example.domain']);
      assertSecurityHeaders(res);
    });

    it('should handle auth server errors', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:write'],
      });
      mock.emailFailure();

      mock.log('server', (rec: any) => {
        return (
          rec.levelname === 'ERROR' &&
          rec.args[0] === 'summary' &&
          rec.args[1].path === '/v1/_core_profile'
        );
      });

      mock.log('batch', (rec: any) => {
        return (
          rec.levelname === 'ERROR' && rec.args[0] === '/v1/_core_profile:503'
        );
      });

      mock.log('server', (rec: any) => {
        return (
          rec.levelname === 'ERROR' &&
          rec.args[0] === 'summary' &&
          rec.args[1].path === '/v1/profile'
        );
      });

      mock.log('routes._core_profile', (rec: any) => {
        return (
          rec.levelname === 'ERROR' &&
          rec.args[0] === 'request.auth_server.fail'
        );
      });

      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(503);
      expect(res.result.errno).toBe(105);
      assertSecurityHeaders(res);
    });

    it('should handle accounts deleted on auth server', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:write'],
      });
      mock.emailFailure({ code: 400, errno: 102 });

      mock.log('batch', (rec: any) => {
        return (
          rec.levelname === 'ERROR' && rec.args[0] === '/v1/_core_profile:401'
        );
      });

      mock.log('routes._core_profile', (rec: any) => {
        return (
          rec.levelname === 'INFO' &&
          rec.args[0] === 'request.auth_server.fail' &&
          rec.args[1].errno === 102
        );
      });

      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(401);
      expect(res.result.errno).toBe(100);
      assertSecurityHeaders(res);
    });

    it('should handle unexpected 401 errors from auth server', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:write'],
      });
      mock.emailFailure({ code: 401 });

      mock.log('batch', (rec: any) => {
        return (
          rec.levelname === 'ERROR' && rec.args[0] === '/v1/_core_profile:401'
        );
      });

      mock.log('routes._core_profile', (rec: any) => {
        return (
          rec.levelname === 'INFO' &&
          rec.args[0] === 'request.auth_server.fail' &&
          rec.args[1].code === 401
        );
      });

      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(401);
      expect(res.result.errno).toBe(100);
      assertSecurityHeaders(res);
    });

    it('should propagate unexpected 4xx errors from auth server', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:write'],
      });
      mock.emailFailure({ code: 400, errno: 107 });

      mock.log('batch', (rec: any) => {
        return (
          rec.levelname === 'ERROR' && rec.args[0] === '/v1/_core_profile:400'
        );
      });

      mock.log('routes._core_profile', (rec: any) => {
        return (
          rec.levelname === 'ERROR' &&
          rec.args[0] === 'request.auth_server.fail' &&
          rec.args[1].code === 400
        );
      });

      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(400);
      expect(res.result.errno).toBe(107);
      assertSecurityHeaders(res);
    });

    it('should handle oauth server failure', async () => {
      mock.tokenFailure();

      mock.log('server', function (rec: any) {
        return (
          rec.levelname === 'ERROR' &&
          rec.args[0] === 'summary' &&
          rec.args[1].path === '/v1/profile'
        );
      });

      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(503);
      expect(res.result.errno).toBe(104);
      assertSecurityHeaders(res);
    });

    it('should update the avatar when it needs to', async () => {
      mock.token({
        user: user,
        scope: ['profile'],
      });
      mock.email('user@example.domain');
      mock.email('user@example.domain'); // a second time for the refetch
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.avatar).toBe(`${PUBLIC_URL}/v1/avatar/u`);
      assertSecurityHeaders(res);
    });

    it('should return an avatar if selected', async () => {
      mock.token({
        user: user,
        scope: ['profile'],
      });
      mock.email('user@example.domain');
      var aid = avatarId();
      var PROVIDER = 'gravatar';
      await db.addAvatar(aid, user, GRAVATAR, PROVIDER);
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.avatar).toBe(GRAVATAR);
      assertSecurityHeaders(res);
    });

    it('should return a display name if set', async () => {
      mock.token({
        user: user,
        scope: ['profile'],
      });
      mock.email('user@example.domain');
      await db.setDisplayName(user, 'Spock');
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.displayName).toBe('Spock');
      assertSecurityHeaders(res);
    });

    it('should return filtered profile if smaller scope', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:email'],
      });
      mock.email('user@example.domain');
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.email).toBe('user@example.domain');
      expect(Object.keys(res.result)).toHaveLength(1);
      assertSecurityHeaders(res);
    });

    it('should require a profile:* scope', async () => {
      mock.token({
        user: USERID,
        scope: ['some:other:scope'],
      });
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(403);
      assertSecurityHeaders(res);
    });

    it('should include an etag in the http response', async () => {
      mock.token({
        user: user,
        scope: ['profile'],
      });
      mock.email('user@example.domain');
      await db.setDisplayName(user, 'Spock');
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      var etag = res.headers.etag.substr(1, 40);
      var expectedEtag = crypto.hash('sha1', JSON.stringify(res.result), 'hex');
      expect(etag).toBe(expectedEtag);
      assertSecurityHeaders(res);
    });

    it('should support openid-connect "email" scope', async () => {
      mock.token({
        user: USERID,
        scope: ['openid', 'email'],
      });
      mock.email('user@example.domain');
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.email).toBe('user@example.domain');
      expect(res.result.sub).toBe(USERID);
      expect(Object.keys(res.result)).toHaveLength(2);
      assertSecurityHeaders(res);
    });

    const MONOGRAM = `${PUBLIC_URL}/v1/avatar/u`;

    describe('token that cannot read the email', () => {
      it('should return the default avatar when no avatar is stored', async () => {
        const scopedUser = uid();
        mock.token({
          user: scopedUser,
          scope: ['profile:avatar'],
        });
        const res = await Server.api.get({
          url: '/profile',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        expect(res.result.avatar).toBe(avatarShared.DEFAULT_AVATAR.avatar);
        expect(res.result.avatarDefault).toBe(true);
        expect(Object.keys(res.result)).toHaveLength(2);
        assertSecurityHeaders(res);
      });

      it('should keep the stored avatar', async () => {
        const scopedUser = uid();
        await db.addAvatar(avatarId(), scopedUser, MONOGRAM, 'fxa');
        mock.token({
          user: scopedUser,
          scope: ['profile:avatar'],
        });
        const res = await Server.api.get({
          url: '/profile',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        expect(res.result.avatar).toBe(MONOGRAM);
        const selected = await db.getSelectedAvatar(scopedUser);
        expect(selected.url).toBe(MONOGRAM);
        assertSecurityHeaders(res);
      });

      it('should keep the stored avatar for a non-ASCII display name', async () => {
        const scopedUser = uid();
        await db.addAvatar(avatarId(), scopedUser, MONOGRAM, 'fxa');
        await db.setDisplayName(scopedUser, 'Álvaro');
        mock.token({
          user: scopedUser,
          scope: ['profile:display_name', 'profile:avatar'],
        });
        const res = await Server.api.get({
          url: '/profile',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        expect(res.result.displayName).toBe('Álvaro');
        expect(res.result.avatar).toBe(MONOGRAM);
        const selected = await db.getSelectedAvatar(scopedUser);
        expect(selected.url).toBe(MONOGRAM);
        assertSecurityHeaders(res);
      });
    });

    it('should delete the stored avatar when the email starts with a non-alphanumeric character', async () => {
      const plainUser = uid();
      const otherUser = uid();
      await db.addAvatar(avatarId(), plainUser, MONOGRAM, 'fxa');
      await db.addAvatar(avatarId(), otherUser, MONOGRAM, 'fxa');
      mock.token({
        user: plainUser,
        scope: ['profile'],
      });
      mock.email('_user@example.com');
      mock.email('_user@example.com'); // a second time for the refetch
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.avatar).toBe(avatarShared.DEFAULT_AVATAR.avatar);
      expect(res.result.avatarDefault).toBe(true);
      expect(await db.getSelectedAvatar(plainUser)).toBeUndefined();
      const otherSelected = await db.getSelectedAvatar(otherUser);
      expect(otherSelected.url).toBe(MONOGRAM);
      assertSecurityHeaders(res);
    });

    it('should delete the monogram row it supersedes when the initial changes', async () => {
      const monogramUser = 'a1a1a1a1a1a1a1a1a1a1a1a1a1a1a1a1';
      const staleAvatarId = 'b2b2b2b2b2b2b2b2b2b2b2b2b2b2b2b2';
      const staleMonogram = `${PUBLIC_URL}/v1/avatar/a`;
      const freshMonogram = `${PUBLIC_URL}/v1/avatar/b`;
      await db.addAvatar(staleAvatarId, monogramUser, staleMonogram, 'fxa');
      mock.token({
        user: monogramUser,
        scope: ['profile'],
      });
      mock.email('bob@example.com');
      mock.email('bob@example.com'); // a second time for the refetch
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(res.result.avatar).toBe(freshMonogram);
      const selected = await db.getSelectedAvatar(monogramUser);
      expect(selected.url).toBe(freshMonogram);
      expect(await db.getAvatar(staleAvatarId)).toBeUndefined();
      assertSecurityHeaders(res);
    });

    // A server that serves uploads from its own host (`img.url` under
    // `publicUrl`) stores avatar URLs that start with `publicUrl`, as the
    // monograms do. Only `${publicUrl}/v1/avatar/` makes a monogram.
    describe('uploaded avatar served from under the public URL', () => {
      it('should keep the uploaded avatar', async () => {
        const uploadUser = uid();
        const uploadedId = avatarId();
        const uploaded = `${PUBLIC_URL}/img/a/${uploadedId}`;
        await db.addAvatar(uploadedId, uploadUser, uploaded, 'fxa');
        mock.token({
          user: uploadUser,
          scope: ['profile'],
        });
        mock.email('user@example.com');
        const res = await Server.api.get({
          url: '/profile',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        const selected = await db.getSelectedAvatar(uploadUser);
        expect(selected.url).toBe(uploaded);
        expect(res.statusCode).toBe(200);
        expect(res.result.avatar).toBe(uploaded);
        expect(res.result.avatarDefault).toBe(false);
        assertSecurityHeaders(res);
      });

      it('should keep an upload selected after the profile was read', async () => {
        const uploadUser = uid();
        const monogramId = avatarId();
        await db.addAvatar(
          monogramId,
          uploadUser,
          `${PUBLIC_URL}/v1/avatar/a`,
          'fxa'
        );
        const monogramRow = await db.getAvatar(monogramId);
        const uploadedId = avatarId();
        const uploaded = `${PUBLIC_URL}/img/a/${uploadedId}`;
        await db.addAvatar(uploadedId, uploadUser, uploaded, 'fxa');
        // The profile read (the first lookup) still saw the monogram; the
        // handler's own lookup sees the upload.
        const getSelectedAvatar = db.getSelectedAvatar;
        const stub = sinon.stub(db, 'getSelectedAvatar');
        stub.callsFake(getSelectedAvatar);
        stub.onFirstCall().resolves(monogramRow);
        try {
          mock.token({
            user: uploadUser,
            scope: ['profile'],
          });
          mock.email('bob@example.com');
          mock.email('bob@example.com'); // a second time for the refetch
          const res = await Server.api.get({
            url: '/profile',
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(await db.getAvatar(uploadedId)).toBeDefined();
          const selected = await db.getSelectedAvatar(uploadUser);
          expect(selected.url).toBe(uploaded);
          expect(res.statusCode).toBe(200);
          expect(res.result.avatar).toBe(uploaded);
        } finally {
          stub.restore();
        }
      });
    });
  });

  describe('/email', () => {
    var tok = token();

    it('should return an email', async () => {
      mock.tokenGood();
      mock.email('user@example.domain');
      const res = await Server.api.get({
        url: '/email',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(JSON.parse(res.payload).email).toBe('user@example.domain');
      assertSecurityHeaders(res);
    });

    it('should NOT return email if wrong scope', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:uid'],
      });
      const res = await Server.api.get({
        url: '/email',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(403);
      assertSecurityHeaders(res);
    });

    it('should NOT return additionalEmails', async () => {
      // `/email` authorizes only the primary address; do not leak secondaries.
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        additionalEmails: ['second@example.domain'],
      });
      const res = await Server.api.get({
        url: '/email',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(body.email).toBe('user@example.domain');
      expect(body.additionalEmails).toBeUndefined();
      assertSecurityHeaders(res);
    });
  });

  describe('/profile additionalEmails', () => {
    var tok = token();

    it('should omit additionalEmails when the auth-server does not return it', async () => {
      // Preserve omission when the auth server withholds the field.
      mock.token({
        user: USERID,
        scope: ['profile:email'],
      });
      mock.coreProfile({ email: 'user@example.domain' });
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(body.email).toBe('user@example.domain');
      expect(body.additionalEmails).toBeUndefined();
      assertSecurityHeaders(res);
    });

    it('should return additionalEmails for a token scoped to only profile:additionalEmails', async () => {
      // Only `_core_profile` accepts this scope; `/profile` must still succeed
      // when its other batched requests are unauthorized.
      mock.token({
        user: USERID,
        scope: ['profile:additionalEmails'],
      });
      // This scope does not authorize the primary address.
      mock.coreProfile({
        additionalEmails: ['second@example.domain', 'third@example.domain'],
      });
      const res = await Server.api.get({
        url: '/profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(body.additionalEmails).toEqual([
        'second@example.domain',
        'third@example.domain',
      ]);
      expect(body.email).toBeUndefined();
      assertSecurityHeaders(res);
    });
  });

  describe('/subscriptions', () => {
    var tok = token();

    it('should return subscriptions if auth server includes them', async () => {
      const expected = ['MechaMozilla', 'FirefoxPro'];
      mock.token({
        user: USERID,
        scope: ['profile:subscriptions'],
      });
      mock.subscriptions(expected);
      const res = await Server.api.get({
        url: '/subscriptions',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(JSON.parse(res.payload).subscriptions).toEqual(expected);
      assertSecurityHeaders(res);
    });

    it('should return subscriptions as empty list if missing from auth server', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:subscriptions'],
      });
      mock.email('foo@example.com');
      const res = await Server.api.get({
        url: '/subscriptions',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(JSON.parse(res.payload).subscriptions).toEqual([]);
      assertSecurityHeaders(res);
    });

    it('should NOT return subscriptions if not profile:subscriptions scope', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:email'],
      });
      const res = await Server.api.get({
        url: '/subscriptions',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(403);
      assertSecurityHeaders(res);
    });
  });

  describe('/_core_profile', () => {
    const tok = token();

    it('should be hidden from external callers by default', async () => {
      const res = await Server.api.get({
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(404);
    });

    it('should return all fields returned by auth-server', async () => {
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        locale: 'en-US',
        authenticationMethods: ['pwd'],
        authenticatorAssuranceLevel: 1,
      });
      const res = await Server.api.get({
        allowInternals: true,
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(Object.keys(body)).toHaveLength(4);
      expect(body.email).toBe('user@example.domain');
      expect(body.locale).toBe('en-US');
      expect(body.amrValues).toEqual(['pwd']);
      expect(body.twoFactorAuthentication).toBe(false);
      expect(body.subscriptions).toBeUndefined();
      assertSecurityHeaders(res);
    });

    it('should return subscriptions if returned by auth-server', async () => {
      const expected = ['MechaMozilla', 'FirefoxPro'];
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        locale: 'en-US',
        authenticationMethods: ['pwd'],
        authenticatorAssuranceLevel: 1,
        subscriptions: expected,
      });
      const res = await Server.api.get({
        allowInternals: true,
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(body.subscriptions).toEqual(expected);
      assertSecurityHeaders(res);
    });

    it('should omit `email` if not returned by auth-server', async () => {
      mock.tokenGood();
      mock.coreProfile({
        locale: 'en-US',
        authenticationMethods: ['pwd'],
        authenticatorAssuranceLevel: 1,
      });
      const res = await Server.api.get({
        allowInternals: true,
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(Object.keys(body)).toHaveLength(3);
      expect(body.locale).toBe('en-US');
      expect(body.amrValues).toEqual(['pwd']);
      expect(body.twoFactorAuthentication).toBe(false);
      assertSecurityHeaders(res);
    });

    it('should omit `locale` if not returned by auth-server', async () => {
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        authenticationMethods: ['pwd'],
        authenticatorAssuranceLevel: 1,
      });
      const res = await Server.api.get({
        allowInternals: true,
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(Object.keys(body)).toHaveLength(3);
      expect(body.email).toBe('user@example.domain');
      expect(body.amrValues).toEqual(['pwd']);
      expect(body.twoFactorAuthentication).toBe(false);
      assertSecurityHeaders(res);
    });

    it('should omit auth info if not returned by auth-server', async () => {
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        locale: 'en-AU',
      });
      const res = await Server.api.get({
        allowInternals: true,
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(Object.keys(body)).toHaveLength(2);
      expect(body.email).toBe('user@example.domain');
      expect(body.locale).toBe('en-AU');
      assertSecurityHeaders(res);
    });

    it('should correctly reflect 2FA status of the account', async () => {
      mock.tokenGood();
      mock.coreProfile({
        email: 'user@example.domain',
        locale: 'en-AU',
        authenticationMethods: ['pwd', 'otp'],
        authenticatorAssuranceLevel: 2,
      });
      const res = await Server.api.get({
        allowInternals: true,
        url: '/_core_profile',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      const body = JSON.parse(res.payload);
      expect(Object.keys(body)).toHaveLength(4);
      expect(body.email).toBe('user@example.domain');
      expect(body.locale).toBe('en-AU');
      expect(body.amrValues).toEqual(['pwd', 'otp']);
      expect(body.twoFactorAuthentication).toBe(true);
      assertSecurityHeaders(res);
    });
  });

  describe('/uid', () => {
    var tok = token();

    it('should return an uid', async () => {
      mock.tokenGood();
      const res = await Server.api.get({
        url: '/uid',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(200);
      expect(JSON.parse(res.payload).uid).toBe(USERID);
      assertSecurityHeaders(res);
    });

    it('should NOT return a uid if wrong scope', async () => {
      mock.token({
        user: USERID,
        scope: ['profile:email'],
      });
      const res = await Server.api.get({
        url: '/uid',
        headers: {
          authorization: 'Bearer ' + tok,
        },
      });
      expect(res.statusCode).toBe(403);
      assertSecurityHeaders(res);
    });
  });

  describe('/avatar', () => {
    var tok = token();
    var PROVIDER = 'gravatar';
    var user = uid();
    var id1 = avatarId();
    var id2 = avatarId();

    describe('GET', () => {
      beforeAll(async () => {
        var grav1 = GRAVATAR.slice(0, -1) + '1';
        await db.addAvatar(id1, user, grav1, PROVIDER);
        // replace grav1 as selected
        await db.addAvatar(id2, user, GRAVATAR, PROVIDER);
      });

      it('should return selected avatar', async () => {
        mock.token({
          user: user,
          scope: ['profile:avatar'],
        });
        const res = await Server.api.get({
          url: '/avatar',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        expect(Object.keys(res.result)).toHaveLength(3);
        expect(res.result.avatar).toBe(GRAVATAR);
        expect(res.result.id).toBe(id2);
        expect(res.result.avatarDefault).toBe(false);
        assertSecurityHeaders(res);
      });

      it('should include an etag in the http response', async () => {
        mock.token({
          user: user,
          scope: ['profile:avatar'],
        });
        const res = await Server.api.get({
          url: '/avatar',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        expect(res.result.avatar).toBe(GRAVATAR);
        expect(res.result.id).toBe(id2);

        var etag = res.headers.etag.substr(1, 32);
        expect(etag).toBe(id2);
        assertSecurityHeaders(res);
      });

      it('should log an avatar.get activity event', (done) => {
        mock.token({
          user: user,
          scope: ['profile:avatar'],
        });

        mock.log('routes.avatar.get', function (rec: any) {
          if (rec.levelname === 'INFO') {
            expect(rec.args[0]).toBe('activityEvent');
            expect(rec.args[1].event).toBe('avatar.get');
            expect(rec.args[1].uid).toBe(user);
            done();
            return true;
          }
        });

        Server.api.get({
          url: '/avatar',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
      });
    });

    describe('upload', () => {
      it('should upload a new avatar', async () => {
        mock.token({
          user: USERID,
          scope: ['profile:avatar:write'],
        });
        mock.image(imageData.length);
        const res = await Server.api.post({
          url: '/avatar/upload',
          payload: imageData,
          headers: {
            authorization: 'Bearer ' + tok,
            'content-type': 'image/png',
            'content-length': imageData.length,
          },
        });
        expect(res.statusCode).toBe(201);
        expect(res.result.url).toBeTruthy();
        expect(res.result.id).toBeTruthy();
        assertSecurityHeaders(res);

        const s3url = res.result.url;
        const responses = await Promise.all(
          SIZE_SUFFIXES.map(function (suffix: string) {
            return Static.get(s3url + suffix);
          })
        );
        expect(responses).toHaveLength(SIZE_SUFFIXES.length);
        responses.forEach(function (res: any) {
          expect(res.statusCode).toBe(200);
        });
      }, 10000);

      it('should fail with an error if image cannot be identified', async () => {
        var dataLength = 2;
        mock.token({
          user: USERID,
          email: 'user@example.domain',
          scope: ['profile:avatar:write'],
        });
        mock.log('img_workers', function (rec: any) {
          if (rec.levelname === 'ERROR') {
            return true;
          }
        });
        mock.log('server', function (rec: any) {
          if (rec.levelname === 'ERROR') {
            return true;
          }
        });

        const res = await Server.api.post({
          url: '/avatar/upload',
          payload: Buffer.from('{}'),
          headers: {
            authorization: 'Bearer ' + tok,
            'content-type': 'image/png',
            'content-length': dataLength,
          },
        });
        expect(res.statusCode).toBe(500);
        expect(res.result.message).toBe('Image processing error');
        assertSecurityHeaders(res);
      }, 10000);

      it('should gracefully handle and report upload failures', async () => {
        mock.token({
          user: USERID,
          scope: ['profile:avatar:write'],
        });
        mock.workerFailure('post', imageData.length, [{ error: 'wibble' }]);
        mock.log('img_workers', function (rec: any) {
          if (rec.levelname === 'ERROR') {
            expect(rec.message).toBe('upload.worker.error wibble');
            return true;
          }
        });
        mock.log('server', function (rec: any) {
          if (rec.levelname === 'ERROR') {
            expect(rec.args[0]).toBe('summary');
            return true;
          }
        });
        const res = await Server.api.post({
          url: '/avatar/upload',
          payload: imageData,
          headers: {
            authorization: 'Bearer ' + tok,
            'content-type': 'image/png',
            'content-length': imageData.length,
          },
        });
        expect(res.statusCode).toBe(500);
        expect(res.result.message).toBe('Image processing error');
        expect(res.result).not.toHaveProperty('_res');
        assertSecurityHeaders(res);
      });

      it('should require :write scope', async () => {
        mock.token({
          user: USERID,
          scope: ['profile', 'profile:avatar'],
        });
        const res = await Server.api.post({
          url: '/avatar/upload',
          payload: imageData,
          headers: {
            authorization: 'Bearer ' + tok,
            'content-type': 'image/png',
            'content-length': imageData.length,
          },
        });
        expect(res.statusCode).toBe(403);
        assertSecurityHeaders(res);
      });
    });

    describe('upload-header-excludes', () => {
      let origHeaderExcludes: any = null;
      beforeAll(() => {
        origHeaderExcludes = config.get('worker.headers_exclude');
        config.set('worker.headers_exclude', ['host', 'x-my-header']);
      });
      afterAll(() => {
        config.set('worker.headers_exclude', origHeaderExcludes);
      });

      it('should exclude configured worker request headers', async () => {
        mock.token({
          user: USERID,
          scope: ['profile:avatar:write'],
        });
        mock.log('img_workers', function (rec: any) {
          if (rec.levelname === 'DEBUG' && rec.args[0] === 'upload.headers') {
            expect(rec.args[1]['x-my-header']).toBeUndefined();
            expect(rec.args[1].authorization).toBe('Bearer ' + tok);
            return true;
          }
        });
        mock.image(imageData.length);
        const res = await Server.api.post({
          url: '/avatar/upload',
          payload: imageData,
          headers: {
            authorization: 'Bearer ' + tok,
            'Content-Type': 'image/png',
            'Content-Length': imageData.length,
            'X-My-Header': 'some value',
          },
        });
        expect(res.statusCode).toBe(201);
        expect(res.result.url).toBeTruthy();
        expect(res.result.id).toBeTruthy();
        assertSecurityHeaders(res);

        const s3url = res.result.url;
        const responses = await Promise.all(
          SIZE_SUFFIXES.map(function (suffix: string) {
            return Static.get(s3url + suffix);
          })
        );
        expect(responses).toHaveLength(SIZE_SUFFIXES.length);
        responses.forEach(function (res: any) {
          expect(res.statusCode).toBe(200);
        });
      }, 3000);
    });

    describe('upload-header-unconfigured', () => {
      let origHeaderExcludes: any = null;
      beforeAll(() => {
        origHeaderExcludes = config.get('worker.headers_exclude');
        config.set('worker.headers_exclude', []);
      });
      afterAll(() => {
        config.set('worker.headers_exclude', origHeaderExcludes);
      });

      it('should pass-through all worker request headers', async () => {
        mock.token({
          user: USERID,
          scope: ['profile:avatar:write'],
        });
        mock.image(imageData.length);
        mock.log('img_workers', function (rec: any) {
          if (rec.levelname === 'DEBUG' && rec.args[0] === 'upload.headers') {
            expect(rec.args[1]['host']).toBe('profile.firefox.local');
            expect(rec.args[1]['x-my-header']).toBe('some value');
            expect(rec.args[1]['x-ignored-header']).toBe('some value');
            expect(rec.args[1]['authorization']).toBe('Bearer ' + tok);
            expect(rec.args[1]['content-type']).toBe('image/png');
            expect(rec.args[1]['content-length']).toBe(imageData.length);
            return true;
          }
        });
        const res = await Server.api.post({
          url: '/avatar/upload',
          payload: imageData,
          headers: {
            host: 'profile.firefox.local',
            authorization: 'Bearer ' + tok,
            'content-type': 'image/png',
            'content-length': imageData.length,
            'X-My-Header': 'some value',
            'X-Ignored-Header': 'some value',
          },
        });
        expect(res.statusCode).toBe(201);
        expect(res.result.url).toBeTruthy();
        expect(res.result.id).toBeTruthy();
        assertSecurityHeaders(res);

        const s3url = res.result.url;
        const responses = await Promise.all(
          SIZE_SUFFIXES.map(function (suffix: string) {
            return Static.get(s3url + suffix);
          })
        );
        expect(responses).toHaveLength(SIZE_SUFFIXES.length);
        responses.forEach(function (res: any) {
          expect(res.statusCode).toBe(200);
        });
      }, 3000);
    });

    describe('DELETE', () => {
      var user = uid();

      it('should require :write scope', async () => {
        mock.token({
          user: user,
          scope: ['profile', 'profile:avatar'],
        });
        var id = avatarId();
        const res = await Server.api.delete({
          url: '/avatar/' + id,
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(403);
        assertSecurityHeaders(res);
      });

      describe('gravatar', () => {
        var id = avatarId();
        beforeAll(async () => {
          await db.addAvatar(id, user, GRAVATAR, PROVIDER);
        });

        it('should fail if not owned by user', async () => {
          mock.token({
            user: uid(),
            scope: ['profile:avatar:write'],
          });
          const res = await Server.api.delete({
            url: '/avatar/' + id,
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(401);
          assertSecurityHeaders(res);
        });

        it('should remove avatar from user', async () => {
          mock.token({
            user: user,
            scope: ['profile:avatar:write'],
          });
          const res = await Server.api.delete({
            url: '/avatar/' + id,
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(200);
          assertSecurityHeaders(res);
          const avatar = await db.getAvatar(id);
          expect(avatar).toBeUndefined();
        });
      });

      describe('uploaded', () => {
        var s3url: string;
        var id: string;
        beforeEach(async () => {
          mock.token({
            user: user,
            scope: ['profile:avatar:write'],
          });
          mock.image(imageData.length);
          const res = await Server.api.post({
            url: '/avatar/upload',
            payload: imageData,
            headers: {
              authorization: 'Bearer ' + tok,
              'content-type': 'image/png',
              'content-length': imageData.length,
            },
          });
          expect(res.statusCode).toBe(201);
          assertSecurityHeaders(res);
          s3url = res.result.url;
          id = res.result.id;
        });

        it('should remove avatar from db and s3', async () => {
          mock.token({
            user: user,
            scope: ['profile:avatar:write'],
          });
          mock.deleteImage();
          const res = await Server.api.delete({
            url: '/avatar/' + id,
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(200);
          assertSecurityHeaders(res);
          const avatar = await db.getAvatar(id);
          expect(avatar).toBeUndefined();
          const responses = await Promise.all(
            SIZE_SUFFIXES.map(function (suffix: string) {
              return Static.get(s3url + suffix);
            })
          );
          responses.forEach(function (res: any) {
            expect(res.statusCode).toBe(404);
          });
        });

        it('should be able to delete without id parameter', async () => {
          mock.token({
            user: user,
            scope: ['profile:avatar:write'],
          });
          mock.deleteImage();
          const res = await Server.api.delete({
            url: '/avatar',
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(200);
          assertSecurityHeaders(res);
          const avatar = await db.getAvatar(id);
          expect(avatar).toBeUndefined();
          const responses = await Promise.all(
            SIZE_SUFFIXES.map(function (suffix: string) {
              return Static.get(s3url + suffix);
            })
          );
          responses.forEach(function (res: any) {
            expect(res.statusCode).toBe(404);
          });
        });
      });
    });
  });

  describe('/display_name', () => {
    var tok = token();

    const EXPECTED_TOKEN = 'thisisnotthedefault';

    let origSecretBearerToken: any = null;

    beforeAll(() => {
      origSecretBearerToken = config.get('secretBearerToken');
      config.set('secretBearerToken', EXPECTED_TOKEN);
    });

    afterAll(() => {
      config.set('secretBearerToken', origSecretBearerToken);
    });

    describe('GET', () => {
      it('should return a displayName', async () => {
        mock.token({
          user: USERID,
          scope: ['profile:display_name'],
        });

        await db.setDisplayName(USERID, 'Spock');
        const res = await Server.api.get({
          url: '/display_name',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        expect(JSON.parse(res.payload).displayName).toBe('Spock');
        // sha1 hex of 'Spock'. A different digest invalidates every ETag clients hold.
        expect(res.headers.etag).toBe(
          '"bed7a551108b230b31cd4f92a60d5434c6cf3a00"'
        );
        assertSecurityHeaders(res);
      });

      it('should return 204 if not set', async () => {
        var userId = uid();
        mock.token({
          user: userId,
          scope: ['profile:display_name'],
        });

        const res = await Server.api.get({
          url: '/display_name',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(204);
        expect(res.payload).toBeFalsy();
        assertSecurityHeaders(res);
      });

      it('should NOT return a display_name if wrong scope', async () => {
        mock.token({
          user: USERID,
          scope: ['profile:email'],
        });
        const res = await Server.api.get({
          url: '/display_name',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(403);
        assertSecurityHeaders(res);
      });
    });

    describe('POST', () => {
      it('should post a new display name', async () => {
        var NAME = 'Spock';
        mock.token({
          user: USERID,
          scope: ['profile:display_name:write'],
        });
        const res = await Server.api.post({
          url: '/display_name',
          payload: {
            displayName: NAME,
          },
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        assertSecurityHeaders(res);
        const dbRes = await db.getDisplayName(USERID);
        expect(dbRes.displayName).toBe(NAME);
      });

      it('should post a new display name via secretBearerToken', async () => {
        var NAME = 'Spock';
        const res = await Server.api.post({
          url: '/_display_name/' + USERID,
          payload: {
            name: NAME,
          },
          headers: {
            authorization: 'Bearer ' + EXPECTED_TOKEN,
          },
        });
        expect(res.statusCode).toBe(200);
        assertSecurityHeaders(res);
        const dbRes = await db.getDisplayName(USERID);
        expect(dbRes.displayName).toBe(NAME);
      });

      it('should fail post if display name longer than 256 chars', async () => {
        var NAME = Array.from('x'.repeat('257' as any)).join('');
        mock.token({
          user: USERID,
          scope: ['profile:display_name:write'],
        });
        const res = await Server.api.post({
          url: '/display_name',
          payload: {
            displayName: NAME,
          },
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(400);
        assertSecurityHeaders(res);
      });

      it('should require :write scope', async () => {
        var NAME = 'Spock';
        mock.token({
          user: USERID,
          scope: ['profile'],
        });
        const res = await Server.api.post({
          url: '/display_name',
          payload: {
            displayName: NAME,
          },
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(403);
        assertSecurityHeaders(res);
        const dbRes = await db.getDisplayName(USERID);
        expect(dbRes.displayName).toBe(NAME);
      });

      it('should unset the display name if given an empty string', async () => {
        var NAME = 'Spock';
        mock.token({
          user: USERID,
          scope: ['profile:display_name:write'],
        });
        let res = await Server.api.post({
          url: '/display_name',
          payload: {
            displayName: NAME,
          },
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        assertSecurityHeaders(res);

        mock.token({
          user: USERID,
          scope: ['profile:display_name:write'],
        });
        res = await Server.api.post({
          url: '/display_name',
          payload: {
            displayName: '',
          },
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(200);
        assertSecurityHeaders(res);

        mock.token({
          user: USERID,
          scope: ['profile:display_name'],
        });
        res = await Server.api.get({
          url: '/display_name',
          headers: {
            authorization: 'Bearer ' + tok,
          },
        });
        expect(res.statusCode).toBe(204);
        assertSecurityHeaders(res);
      });

      it('should accept a variety of unicode characters', async () => {
        var NAMES = [
          'Andr\u00e9 Citro\u00ebn',
          'the unblinking \u0CA0_\u0CA0 of ckarlof',
          'abominable \u2603',
          'moji\uFFFDbake',
          // emoji
          '\uD83D\uDC4D',
          '\uD83D\uDC4D\uD83C\uDFFC',
          '\u86CB',
          '\u9C51',
          '\u2603 \uD83D\uDC4D Andr\u00e9 Citro\u00ebn \u0CA0_\u0CA0',
          'astral symbol \uD834\uDF06 \uD83D\uDE40',
        ];
        for (const NAME of NAMES) {
          mock.token({
            user: USERID,
            scope: ['profile:display_name:write'],
          });
          let res = await Server.api.post({
            url: '/display_name',
            payload: {
              displayName: NAME,
            },
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(200);
          assertSecurityHeaders(res);
          mock.token({
            user: USERID,
            scope: ['profile:display_name'],
          });
          res = await Server.api.get({
            url: '/display_name',
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(200);
          expect(JSON.parse(res.payload).displayName).toBe(NAME);
          expect(res.result.displayName).toBe(NAME);
          assertSecurityHeaders(res);
        }
      });

      it('should reject unicode control characters', async () => {
        var NAMES = [
          'null\0terminator',
          'ring\u0007my\u0007bell',
          'new\nline',
          'line\rfeed',
          'C1 next \u0085 line',
          'paragraph \u2028 separator',
          'private \uE005 use \uF8FF block',
          'specials \uFFFB annotation terminator',
        ];
        for (const NAME of NAMES) {
          mock.token({
            user: USERID,
            scope: ['profile:display_name:write'],
          });
          const res = await Server.api.post({
            url: '/display_name',
            payload: {
              displayName: NAME,
            },
            headers: {
              authorization: 'Bearer ' + tok,
            },
          });
          expect(res.statusCode).toBe(400);
          expect(res.result.errno).toBe(101);
          assertSecurityHeaders(res);
        }
      });
    });
  });
});
