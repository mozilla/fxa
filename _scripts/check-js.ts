/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { execFileSync } from 'child_process';

// JavaScript files that may stay. A path that ends in "/" covers a folder.
const keep: Array<{ path: string; reason: string }> = [
  {
    path: '.yarn/',
    reason: 'Third-party: the vendored Yarn release',
  },
  {
    path: 'libs/accounts/email-renderer/src/renderer/vendor/ejs.js',
    reason: 'Third-party: vendored EJS',
  },
  {
    path: 'packages/123done/static/components/',
    reason: 'Third-party: vendored browser libraries',
  },
  {
    path: 'packages/db-migrations/contentful/',
    reason: 'Published migrations',
  },
  {
    path: 'packages/fxa-auth-server/lib/senders/email.js',
    reason: 'Frozen file, listed in _scripts/check-frozen.ts',
  },
  {
    path: 'packages/db-migrations/bin/patcher.mjs',
    reason: 'Launcher at a deployment path, runs bin/patcher.ts',
  },
  {
    path: '_dev/pm2/infrastructure.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'apps/payments/api/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'apps/payments/next/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/123done/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-admin-panel/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-admin-server/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-auth-server/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-channel-server/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-content-server/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-event-broker/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-profile-server/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-react/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-settings/pm2.config.js',
    reason: 'pm2 7 loads only js, cjs, mjs, json and yaml config files',
  },
  {
    path: 'packages/fxa-content-server/server/bin/fxa-content-server.js',
    reason: 'Launcher at a deployment path, runs the compiled server',
  },
  {
    path: 'jest.preset.js',
    reason: 'Jest 30 loads presets only as json, js, cjs or mjs',
  },
  {
    path: 'apps/payments/next/Gruntfile.js',
    reason:
      'Loader for the TypeScript file, Grunt 1.6 loads only js, cjs and coffee',
  },
  {
    path: 'libs/accounts/email-renderer/gruntfile.js',
    reason:
      'Loader for the TypeScript file, Grunt 1.6 loads only js, cjs and coffee',
  },
  {
    path: 'packages/fxa-react/Gruntfile.js',
    reason:
      'Loader for the TypeScript file, Grunt 1.6 loads only js, cjs and coffee',
  },
  {
    path: 'packages/fxa-settings/Gruntfile.js',
    reason:
      'Loader for the TypeScript file, Grunt 1.6 loads only js, cjs and coffee',
  },
];

