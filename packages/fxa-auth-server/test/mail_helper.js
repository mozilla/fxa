/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/* eslint-disable no-console */

'use strict';
const { spawn } = require('child_process');
const { simpleParser } = require('mailparser');
// rai, a simplesmtp dependency, reads buffer.SlowBuffer, which Node 25 removed.
require('buffer').SlowBuffer ??= Buffer;
const simplesmtp = require('simplesmtp');
const Redis = require('ioredis');
const config = require('../config').default.getProperties();
const { RECOVERY_PHONE_REDIS_PREFIX } = require('@fxa/accounts/recovery-phone');
const { findRecoveryPhoneCode } = require('./recovery-phone-code');

const TEMPLATES_WITH_NO_CODE = new Set(['passwordResetEmail']);

// Set MAIL_HELPER_COPY_CODES=1 to copy each code to the local clipboard as it
// arrives. Off by default. See "Local emails and codes" in the README.
const COPY_CODES = process.env.MAIL_HELPER_COPY_CODES === '1';
const CLIPBOARD_COMMAND = {
  darwin: ['pbcopy'],
  linux: ['xclip', ['-selection', 'clipboard']],
  win32: ['clip'],
}[process.platform];

function clipboardStatus() {
  if (!COPY_CODES) {
    return 'Clipboard copy: disabled (set MAIL_HELPER_COPY_CODES=1 to enable)';
  }
  if (!CLIPBOARD_COMMAND) {
    return `Clipboard copy: unavailable (no clipboard tool known for ${process.platform})`;
  }
  return `Clipboard copy: enabled (${CLIPBOARD_COMMAND[0]})`;
}

// Copies whatever the mail helper just logged — a code, or the verification
// link for the flows that send one instead.
function copyToClipboard(value) {
  if (!COPY_CODES || !value || !CLIPBOARD_COMMAND) {
    return;
  }
  const [command, args = []] = CLIPBOARD_COMMAND;
  try {
    const proc = spawn(command, args, { stdio: ['pipe', 'ignore', 'ignore'] });
    // A missing clipboard binary shouldn't take the mail helper down with it.
    proc.on('error', () => {});
    proc.stdin.on('error', () => {});
    proc.stdin.end(String(value));
  } catch (err) {
    // Ignore errors
  }
}

// SMS polling
const redis = new Redis(config.redis);
const usersLastSms = {};
async function printMatchingKeys(startUp = false) {
  const redisKeyPattern = `${RECOVERY_PHONE_REDIS_PREFIX}:*`;
  try {
    if (redis.status !== 'ready') {
      throw new Error('Redis connection is not ready');
    }

    const keys = await redis.keys(redisKeyPattern);

    for (const key of keys) {
      const value = await redis.get(key);
      let codeHash;
      try {
        codeHash = value && JSON.parse(value).codeHash;
      } catch (err) {
        // Skip a malformed record rather than abort the whole tick.
      }
      if (!codeHash) {
        continue;
      }

      const uid = key.split(':')[2];

      if (!usersLastSms[uid]) {
        usersLastSms[uid] = {};
      }

      // Check if this code was already printed for this user
      if (!usersLastSms[uid][codeHash]) {
        if (!startUp) {
          const code = findRecoveryPhoneCode(
            config.otp.hashKey,
            uid,
            codeHash,
            config.recoveryPhone.otp.digits
          );
          if (code) {
            console.log('\x1B[36mRecovery Phone Otp:', code, '\x1B[39m');
            copyToClipboard(code);
          }
        }
        usersLastSms[uid][codeHash] = true;
      }
    }
  } catch (error) {
    // Ignore errors
  } finally {
    // 1s delay seems reasonable
    setTimeout(printMatchingKeys, 1000);
  }
}

// SMTP half

const users = {};
let stored = Promise.resolve();

// Mailbox clients read the mailparser 0.x shape: string headers, a cc array.
function toLegacyShape(mail) {
  return {
    headers: Object.fromEntries(
      [...mail.headers].map(([key, value]) => [
        key,
        value.text ?? value.value ?? value,
      ])
    ),
    messageId: mail.messageId,
    subject: mail.subject,
    text: mail.text,
    html: mail.html || undefined,
    cc: mail.cc?.value,
  };
}

function emailName(emailAddress) {
  const utf8Address = Buffer.from(emailAddress, 'binary').toString('utf-8');
  return utf8Address.split('@')[0];
}

