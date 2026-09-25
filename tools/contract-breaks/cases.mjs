// Seeded contract breaks. Each case is a self-consistent provider-side change
// (route schema + handler agree) that breaks the wire contract for consumers.
// `count` is how many times `find` must occur; the runner refuses otherwise.

const RP = 'packages/fxa-auth-server/lib/routes/recovery-phone.ts';
const SESSION = 'packages/fxa-auth-server/lib/routes/session.js';
const TOTP = 'packages/fxa-auth-server/lib/routes/totp.js';
const AC = 'packages/fxa-auth-server/lib/routes/attached-clients.js';
const DTO_SESSION = 'libs/accounts/dto/src/lib/session.dto.ts';
const DTO_ACCOUNT_STATUS = 'libs/accounts/dto/src/lib/account-status.dto.ts';
const DTO_AC = 'libs/accounts/dto/src/lib/attached-clients.dto.ts';
const DTO_RP = 'libs/accounts/dto/src/lib/recovery-phone.dto.ts';
const DTO_TOTP = 'libs/accounts/dto/src/lib/totp.dto.ts';
const ACCOUNT = 'packages/fxa-auth-server/lib/routes/account.ts';

const RP_EXISTS_RETURN = `      return await this.recoveryPhoneService.hasConfirmedMasked(uid, {
        keepFormatting,
      });`;

const AC_RETURN = `        return await factory.build(id, request.app.acceptLanguage);`;

export const cases = [
  {
    id: 'rp-get-rename-field',
    route: 'GET /recovery_phone',
    kind: 'response field renamed',
    edits: [
      {
        file: DTO_RP,
        find: '  nationalFormat: maskedPhoneNumber,\n});',
        replace: '  nationalNumber: maskedPhoneNumber,\n});',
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
        file: DTO_RP,
        find: '  exists: z.boolean(),\n  phoneNumber: maskedPhoneNumber,',
        replace:
          "  exists: z.enum(['yes', 'no']),\n  phoneNumber: maskedPhoneNumber,",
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
        file: DTO_RP,
        find: '  phoneNumber: e164PhoneNumber,',
        replace: '  number: e164PhoneNumber,',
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
        file: DTO_RP,
        find: '  phoneNumber: e164PhoneNumber,',
        replace:
          '  phoneNumber: e164PhoneNumber,\n  countryCode: z.string().length(2),',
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
        file: DTO_SESSION,
        find: '    sessionVerified: z.boolean(),',
        replace: '    isSessionVerified: z.boolean(),',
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
        file: DTO_SESSION,
        find: '    sessionVerificationMeetsMinimumAAL: z.boolean(),',
        replace: '    meetsMinimumAAL: z.boolean(),',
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
        file: DTO_SESSION,
        find: '    /** @deprecated Use `accountEmailVerified && sessionVerified`. */\n    verified: z.boolean(),\n',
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
        file: DTO_TOTP,
        find: '  verified: z.boolean(),',
        replace: '  enabled: z.boolean(),',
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
    id: 'account-status-rename-exists',
    route: 'GET /account/status',
    kind: 'response field renamed',
    edits: [
      {
        file: DTO_ACCOUNT_STATUS,
        find: '  exists: z.boolean(),',
        replace: '  found: z.boolean(),',
      },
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
        file: DTO_AC,
        find: '  lastAccessTime: z.number().min(0).nullable(),',
        replace: '  lastAccessedAt: z.number().min(0).nullable(),',
      },
      {
        file: AC,
        find: AC_RETURN,
        replace: `        const clients = await factory.build(id, request.app.acceptLanguage);
        return clients.map(({ lastAccessTime, ...c }) => ({
          ...c,
          lastAccessedAt: lastAccessTime,
        }));`,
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
        file: DTO_AC,
        find: '  location: deviceLocation.optional(),\n',
        replace: '',
      },
      {
        file: AC,
        find: AC_RETURN,
        replace: `        const clients = await factory.build(id, request.app.acceptLanguage);
        return clients.map(({ location, ...c }) => c);`,
      },
    ],
    integration: ['test/remote/attached_clients_tests.in.spec.ts'],
    consumerGrep: 'attachedClients',
  },
];