// JavaScript files that still need to become TypeScript.
const pending: string[] = [
  'packages/fxa-auth-server/.storybook/main.js',
  'packages/fxa-auth-server/.storybook/preview.js',
  'packages/fxa-auth-server/Gruntfile.js',
  'packages/fxa-auth-server/bin/email_notifications.js',
  'packages/fxa-auth-server/bin/key_server.js',
  'packages/fxa-auth-server/bin/profile_server_messaging.js',
  'packages/fxa-auth-server/config/popular-email-domains.js',
  'packages/fxa-auth-server/config/supportedLanguages.js',
  'packages/fxa-auth-server/grunttasks/copyright.js',
  'packages/fxa-auth-server/grunttasks/eslint.js',
  'packages/fxa-auth-server/grunttasks/ftl.js',
  'packages/fxa-auth-server/jest.config.js',
  'packages/fxa-auth-server/jest.setup-mock-db-connections.js',
  'packages/fxa-auth-server/jest.setup-resolve.js',
  'packages/fxa-auth-server/jest.setup.js',
  'packages/fxa-auth-server/lib/authMethods.js',
  'packages/fxa-auth-server/lib/bounces.js',
  'packages/fxa-auth-server/lib/cad-reminders.js',
  'packages/fxa-auth-server/lib/crypto/butil.js',
  'packages/fxa-auth-server/lib/crypto/hkdf.js',
  'packages/fxa-auth-server/lib/crypto/password.js',
  'packages/fxa-auth-server/lib/crypto/pbkdf2.js',
  'packages/fxa-auth-server/lib/crypto/random.js',
  'packages/fxa-auth-server/lib/crypto/scrypt.js',
  'packages/fxa-auth-server/lib/customs.js',
  'packages/fxa-auth-server/lib/devices.js',
  'packages/fxa-auth-server/lib/email/delivery.js',
  'packages/fxa-auth-server/lib/email/notifications.js',
  'packages/fxa-auth-server/lib/email/utils/helpers.js',
  'packages/fxa-auth-server/lib/features.js',
  'packages/fxa-auth-server/lib/geodb.js',
  'packages/fxa-auth-server/lib/log.js',
  'packages/fxa-auth-server/lib/metrics/amplitude.js',
  'packages/fxa-auth-server/lib/metrics/context.js',
  'packages/fxa-auth-server/lib/metrics/events.js',
  'packages/fxa-auth-server/lib/monitoring.js',
  'packages/fxa-auth-server/lib/noop-statsd.js',
  'packages/fxa-auth-server/lib/notifier.js',
  'packages/fxa-auth-server/lib/oauth/assertion.js',
  'packages/fxa-auth-server/lib/oauth/auth_client_management.js',
  'packages/fxa-auth-server/lib/oauth/authorized_clients.js',
  'packages/fxa-auth-server/lib/oauth/client.js',
  'packages/fxa-auth-server/lib/oauth/db/accessToken.js',
  'packages/fxa-auth-server/lib/oauth/db/index.js',
  'packages/fxa-auth-server/lib/oauth/db/mysql/index.js',
  'packages/fxa-auth-server/lib/oauth/db/redis.js',
  'packages/fxa-auth-server/lib/oauth/db/refreshTokenMetadata.js',
  'packages/fxa-auth-server/lib/oauth/grant.js',
  'packages/fxa-auth-server/lib/oauth/jwt.js',
  'packages/fxa-auth-server/lib/oauth/jwt_access_token.js',
  'packages/fxa-auth-server/lib/oauth/jwt_id_token.js',
  'packages/fxa-auth-server/lib/oauth/jwt_sub.js',
  'packages/fxa-auth-server/lib/oauth/token.js',
  'packages/fxa-auth-server/lib/oauth/unique.js',
  'packages/fxa-auth-server/lib/oauth/util.js',
  'packages/fxa-auth-server/lib/oauth/validators.js',
  'packages/fxa-auth-server/lib/profile/updates.js',
  'packages/fxa-auth-server/lib/push.js',
  'packages/fxa-auth-server/lib/redis.js',
  'packages/fxa-auth-server/lib/routes/attached-clients.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/auth-oauth.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/bearer-fxa-token.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/hawk-fxa-token.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/pubsub.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/refresh-token.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/shared-secret.js',
  'packages/fxa-auth-server/lib/routes/auth-schemes/verified-session-token.js',
  'packages/fxa-auth-server/lib/routes/defaults.js',
  'packages/fxa-auth-server/lib/routes/devices-and-sessions.js',
  'packages/fxa-auth-server/lib/routes/emails.js',
  'packages/fxa-auth-server/lib/routes/idp.js',
  'packages/fxa-auth-server/lib/routes/index.js',
  'packages/fxa-auth-server/lib/routes/newsletters.js',
  'packages/fxa-auth-server/lib/routes/oauth/authorization.js',
  'packages/fxa-auth-server/lib/routes/oauth/client/get.js',
  'packages/fxa-auth-server/lib/routes/oauth/destroy.js',
  'packages/fxa-auth-server/lib/routes/oauth/id_token_verify.js',
  'packages/fxa-auth-server/lib/routes/oauth/index.js',
  'packages/fxa-auth-server/lib/routes/oauth/introspect.js',
  'packages/fxa-auth-server/lib/routes/oauth/jwks.js',
  'packages/fxa-auth-server/lib/routes/oauth/key_data.js',
  'packages/fxa-auth-server/lib/routes/oauth/token.js',
  'packages/fxa-auth-server/lib/routes/oauth/verify.js',
  'packages/fxa-auth-server/lib/routes/recovery-codes.js',
  'packages/fxa-auth-server/lib/routes/recovery-key.js',
  'packages/fxa-auth-server/lib/routes/security-events.js',
  'packages/fxa-auth-server/lib/routes/session.js',
  'packages/fxa-auth-server/lib/routes/totp.js',
  'packages/fxa-auth-server/lib/routes/unblock-codes.js',
  'packages/fxa-auth-server/lib/routes/util.js',
  'packages/fxa-auth-server/lib/routes/utils/clients.js',
  'packages/fxa-auth-server/lib/routes/utils/email.js',
  'packages/fxa-auth-server/lib/routes/utils/oauth.js',
  'packages/fxa-auth-server/lib/routes/utils/request_helper.js',
  'packages/fxa-auth-server/lib/routes/utils/session-token-handle.js',
  'packages/fxa-auth-server/lib/routes/utils/signin.js',
  'packages/fxa-auth-server/lib/routes/utils/signup.js',
  'packages/fxa-auth-server/lib/routes/validators.js',
  'packages/fxa-auth-server/lib/senders/index.js',
  'packages/fxa-auth-server/lib/senders/oauth_client_info.js',
  'packages/fxa-auth-server/lib/sentry.js',
  'packages/fxa-auth-server/lib/server.js',
  'packages/fxa-auth-server/lib/serverJWT.js',
  'packages/fxa-auth-server/lib/sqs.js',
  'packages/fxa-auth-server/lib/subscription-account-reminders.js',
  'packages/fxa-auth-server/lib/tokens/account_reset_token.js',
  'packages/fxa-auth-server/lib/tokens/bundle.js',
  'packages/fxa-auth-server/lib/tokens/index.js',
  'packages/fxa-auth-server/lib/tokens/key_fetch_token.js',
  'packages/fxa-auth-server/lib/tokens/password_change_token.js',
  'packages/fxa-auth-server/lib/tokens/password_forgot_token.js',
  'packages/fxa-auth-server/lib/tokens/session_token.js',
  'packages/fxa-auth-server/lib/tokens/token.js',
  'packages/fxa-auth-server/lib/verification-reminders.js',
  'packages/fxa-auth-server/lib/version.js',
  'packages/fxa-auth-server/scripts/activate-new-signing-key.js',
  'packages/fxa-auth-server/scripts/bulk-mailer.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/index.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/nodemailer-mocks/nodemailer-mock.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/nodemailer-mocks/stream-output-mock.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/nodemailer-mocks/write-to-disk-mock.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/normalize-user-records.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/read-user-records.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/send-email-batch.js',
  'packages/fxa-auth-server/scripts/bulk-mailer/send-email-batches.js',
  'packages/fxa-auth-server/scripts/check-users.js',
  'packages/fxa-auth-server/scripts/clean-up-old-ci-stripe-customers.js',
  'packages/fxa-auth-server/scripts/cleanup-secondary-emails.mjs',
  'packages/fxa-auth-server/scripts/dump-users.js',
  'packages/fxa-auth-server/scripts/dump-users/index.js',
  'packages/fxa-auth-server/scripts/e2e-email/index.js',
  'packages/fxa-auth-server/scripts/e2e-email/localeQuirks.js',
  'packages/fxa-auth-server/scripts/e2e-email/validate-email.js',
  'packages/fxa-auth-server/scripts/find-stripe-sync-issues.js',
  'packages/fxa-auth-server/scripts/gen_keys.js',
  'packages/fxa-auth-server/scripts/gen_vapid_keys.js',
  'packages/fxa-auth-server/scripts/generate-client-for-ops.js',
  'packages/fxa-auth-server/scripts/google-events-cli.js',
  'packages/fxa-auth-server/scripts/must-reset.js',
  'packages/fxa-auth-server/scripts/must-reset/index.js',
  'packages/fxa-auth-server/scripts/oauth_gen_keys.js',
  'packages/fxa-auth-server/scripts/prepare-new-signing-key.js',
  'packages/fxa-auth-server/scripts/retire-old-signing-key.js',
  'packages/fxa-auth-server/scripts/rpm-version.js',
  'packages/fxa-auth-server/scripts/template-version-bump.js',
  'packages/fxa-auth-server/scripts/verification-reminders.js',
  'packages/fxa-auth-server/scripts/write-emails-to-disk.js',
  'packages/fxa-auth-server/test/client/api.js',
  'packages/fxa-auth-server/test/client/index.js',
  'packages/fxa-auth-server/test/jest.debug-timeout.js',
  'packages/fxa-auth-server/test/known-ip-location.js',
  'packages/fxa-auth-server/test/local/payments/util.js',
  'packages/fxa-auth-server/test/mail_helper.js',
  'packages/fxa-auth-server/test/mock-idp/server.js',
  'packages/fxa-auth-server/test/mocks.js',
  'packages/fxa-auth-server/test/recovery-phone-code.js',
  'packages/fxa-auth-server/test/routes_helpers.js',
  'packages/fxa-profile-server/bin/_static.js',
  'packages/fxa-profile-server/bin/server.js',
  'packages/fxa-profile-server/bin/worker.js',
  'packages/fxa-profile-server/lib/batch.js',
  'packages/fxa-profile-server/lib/compute/image-cc.js',
  'packages/fxa-profile-server/lib/compute/index.js',
  'packages/fxa-profile-server/lib/config.js',
  'packages/fxa-profile-server/lib/db/index.js',
  'packages/fxa-profile-server/lib/db/memory.js',
  'packages/fxa-profile-server/lib/db/mysql/index.js',
  'packages/fxa-profile-server/lib/env.js',
  'packages/fxa-profile-server/lib/error.js',
  'packages/fxa-profile-server/lib/events.js',
  'packages/fxa-profile-server/lib/img-workers.js',
  'packages/fxa-profile-server/lib/img/aws.js',
  'packages/fxa-profile-server/lib/img/index.js',
  'packages/fxa-profile-server/lib/img/local.js',
  'packages/fxa-profile-server/lib/logging/index.js',
  'packages/fxa-profile-server/lib/logging/summary.js',
  'packages/fxa-profile-server/lib/monitoring.js',
  'packages/fxa-profile-server/lib/pool.js',
  'packages/fxa-profile-server/lib/profileCache.js',
  'packages/fxa-profile-server/lib/routes/_core_profile.js',
  'packages/fxa-profile-server/lib/routes/avatar/_shared.js',
  'packages/fxa-profile-server/lib/routes/avatar/default.js',
  'packages/fxa-profile-server/lib/routes/avatar/delete.js',
  'packages/fxa-profile-server/lib/routes/avatar/get.js',
  'packages/fxa-profile-server/lib/routes/avatar/upload.js',
  'packages/fxa-profile-server/lib/routes/cache/delete.js',
  'packages/fxa-profile-server/lib/routes/display_name/get.js',
  'packages/fxa-profile-server/lib/routes/display_name/post-from-auth-server.js',
  'packages/fxa-profile-server/lib/routes/display_name/post.js',
  'packages/fxa-profile-server/lib/routes/email.js',
  'packages/fxa-profile-server/lib/routes/heartbeat.js',
  'packages/fxa-profile-server/lib/routes/lbheartbeat.js',
  'packages/fxa-profile-server/lib/routes/profile.js',
  'packages/fxa-profile-server/lib/routes/root.js',
  'packages/fxa-profile-server/lib/routes/subscriptions.js',
  'packages/fxa-profile-server/lib/routes/uid.js',
  'packages/fxa-profile-server/lib/routing.js',
  'packages/fxa-profile-server/lib/server/_static.js',
  'packages/fxa-profile-server/lib/server/index.js',
  'packages/fxa-profile-server/lib/server/web.js',
  'packages/fxa-profile-server/lib/server/worker.js',
  'packages/fxa-profile-server/lib/sink.js',
  'packages/fxa-profile-server/lib/sqs.js',
  'packages/fxa-profile-server/lib/subscriptions.js',
  'packages/fxa-profile-server/lib/updates-queue.js',
  'packages/fxa-profile-server/lib/validate.js',
  'packages/fxa-profile-server/scripts/rpm-version.js',
  'packages/fxa-profile-server/scripts/run_dev.js',
  'packages/fxa-profile-server/test/lib/mock.js',
  'packages/fxa-profile-server/test/lib/server.js',
  'packages/fxa-profile-server/test/lib/static.js',
  'packages/fxa-profile-server/test/lib/util.js',
  'packages/fxa-profile-server/test/load/avatar/avatar.js',
  'packages/fxa-profile-server/test/load/avatar/load.js',
];

const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' })
  .split('\n')
  .filter((file) => /\.(js|jsx|mjs|cjs)$/.test(file));

const covers = (path: string, file: string) =>
  path.endsWith('/') ? file.startsWith(path) : file === path;

const allowed = [...keep.map(({ path }) => path), ...pending];
const unexpected = tracked.filter(
  (file) => !allowed.some((path) => covers(path, file))
);
const stale = allowed.filter(
  (path) => !tracked.some((file) => covers(path, file))
);

for (const { path, reason } of keep) {
  const count = tracked.filter((file) => covers(path, file)).length;
  console.log(`keep ${path} (${count}): ${reason}`);
}
console.log(
  `${tracked.length} JavaScript files tracked, ${pending.length} still to convert`
);

if (unexpected.length || stale.length) {
  unexpected.forEach((file) =>
    console.error(`Not on the keep-list, write it in TypeScript: ${file}`)
  );
  stale.forEach((path) =>
    console.error(`On the list but not tracked, remove the entry: ${path}`)
  );
  process.exit(1);
}