module.exports = (printLogs) => {
  printLogs = printLogs || process.env.MAIL_HELPER_LOGS;
  const console = printLogs
    ? global.console
    : {
        log() {},
        error() {},
      };
  return new Promise((resolve, reject) => {
    const smtp = simplesmtp.createSimpleServer(
      {
        SMTPBanner: 'FXATEST',
      },
      (req) => {
        // Parse now (req does not buffer); time out if the client drops.
        const parsed = Promise.race([
          simpleParser(req),
          new Promise((resolve, reject) =>
            setTimeout(reject, 5000, new Error('Mail parse timed out')).unref()
          ),
        ]);
        // The chain reports it; this stops an early unhandled rejection.
        parsed.catch(() => {});
        // Store in arrival order; accept after the store, so 250 = stored.
        stored = stored.then(async () => {
          const mail = toLegacyShape(await parsed);
          const link = mail.headers['x-link'];
          const rc = mail.headers['x-recovery-code'];
          const rul = mail.headers['x-report-signin-link'];
          const uc = mail.headers['x-unblock-code'];
          const vc = mail.headers['x-verify-code'];
          const vsc = mail.headers['x-verify-short-code'];
          const sc = mail.headers['x-signin-verify-code'];
          const rpc = mail.headers['x-password-forgot-otp'];
          const mfa = mail.headers['x-account-change-verify-code'];
          const plSignup = mail.headers['x-passwordless-signup-otp'];
          const plSignin = mail.headers['x-passwordless-signin-otp'];
          const template = mail.headers['x-template-name'];

          // Workaround because the email service wraps this header in `< >`.
          // See: https://github.com/mozilla/fxa-content-server/pull/6470#issuecomment-415224438
          // eslint-disable-next-line no-useless-escape
          const name = emailName(mail.headers.to.replace(/\<(.*?)\>/g, '$1'));

          if (vsc) {
            console.log('\x1B[34mSignin code', vsc, '\x1B[39m');
            copyToClipboard(vsc);
          } else if (vc) {
            console.log('\x1B[32m', link || vc, '\x1B[39m');
            copyToClipboard(link || vc);
          } else if (sc) {
            console.log('\x1B[32mToken code: ', sc, '\x1B[39m');
            copyToClipboard(sc);
          } else if (rc) {
            console.log('\x1B[34m', link || rc, '\x1B[39m');
            copyToClipboard(link || rc);
          } else if (uc) {
            console.log('\x1B[36mUnblock code:', uc, '\x1B[39m');
            console.log('\x1B[36mReport link:', rul, '\x1B[39m');
            copyToClipboard(uc);
          } else if (rpc) {
            console.log('\x1B[36mReset password Otp:', rpc, '\x1B[39m');
            copyToClipboard(rpc);
          } else if (mfa) {
            console.log('\x1B[36mMfa code:', mfa, '\x1B[39m');
            copyToClipboard(mfa);
          } else if (plSignup) {
            console.log(
              '\x1B[35mPasswordless signup code:',
              plSignup,
              '\x1B[39m'
            );
            copyToClipboard(plSignup);
          } else if (plSignin) {
            console.log(
              '\x1B[35mPasswordless signin code:',
              plSignin,
              '\x1B[39m'
            );
            copyToClipboard(plSignin);
          } else if (TEMPLATES_WITH_NO_CODE.has(template)) {
            console.log(`Notification email: ${template}`);
          } else {
            console.error('\x1B[31mNo verify code match\x1B[39m');
            console.error(mail);
          }

          if (users[name]) {
            users[name].push(mail);
          } else {
            users[name] = [mail];
          }

          if (mail.headers.cc) {
            // Support for CC headers
            const ccName = emailName(mail.headers.cc);

            if (users[ccName]) {
              users[ccName].push(mail);
            } else {
              users[ccName] = [mail];
            }
          }
          req.accept();
        });
        // Keep the chain alive when one mail fails to parse or store.
        stored = stored.catch((err) => {
          console.error('Failed to store mail', err);
          req.reject();
        });
      }
    );

    smtp.listen(config.smtp.port, (err) => {
      if (!err) {
        console.log(`Local SMTP server listening on port ${config.smtp.port}`);
      } else {
        console.log('Error starting SMTP server...');
        console.log(err.message);
      }
    });

    // HTTP half

    const hapi = require('@hapi/hapi');
    const api = new hapi.Server({
      host: config.smtp.api.host,
      port: config.smtp.api.port,
    });

    function loop(email, cb) {
      const mail = users[email];
      if (!mail) {
        return setTimeout(loop.bind(null, email, cb), 50);
      }
      cb(mail);
    }

    api.route([
      {
        method: 'GET',
        path: '/mail/{email}',
        handler: async function (request) {
          const emailLoop = function () {
            return new Promise((resolve) => {
              loop(decodeURIComponent(request.params.email), (emailData) => {
                resolve(emailData);
              });
            });
          };

          return emailLoop().then((emailData) => {
            return emailData;
          });
        },
      },
      {
        method: 'DELETE',
        path: '/mail/{email}',
        handler: async function (request) {
          delete users[decodeURIComponent(request.params.email)];
          return {};
        },
      },
    ]);

    api.start().then(() => {
      console.log('mail_helper started...');
      console.log(clipboardStatus());
      printMatchingKeys(true);
      return resolve({
        close() {
          return new Promise((resolve, reject) => {
            const numStops = 3;
            let stops = 0;
            const cb = () => {
              if (++stops >= numStops) {
                resolve();
              }
            };
            redis.quit(cb);
            smtp.server.end(cb);
            api.stop().then(cb);
          });
        },
      });
    });
  });
};

if (require.main === module) {
  module.exports(true);
}
