/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { AppError } from '@fxa/accounts/errors';
import {
  getSharedTestServer,
  TestServerInstance,
} from '../support/helpers/test-server';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Client = require('../client')();

const INFO_URL =
  'https://mozilla.github.io/ecosystem-platform/api#section/Response-format';

// Email case errors happen only with V1 passwords, which salt with the email.
const V1 = { version: '' };

let server: TestServerInstance;

beforeAll(async () => {
  server = await getSharedTestServer();
}, 120000);

afterAll(async () => {
  await server.stop();
});

// Returns the HTTP status and the error body; the server adds a `log` backtrace outside prod.
async function captureError(
  api: any,
  request: () => Promise<unknown>
): Promise<{ status: number; body: Record<string, unknown> }> {
  let status = 0;
  api.once('endRequest', (_options: unknown, _err: unknown, res: Response) => {
    status = res.status;
  });
  try {
    await request();
  } catch (err: any) {
    const body = { ...err };
    delete body.log;
    return { status, body };
  }
  throw new Error('request should have failed');
}

describe('#integration - remote error body', () => {
  it('contract: errno 110 returns code, errno, error, message and info', async () => {
    const api = new Client.Api(server.publicUrl);
    const { status, body } = await captureError(api, () =>
      api.sessionStatus(
        '0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF'
      )
    );
    expect(status).toBe(401);
    expect(body).toEqual({
      code: 401,
      errno: 110,
      error: 'Unauthorized',
      message: expect.any(String),
      info: INFO_URL,
    });
  });

  it('contract: errno 120 returns the account email', async () => {
    const email = server.uniqueEmail();
    const password = 'password';
    await Client.create(server.publicUrl, email, password, V1);
    const login = new Client(server.publicUrl, V1);
    await login.setupCredentials(email.toUpperCase(), password);
    const { status, body } = await captureError(login.api, () =>
      login.auth(V1)
    );
    expect(status).toBe(400);
    expect(body).toEqual({
      code: 400,
      errno: 120,
      error: 'Bad Request',
      message: 'Incorrect email case',
      info: INFO_URL,
      email,
    });
  });

  // Rate limits are off in the test server, so this checks the AppError payload, not a response.
  it('contract: a 429 returns retryAfter', () => {
    const err = AppError.tooManyRequests(60_000, 'in 1 minute');
    expect(err.output.statusCode).toBe(429);
    expect(JSON.parse(JSON.stringify(err.output.payload))).toEqual({
      code: 429,
      errno: 114,
      error: 'Too Many Requests',
      message: 'Client has sent too many requests',
      info: INFO_URL,
      retryAfter: 60_000,
      retryAfterLocalized: 'in 1 minute',
    });
  });
});
