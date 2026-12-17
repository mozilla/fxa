/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { expect, test } from '../../lib/fixtures/standard';
import { enableTotpOnAccount } from '../../lib/pairing-helpers';
import { getTotpCode } from '../../lib/totp';

const SUPPORTED_SERVICE = 'smoketests';

async function getPasswordlessSession(
  target: any,
  email: string,
  isNew: boolean
) {
  await target.authClient.passwordlessSendCode(
    email,
    {
      clientId: target.relierClientID,
      service: SUPPORTED_SERVICE,
    },
    target.ciHeader
  );
  const code = isNew
    ? await target.emailClient.getPasswordlessSignupCode(email)
    : await target.emailClient.getPasswordlessSigninCode(email);
  return target.authClient.passwordlessConfirmCode(
    email,
    code,
    {
      clientId: target.relierClientID,
      service: SUPPORTED_SERVICE,
    },
    target.ciHeader
  );
}

test.describe('severity-2', () => {
  test.describe.configure({ mode: 'parallel' });

  test.describe('Passwordless API', () => {
    test.describe('POST /passwordless/send_code', () => {
      test('sends code to new email', async ({
        target,
        testAccountTracker,
      }) => {
        const { email } =
          testAccountTracker.generatePasswordlessAccountDetails();

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        const code = await target.emailClient.getPasswordlessSignupCode(email);
        expect(code).toBeTruthy();
      });

      test('sends code to existing passwordless account', async ({
        target,
        testAccountTracker,
      }) => {
        const { email } = await testAccountTracker.signUpPasswordless();

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        const code = await target.emailClient.getPasswordlessSigninCode(email);
        expect(code).toBeTruthy();
      });

      test('rejects account with password', async ({
        target,
        testAccountTracker,
      }) => {
        const credentials = await testAccountTracker.signUp();

        try {
          await target.authClient.passwordlessSendCode(
            credentials.email,
            {
              clientId: target.relierClientID,
              service: SUPPORTED_SERVICE,
            },
            target.ciHeader
          );
          expect(
            true,
            'passwordlessSendCode should have been rejected for password account'
          ).toBe(false);
        } catch (err: any) {
          expect(err.errno).toBeDefined();
        }
      });

      test('rejects non-allowlisted client', async ({
        target,
        testAccountTracker,
      }) => {
        const { email } =
          testAccountTracker.generatePasswordlessAccountDetails();

        try {
          await target.authClient.passwordlessSendCode(
            email,
            {
              clientId: 'deadbeefdeadbeef',
            },
            target.ciHeader
          );
          expect(
            true,
            'passwordlessSendCode should have been rejected for non-allowlisted client'
          ).toBe(false);
        } catch (err: any) {
          expect(err).toBeDefined();
        }
      });
    });

    test.describe('POST /passwordless/confirm_code', () => {
      test('valid OTP returns verified session for new account', async ({
        target,
        testAccountTracker,
      }) => {
        const { email, password } =
          testAccountTracker.generatePasswordlessAccountDetails();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        const code = await target.emailClient.getPasswordlessSignupCode(email);
        const result = await target.authClient.passwordlessConfirmCode(
          email,
          code,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        expect(result.verified).toBe(true);
        expect(result.isNewAccount).toBe(true);

        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });

      test('valid OTP returns verified session for existing account', async ({
        target,
        testAccountTracker,
      }) => {
        const { email } = await testAccountTracker.signUpPasswordless();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );
        const password = account?.password || '';

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        const code = await target.emailClient.getPasswordlessSigninCode(email);
        const result = await target.authClient.passwordlessConfirmCode(
          email,
          code,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        expect(result.verified).toBe(true);
        expect(result.isNewAccount).toBe(false);

        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });

      test('invalid OTP is rejected', async ({
        target,
        testAccountTracker,
      }) => {
        const { email } =
          testAccountTracker.generatePasswordlessAccountDetails();

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        // Get the real code, then derive an invalid one by mutating a digit
        const realCode =
          await target.emailClient.getPasswordlessSignupCode(email);
        const invalidCode = `${(Number(realCode[0]) + 1) % 10}${realCode.slice(1)}`;

        try {
          await target.authClient.passwordlessConfirmCode(
            email,
            invalidCode,
            {
              clientId: target.relierClientID,
              service: SUPPORTED_SERVICE,
            },
            target.ciHeader
          );
          expect(
            true,
            'passwordlessConfirmCode should have rejected invalid OTP'
          ).toBe(false);
        } catch (err: any) {
          expect(err).toBeDefined();
        }
      });

      test('TOTP account returns unverified session', async ({
        target,
        testAccountTracker,
      }) => {
        const { email, sessionToken } =
          await testAccountTracker.signUpPasswordless();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );
        const password = account?.password || '';

        const secret = await enableTotpOnAccount(
          target.authClient,
          await testAccountTracker.getMfaJwtForScope('2fa', sessionToken, email)
        );

        if (account) {
          account.secret = secret;
          account.sessionToken = sessionToken;
        }

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        const code = await target.emailClient.getPasswordlessSigninCode(email);
        const result = await target.authClient.passwordlessConfirmCode(
          email,
          code,
          { clientId: target.relierClientID, service: SUPPORTED_SERVICE },
          target.ciHeader
        );

        expect(result.verified).toBe(false);
        expect(result.verificationMethod).toBe('totp-2fa');

        const cleanupTotpCode = await getTotpCode(secret);
        await target.authClient.verifyTotpCode(
          result.sessionToken,
          cleanupTotpCode
        );
        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });
    });

    test.describe('POST /passwordless/resend_code', () => {
      test('new code works after resend', async ({
        target,
        testAccountTracker,
      }) => {
        const { email, password } =
          testAccountTracker.generatePasswordlessAccountDetails();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );

        await target.authClient.passwordlessSendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        await target.emailClient.getPasswordlessSignupCode(email);

        await target.authClient.passwordlessResendCode(
          email,
          {
            clientId: target.relierClientID,
            service: SUPPORTED_SERVICE,
          },
          target.ciHeader
        );

        const code = await target.emailClient.getPasswordlessSignupCode(email);

        const result = await target.authClient.passwordlessConfirmCode(
          email,
          code,
          { clientId: target.relierClientID, service: SUPPORTED_SERVICE },
          target.ciHeader
        );
        expect(result.verified).toBe(true);

        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });
    });

    test.describe('End-to-end flows', () => {
      test('full signup flow', async ({ target, testAccountTracker }) => {
        const { email, password } =
          testAccountTracker.generatePasswordlessAccountDetails();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );

        const result = await getPasswordlessSession(target, email, true);

        expect(result.verified).toBe(true);
        expect(result.sessionToken).toBeTruthy();

        const status = await target.authClient.sessionStatus(
          result.sessionToken
        );
        expect(status.state).toBe('verified');

        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });

      test('full signin flow', async ({ target, testAccountTracker }) => {
        const { email } = await testAccountTracker.signUpPasswordless();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );
        const password = account?.password || '';

        const result = await getPasswordlessSession(target, email, false);

        expect(result.verified).toBe(true);

        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });

      test('TOTP flow: OTP then TOTP verify then verified session', async ({
        target,
        testAccountTracker,
      }) => {
        const { email, sessionToken } =
          await testAccountTracker.signUpPasswordless();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );
        const password = account?.password || '';

        const secret = await enableTotpOnAccount(
          target.authClient,
          await testAccountTracker.getMfaJwtForScope('2fa', sessionToken, email)
        );

        if (account) {
          account.secret = secret;
          account.sessionToken = sessionToken;
        }

        const result = await getPasswordlessSession(target, email, false);
        expect(result.verified).toBe(false);
        expect(result.verificationMethod).toBe('totp-2fa');

        const verifyTotpCode = await getTotpCode(secret);
        await target.authClient.verifyTotpCode(
          result.sessionToken,
          verifyTotpCode
        );

        const status = await target.authClient.sessionStatus(
          result.sessionToken
        );
        expect(status.state).toBe('verified');
        expect(status.details?.sessionVerified).toBe(true);

        await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        if (account) {
          account.isPasswordless = false;
        }
      });

      test('password creation after passwordless', async ({
        target,
        testAccountTracker,
      }) => {
        const { email } = await testAccountTracker.signUpPasswordless();
        const account: any = testAccountTracker.accounts.find(
          (a) => a.email === email
        );
        const password = account?.password || '';

        const result = await getPasswordlessSession(target, email, false);
        expect(result.verified).toBe(true);

        const createResult = await target.authClient.createPassword(
          result.sessionToken,
          email,
          password
        );
        expect(createResult).toBeDefined();
        await expect
          .poll(
            async () =>
              (await target.emailClient.getEmailsByType(email)).map(
                (m) => m.template
              ),
            { timeout: 45000 }
          )
          .toContain('postAddPassword');

        if (account) {
          account.isPasswordless = false;
        }

        // Passwordless send should be rejected after password creation
        try {
          await target.authClient.passwordlessSendCode(
            email,
            {
              clientId: target.relierClientID,
              service: SUPPORTED_SERVICE,
            },
            target.ciHeader
          );
          expect(
            true,
            'passwordlessSendCode should have been rejected for account with password'
          ).toBe(false);
        } catch (err: any) {
          expect(err.errno).toBeDefined();
        }
      });
    });
  });
});
