/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { CachedServerMethod } from '@hapi/hapi';
import type { Scope, Span } from '@sentry/node';

// Hapi types these values as `unknown` and expects each app to declare its own
// shape. Joi route validation checks the values, so a permissive shape is enough.
declare module '@hapi/hapi' {
  interface ReqRefDefaults {
    AuthUser: string;
    AuthCredentialsExtra: Record<string, any>;
    Headers: Record<string, any>;
    Params: Record<string, any>;
    Payload: any;
    Query: Record<string, any>;
  }

  interface Request {
    sentryScope?: Scope;
  }

  interface RequestApplicationState {
    acceptLanguage?: string | null;
    clientAddress?: string;
    remoteAddressChain?: string[];
    sentry?: { transaction: Span };
  }

  interface ServerMethods {
    profileCache: {
      get: CachedServerMethod<(req: Request) => Promise<any>>;
      drop: (uid: string) => Promise<string[][]>;
    };
  }
}
