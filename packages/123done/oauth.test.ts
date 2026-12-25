/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import express from 'express';
import type { Server } from 'http';
import type { AddressInfo } from 'net';
import oauth from './oauth.ts';

describe('GET /api/oauth', () => {
  let server: Server;
  let baseUrl: string;

  beforeAll((done) => {
    const app = express();
    app.use((req, res, next) => {
      req.session = {};
      next();
    });
    oauth(app, null, (req, res, next) => next());
    server = app.listen(0, () => {
      baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
      done();
    });
  });

  afterAll((done) => {
    server.close(done);
  });

  function getOAuth(error: string) {
    return fetch(`${baseUrl}/api/oauth?error=${encodeURIComponent(error)}`, {
      redirect: 'manual',
    });
  }

  it('returns an unknown error value as plain text, not HTML', async () => {
    const payload = '<script>alert(1)</script>';

    const res = await getOAuth(payload);

    expect(res.status).toBe(400);
    expect(res.headers.get('content-type')).toMatch(/^text\/plain/);
    expect(await res.text()).toBe(payload);
  });

  it('redirects to email-first on login_required', async () => {
    const res = await getOAuth('login_required');

    expect(res.status).toBe(302);
    expect(res.headers.get('location')).toBe('/api/email_first');
  });
});
