/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Request, ResponseToolkit } from '@hapi/hapi';
import { AppError } from '@fxa/accounts/errors';
import { ConfigType } from '../../../config/index';
import * as jwt from 'jsonwebtoken';
import { StatsD } from 'hot-shots';
import { makePostLookupGuard } from './verified-session-token';

export type Credentials = {
  data?: string | null;
  id?: string | null;
  authKey?: string | null;
  bundleKey?: string | null;
  uid?: string | null;
  lifetime?: string | null;
  createdAt?: string | null;
  uaBrowser?: string | null;
  uaBrowserVersion?: string | null;
  uaOS?: string | null;
  uaOSVersion?: string | null;
  uaDeviceType?: string | null;
  uaFormFactor?: string | null;
  lastAccessTime?: string | null;
  deviceId?: string | null;
  deviceName?: string | null;
  deviceType?: string | null;
  deviceCreatedAt?: string | null;
  callbackURL?: string | null;
  callbackPublicKey?: string | null;
  callbackAuthKey?: string | null;
  callbackIsExpired?: string | null;
  email?: string | null;
  emailCode?: string | null;
  emailVerified?: string | null;
  verifierSetAt?: string | null;
  profileChangedAt?: string | null;
  keysChangedAt?: string | null;
  authAt?: string | null;
  locale?: string | null;
  mustVerify?: string | null;
  tokenVerificationId?: string | null;
  tokenVerified?: boolean | null;
  verificationMethod?: string | null;
  verificationMethodValue?: string | null;
  verifiedAt?: string | null;
  metricsOptOutAt?: string | null;
  providerId?: string | null;
  scope?: string[];
  authenticatorAssuranceLevel: number;
};

export interface VerifiedSessionTokenStrategyDb {
  totpToken(uid: string): Promise<{
    verified?: boolean;
    enabled?: boolean;
  }>;
}

export const strategy = (
  config: ConfigType,
  getCredentialsFunc: (sessionTokenId: string) => Credentials,
  db: VerifiedSessionTokenStrategyDb,
  statsd: StatsD
) => {
  const postLookupGuard = makePostLookupGuard(db, config, statsd);

  return () => ({
    async authenticate(req: Request, h: ResponseToolkit) {
      const auth = req.headers.authorization;

      // Make sure auth header is at least semi valid.
      if (!auth || auth.indexOf('Bearer') !== 0) {
        throw AppError.invalidMfaToken();
      }

      // Extract jwt value
      const token = auth.split(' ')[1];
      if (!token) {
        throw AppError.invalidMfaToken();
      }

      // Verify and decode the jwt. `algorithms` is the verify-side option;
      // `algorithm`/`expiresIn` are sign-side and ignored by jwt.verify.
      // Pinning HS256 keeps the token's own `alg` header from choosing.
      const key = config.mfa.jwt.secretKey;
      const opts: jwt.VerifyOptions = {
        algorithms: ['HS256'],
        audience: config.mfa.jwt.audience,
        issuer: config.mfa.jwt.issuer,
      };

      let decoded;
      try {
        decoded = jwt.verify(token, key, opts) as {
          sub?: string;
          scope?: string[];
        };
      } catch (err) {
        throw AppError.invalidMfaToken();
      }

      // Ensure required state
      if (
        decoded.sub == null ||
        decoded.scope == null ||
        decoded.stid == null
      ) {
        statsd?.increment('mfa.invalid_mfa_token.bad_state');
        throw AppError.invalidMfaToken();
      }

      let sessionToken;
      try {
        sessionToken = await getCredentialsFunc(decoded.stid);
      } catch (err) {}

      if (!sessionToken) {
        statsd?.increment('mfa.invalid_mfa_token.bad_stid');
        throw AppError.invalidMfaToken();
      }

      if (sessionToken.uid == null || sessionToken.uid !== decoded.sub) {
        statsd?.increment('mfa.invalid_mfa_token.bad_sub');
        throw AppError.invalidMfaToken();
      }

      await postLookupGuard(req, sessionToken);

      // Decorate session token with scope
      sessionToken.scope = decoded.scope;
      // Undefined unless the token was minted from a passkey assertion.
      //
      // Follows the line above rather than Hapi's `artifacts`, which would keep
      // claims off the shared session instance at the cost of a second place to
      // look for them.
      sessionToken.cid = decoded.cid;

      // Finalize auth
      return h.authenticated({
        // Return actual session token instance!
        credentials: sessionToken,
      });
    },
  });
};
