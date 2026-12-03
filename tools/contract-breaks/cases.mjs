/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Seeded contract breaks. Each case is a self-consistent provider-side change
// (Joi schema + handler agree) that breaks the wire contract for consumers.
// `count` is how many times `find` must occur; the runner refuses otherwise.

const RP = 'packages/fxa-auth-server/lib/routes/recovery-phone.ts';
const SESSION = 'packages/fxa-auth-server/lib/routes/session.js';
const TOTP = 'packages/fxa-auth-server/lib/routes/totp.js';
const AC = 'packages/fxa-auth-server/lib/routes/attached-clients.js';
const ACCOUNT = 'packages/fxa-auth-server/lib/routes/account.ts';

const RP_EXISTS_RETURN = `      return await this.recoveryPhoneService.hasConfirmedMasked(uid, {
        keepFormatting,
      });`;

// Matches both POST /recovery_phone/create and POST /mfa/recovery_phone/create.
const RP_CREATE_PAYLOAD =
  '            phoneNumber: isA.string().regex(E164_NUMBER).required(),';

const AC_RETURN = `        return clients.map(
          ({ sessionTokenId: sessionTokenHandle, ...client }) => ({
            ...client,
            sessionTokenHandle,
          })
        );`;

export const cases = [
  {
    id: 'rp-get-rename-field',
    route: 'GET /recovery_phone',
    kind: 'response field renamed',
    edits: [
      {
        file: RP,
        find: '            nationalFormat: maskedPhoneNumber,\n          }),',
        replace:
          '            nationalNumber: maskedPhoneNumber,\n          }),',
      },
      {
        file: RP,
        find: RP_EXISTS_RETURN,
        replace: `      const { nationalFormat, ...rest } =
        await this.recoveryPhoneService.hasConfirmedMasked(uid, {
          keepFormatting,
        });
      return { ...rest, nationalNumber: nationalFormat };`,
      },
    ],
    integration: ['test/remote/recovery_phone.in.spec.ts'],
    consumerGrep: 'nationalFormat',
  },
  {
    id: 'rp-get-type-change',
    route: 'GET /recovery_phone',
    kind: 'response field type changed (boolean -> string)',
    edits: [
      {
        file: RP,
        find: '            exists: isA.boolean().required(),\n            phoneNumber: maskedPhoneNumber,',
        replace:
          "            exists: isA.string().valid('yes', 'no').required(),\n            phoneNumber: maskedPhoneNumber,",
      },
      {
        file: RP,
        find: RP_EXISTS_RETURN,
        replace: `      const result = await this.recoveryPhoneService.hasConfirmedMasked(uid, {
        keepFormatting,
      });
      return { ...result, exists: result.exists ? 'yes' : 'no' };`,
      },
    ],
    integration: ['test/remote/recovery_phone.in.spec.ts'],
    consumerGrep: 'recoveryPhone.*exists|exists.*recoveryPhone',
  },
  {
    id: 'rp-create-rename-payload',
    route: 'POST /recovery_phone/create',
    kind: 'request field renamed',
    edits: [
      {
        file: RP,
        find: RP_CREATE_PAYLOAD,
        replace:
          '            number: isA.string().regex(E164_NUMBER).required(),',
        count: 2,
      },
      {
        file: RP,
        find: `const { phoneNumber } = request.payload as unknown as {
      phoneNumber: string;
    };`,
        replace: `const { number: phoneNumber } = request.payload as unknown as {
      number: string;
    };`,
      },
    ],
    integration: ['test/remote/recovery_phone.in.spec.ts'],
    consumerGrep: 'addRecoveryPhone|recoveryPhoneCreate',
  },
  {
    id: 'rp-create-new-required',
    route: 'POST /recovery_phone/create',
    kind: 'new required request field',
    edits: [
      {
        file: RP,
        find: RP_CREATE_PAYLOAD,
        replace: `${RP_CREATE_PAYLOAD}\n            countryCode: isA.string().length(2).required(),`,
        count: 2,
      },
    ],
    integration: ['test/remote/recovery_phone.in.spec.ts'],
    consumerGrep: 'addRecoveryPhone|recoveryPhoneCreate',
  },
  {
    id: 'session-status-rename',
    route: 'GET /session/status',
    kind: 'nested response field renamed',
    edits: [
      {
        file: SESSION,
        find: '              sessionVerified: isA.boolean(),',
        replace: '              isSessionVerified: isA.boolean(),',
      },
      {
        file: SESSION,
        find: '            sessionVerified,\n            sessionVerificationMeetsMinimumAAL,\n            verified,',
        replace:
          '            isSessionVerified: sessionVerified,\n            sessionVerificationMeetsMinimumAAL,\n            verified,',
      },
    ],
    integration: ['test/remote/session_tests.in.spec.ts'],
    consumerGrep: 'sessionVerified',
  },
  {
    id: 'session-status-aal-rename',
    route: 'GET /session/status',
    kind: 'nested response field renamed',
    edits: [
      {
        file: SESSION,
        find: '              sessionVerificationMeetsMinimumAAL: isA.boolean(),',
        replace: '              meetsMinimumAAL: isA.boolean(),',
      },
      {
        file: SESSION,
        find: '            sessionVerificationMeetsMinimumAAL,\n            verified,',
        replace:
          '            meetsMinimumAAL: sessionVerificationMeetsMinimumAAL,\n            verified,',
      },
    ],
    integration: ['test/remote/session_tests.in.spec.ts'],
    consumerGrep: 'sessionVerificationMeetsMinimumAAL',
  },
  {
    id: 'session-status-drop-deprecated',
    route: 'GET /session/status',
    kind: 'deprecated response field removed',
    edits: [
      {
        file: SESSION,
        find: '              verified: isA.boolean(), // Deprecated!\n',
        replace: '',
      },
      {
        file: SESSION,
        find: '            sessionVerificationMeetsMinimumAAL,\n            verified,\n',
        replace: '            sessionVerificationMeetsMinimumAAL,\n',
      },
    ],
    integration: ['test/remote/session_tests.in.spec.ts'],
    consumerGrep: 'sessionStatus',
  },
  {
    id: 'totp-exists-rename',
    route: 'GET /totp/exists',
    kind: 'response field renamed',
    edits: [
      {
        file: TOTP,
        find: '            exists: isA.boolean(),\n            verified: isA.boolean(),',
        replace:
          '            exists: isA.boolean(),\n            enabled: isA.boolean(),',
      },
      {
        file: TOTP,
        find: '            verified: !!token.verified,',
        replace: '            enabled: !!token.verified,',
      },
      {
        file: TOTP,
        find: '              exists: false,\n              verified: false,',
        replace: '              exists: false,\n              enabled: false,',
      },
    ],
    integration: ['test/remote/totp.in.spec.ts'],
    consumerGrep: 'checkTotpTokenExists|totp.*verified',
  },
  {
    // GET /account/status has no response schema on main, so only the handler changes.
    id: 'account-status-rename-exists',
    route: 'GET /account/status',
    kind: 'response field renamed',
    edits: [
      {
        file: ACCOUNT,
        find: '        return { exists: true };',
        replace: '        return { found: true };',
      },
      {
        file: ACCOUNT,
        find: '          return { exists: false };',
        replace: '          return { found: false };',
      },
      {
        file: ACCOUNT,
        find: '        exists: true,\n        locale: sessionToken.locale,',
        replace: '        found: true,\n        locale: sessionToken.locale,',
      },
    ],
    integration: ['test/remote/account_status.in.spec.ts'],
    consumerGrep: 'accountStatus\\b',
  },
  {
    id: 'attached-clients-rename',
    route: 'GET /account/attached_clients',
    kind: 'array item field renamed',
    edits: [
      {
        file: AC,
        find: '              lastAccessTime: isA.number().min(0).required().allow(null),',
        replace:
          '              lastAccessedAt: isA.number().min(0).required().allow(null),',
      },
      {
        file: AC,
        find: AC_RETURN,
        replace: `        return clients.map(
          ({ sessionTokenId: sessionTokenHandle, lastAccessTime, ...client }) => ({
            ...client,
            sessionTokenHandle,
            lastAccessedAt: lastAccessTime,
          })
        );`,
      },
    ],
    integration: ['test/remote/attached_clients_tests.in.spec.ts'],
    consumerGrep: 'lastAccessTime',
  },
  {
    id: 'attached-clients-drop-location',
    route: 'GET /account/attached_clients',
    kind: 'array item field removed',
    edits: [
      {
        file: AC,
        find: '              location: DEVICES_SCHEMA.location,\n',
        replace: '',
      },
      {
        file: AC,
        find: AC_RETURN,
        replace: `        return clients.map(
          ({ sessionTokenId: sessionTokenHandle, location, ...client }) => ({
            ...client,
            sessionTokenHandle,
          })
        );`,
      },
    ],
    integration: ['test/remote/attached_clients_tests.in.spec.ts'],
    consumerGrep: 'attachedClients',
  },
];
