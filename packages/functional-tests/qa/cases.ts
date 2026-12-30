/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * The TestRail end-to-end cases for FxA, and what checks each one.
 * `playwright`: a test in `files` has the tag `@C<id>`.
 * `component`: a unit test in `files` covers the case.
 * `manual`: a person or a device run checks it at `runsOn`; `files` are related tests.
 */
type Automated = {
  id: number;
  title: string;
  check: 'playwright' | 'component';
  files: string[];
};

type Manual = {
  id: number;
  title: string;
  check: 'manual';
  runsOn: 'fxa-ios' | 'fxa-android' | 'desktop-firefox' | 'outside-site';
  files?: string[];
};

const TESTS = 'packages/functional-tests/tests';
const SETTINGS = 'packages/fxa-settings/src/components/Settings';

export const cases: (Automated | Manual)[] = [
  // Account and profile
  {
    id: 1819630,
    title: 'Take an account picture with the camera',
    check: 'playwright',
    files: [`${TESTS}/settings/avatar.spec.ts`],
  },
  {
    id: 1819631,
    title: 'Remove the account picture',
    check: 'playwright',
    files: [`${TESTS}/settings/avatar.spec.ts`],
  },
  {
    id: 1819487,
    title: 'Add a display name',
    check: 'playwright',
    files: [`${TESTS}/settings/displayName.spec.ts`],
  },
  {
    id: 1819507,
    title: 'Settings shows the primary email',
    check: 'playwright',
    files: [`${TESTS}/settings/changeEmail.spec.ts`],
  },
  {
    id: 1819518,
    title: 'Add and verify a secondary email',
    check: 'playwright',
    files: [`${TESTS}/settings/changeEmail.spec.ts`],
  },
  {
    id: 1819523,
    title: 'Remove a secondary email',
    check: 'playwright',
    files: [`${TESTS}/settings/changeEmail.spec.ts`],
  },
  {
    id: 1819058,
    title: 'Change the primary email with a second signed-in profile',
    check: 'playwright',
    files: [`${TESTS}/settings/changeEmail.spec.ts`],
  },
  {
    id: 1818989,
    title: 'Use Settings with only the keyboard',
    check: 'playwright',
    files: [`${TESTS}/settings/keyboard.spec.ts`],
  },

  // Password
  {
    id: 1819496,
    title: 'Password rules show as the user types',
    check: 'playwright',
    files: [`${TESTS}/settings/changePasswordValidation.spec.ts`],
  },
  {
    id: 1819504,
    title: 'Password change errors show',
    check: 'component',
    files: [`${SETTINGS}/PageChangePassword/index.test.tsx`],
  },
  {
    id: 1819505,
    title: 'Forgot password link',
    check: 'playwright',
    files: [
      `${TESTS}/settings/changePassword.spec.ts`,
      `${TESTS}/resetPassword/resetPassword.spec.ts`,
    ],
  },
  {
    id: 1819059,
    title: 'A password change emails the primary and the secondary address',
    check: 'playwright',
    files: [`${TESTS}/settings/changeEmail.spec.ts`],
  },

  // Account recovery key
  {
    id: 2234683,
    title: 'Create a recovery key with a storage hint',
    check: 'playwright',
    files: [`${TESTS}/settings/recoveryKey.spec.ts`],
  },
  {
    id: 2234685,
    title: 'Change the recovery key',
    check: 'playwright',
    files: [`${TESTS}/settings/recoveryKey.spec.ts`],
  },
  {
    id: 2234686,
    title: 'Remove the recovery key',
    check: 'playwright',
    files: [`${TESTS}/settings/recoveryKey.spec.ts`],
  },

  // Two-step authentication
  {
    id: 1819562,
    title: 'Turn on 2FA with the manual code (Android)',
    check: 'playwright',
    files: [`${TESTS}/settings/setup2faWithBackupCodes.spec.ts`],
  },
  {
    id: 1819064,
    title: 'Turn on 2FA with the manual code (Windows)',
    check: 'playwright',
    files: [`${TESTS}/settings/setup2faWithBackupCodes.spec.ts`],
  },
  {
    id: 1819566,
    title: 'Change the backup authentication codes',
    check: 'playwright',
    files: [`${TESTS}/settings/totpRecoveryCode.spec.ts`],
  },
  {
    id: 1819568,
    title: 'Turn off 2FA',
    check: 'playwright',
    files: [`${TESTS}/settings/setup2faWithBackupCodes.spec.ts`],
  },
  {
    id: 1819575,
    title: 'Sign in with 2FA',
    check: 'playwright',
    files: [
      `${TESTS}/settings/setup2faWithBackupCodes.spec.ts`,
      `${TESTS}/react-conversion/signinTotp.spec.ts`,
    ],
  },
  {
    id: 1819576,
    title: 'Sign in with a backup authentication code',
    check: 'playwright',
    files: [`${TESTS}/settings/totpRecoveryCode.spec.ts`],
  },
  {
    id: 3135114,
    title: 'Sign in with a recovery phone',
    check: 'playwright',
    files: [`${TESTS}/settings/recoveryPhone.spec.ts`],
  },

  // Connected services
  {
    id: 1819582,
    title: 'Connected Services section (Android)',
    check: 'component',
    files: [`${SETTINGS}/ConnectedServices/index.test.tsx`],
  },
  {
    id: 1819017,
    title: 'Connected Services section (Windows)',
    check: 'component',
    files: [`${SETTINGS}/ConnectedServices/index.test.tsx`],
  },
  {
    id: 1819585,
    title: 'Disconnect from Sync dialog',
    check: 'playwright',
    files: [
      `${TESTS}/signin/relyingParties.spec.ts`,
      `${SETTINGS}/ConnectedServices/index.test.tsx`,
    ],
  },
  {
    id: 1819589,
    title: 'Remove a connected service',
    check: 'playwright',
    files: [
      `${TESTS}/signin/relyingParties.spec.ts`,
      `${SETTINGS}/ConnectedServices/index.test.tsx`,
    ],
  },

  // Data collection
  {
    id: 1818992,
    title: 'Data Collection and Use section',
    check: 'component',
    files: [`${SETTINGS}/DataCollection/index.test.tsx`],
  },
  {
    id: 1818993,
    title: 'Data Collection Learn more links',
    check: 'component',
    files: [`${SETTINGS}/DataCollection/index.test.tsx`],
  },
  {
    id: 1818994,
    title: 'Data Collection toggle and its messages',
    check: 'component',
    files: [`${SETTINGS}/DataCollection/index.test.tsx`],
  },

  // Third-party sign-in
  {
    id: 2254048,
    title: 'Unlink Google or Apple asks for a password first',
    check: 'playwright',
    files: [`${TESTS}/thirdPartyAuth/mockIdp.spec.ts`],
  },
  {
    id: 2254241,
    title: 'Sync sign-in with a third-party account asks for a password',
    check: 'playwright',
    files: [`${TESTS}/thirdPartyAuth/mockIdp.spec.ts`],
  },

  // Mobile
  {
    id: 2244011,
    title: 'The web session stays after a sign-out from Firefox for iOS',
    check: 'manual',
    runsOn: 'fxa-ios',
  },
  {
    id: 1819681,
    title: 'Create an account (iOS)',
    check: 'manual',
    runsOn: 'fxa-ios',
  },
  {
    id: 2620682,
    title: 'Pair by QR code without Firefox for mobile (iOS)',
    check: 'manual',
    runsOn: 'fxa-ios',
    files: [
      `${TESTS}/pairing/pairingFlowV2iOS.spec.ts`,
      `${TESTS}/pairing/pairingUnsupported.spec.ts`,
    ],
  },
  {
    id: 2620681,
    title: 'Pair by QR code with Firefox for mobile (iOS)',
    check: 'manual',
    runsOn: 'fxa-ios',
    files: [
      `${TESTS}/pairing/pairingFlowV2iOS.spec.ts`,
      `${TESTS}/pairing/pairingFlowiOS.spec.ts`,
    ],
  },
  {
    id: 1818986,
    title: 'Sync between two mobile devices',
    check: 'manual',
    runsOn: 'fxa-ios',
  },
  {
    id: 1819678,
    title: 'Create an account (Android)',
    check: 'manual',
    runsOn: 'fxa-android',
  },
  {
    id: 2620683,
    title: 'Pair by QR code without Firefox for mobile (Android)',
    check: 'manual',
    runsOn: 'fxa-android',
    files: [`${TESTS}/pairing/pairChoice.spec.ts`],
  },
  {
    id: 2620684,
    title: 'Pair by QR code with Firefox for mobile (Android)',
    check: 'manual',
    runsOn: 'fxa-android',
    files: [
      `${TESTS}/pairing/pairingFlowV2Android.spec.ts`,
      `${TESTS}/pairing/pairingFlowAndroid.spec.ts`,
    ],
  },

  // Desktop Firefox
  {
    id: 1818985,
    title: 'Sync between mobile and desktop',
    check: 'manual',
    runsOn: 'desktop-firefox',
  },
  {
    id: 1819039,
    title: 'Sign out with Sync off, then connect again',
    check: 'manual',
    runsOn: 'desktop-firefox',
  },
  {
    id: 1818987,
    title: 'Sync the on or off state of an add-on',
    check: 'manual',
    runsOn: 'desktop-firefox',
  },
  {
    id: 1819012,
    title: 'Open all synced tabs',
    check: 'manual',
    runsOn: 'desktop-firefox',
  },
  {
    id: 1819013,
    title: 'Manage devices menu item',
    check: 'manual',
    runsOn: 'desktop-firefox',
  },

  // Email preferences site
  {
    id: 1819015,
    title: 'Edit the email preferences',
    check: 'manual',
    runsOn: 'outside-site',
  },
  {
    id: 1819016,
    title: 'Remove the email preferences',
    check: 'manual',
    runsOn: 'outside-site',
  },
];
