/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import swaggerText from './shared/swagger-text';
import TAGS from './swagger-tags';

const TAGS_EMAILS = {
  tags: TAGS.EMAILS,
};

const EMAILS_REMINDERS_CAD_POST = {
  ...TAGS_EMAILS,
  description: '/emails/reminders/cad',
  notes: ['🔒 Authenticated with session token'],
};

const RECOVERY_EMAIL_STATUS_GET = {
  ...TAGS_EMAILS,
  description: '/recovery_email/status',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      Returns the 'verified' status for the account's recovery email address.

      Currently, each account is associated with exactly one email address. This address must be verified before the account can be used (specifically, \`GET /account/keys\` will return errors until the address is verified). In the future, this may be expanded to include multiple addresses, and/or alternate types of recovery methods (e.g. SMS). A new API will be provided for this extra functionality.

      This call is used to determine the current state (verified or unverified) of the account. During account creation, until the address is verified, the agent can poll this method to discover when it should proceed with  \`GET /account/keys\`.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        401: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 110\` - Invalid authentication token in request signature
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_RESEND_CODE_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email/resend_code',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      Re-sends a verification code to the account's recovery email address. The code is first sent when the account is created, but if the user thinks the message was lost or accidentally deleted, they can request a new message to be sent via this endpoint. The new message will contain the same code as the original message. When this code is provided to \`/v1/recovery_email/verify_code\`, the email will be marked as 'verified'.

      This endpoint may send a verification email to the user. Callers may optionally provide the \`service\` parameter to indicate what identity-attached service they're acting on behalf of. This is an opaque alphanumeric token that will be embedded in the verification link as a query parameter.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 150\` - Can not resend email code to an email that does not belong to this account
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_VERIFY_CODE_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email/verify_code',
  notes: [
    swaggerText`
      Verify tokens and/or recovery emails for an account. If a valid token code is detected, the account email and tokens will be set to verified. If a valid email code is detected, the email will be marked as verified.

      The verification code will be a random token, delivered in the fragment identifier of a URL sent to the user's email address. Navigating to the URL opens a page that extracts the code from the fragment identifier and performs a POST to \`/recovery_email/verify_code\`. The link can be clicked from any browser, not just the one being attached to the Firefox account.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 105\` - Invalid verification code
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAILS_GET = {
  ...TAGS_EMAILS,
  description: '/recovery_emails',
  notes: [
    swaggerText`
      🔒 Authenticated with verified session token (requires a verified account and a verified session)

      Returns an array of objects containing details of the email addresses associated with the logged-in user. Currently, the primary email address is always the one from the \`accounts\` table.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 104\` - Unverified account
            - \`errno: 138\` - Unverified session
            - \`errno: 222\` - Insufficient AAL
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email',
  notes: [
    swaggerText`
      🔒 Authenticated with MFA JWT (scope: mfa:email)
      Add a secondary email address to the logged-in account. The created address will be unverified and will not replace the primary email address.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 104\` - Unverified account
            - \`errno: 138\` - Unverified session
            - \`errno: 139\` - Can not add secondary email that is same as your primary
            - \`errno: 140\` - Email already exists
            - \`errno: 141\` - Email already exists
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_DESTROY_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email/destroy',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      Delete an email address associated with the logged-in user.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 138\` - Unverified session
          `,
        },
      },
    },
  },
};

const MFA_RECOVERY_EMAIL_DESTROY_POST = {
  ...TAGS_EMAILS,
  description: '/mfa/recovery_email/destroy',
  notes: [
    swaggerText`
      🔒 Authenticated with session MFA JWT (scope: mfa:email)

      Delete an email address associated with the logged-in user.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 138\` - Unverified session
          `,
        },
        401: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 110\` - Invalid authentication token in request signature
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_SET_PRIMARY_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email/set_primary',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      This endpoint changes a user's primary email address. This email address must belong to the user and be verified.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 138\` - Unverified session
            - \`errno: 147\` - Can not change primary email to an unverified email
            - \`errno: 148\` - Can not change primary email to an email that does not belong to this account
          `,
        },
      },
    },
  },
};

const MFA_RECOVERY_EMAIL_SET_PRIMARY_POST = {
  ...TAGS_EMAILS,
  description: '/mfa/recovery_email/set_primary',
  notes: [
    swaggerText`
      🔒 Authenticated with session MFA JWT (scope: mfa:email)

      This endpoint changes a user's primary email address. This email address must belong to the user and be verified.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 138\` - Unverified session
            - \`errno: 147\` - Can not change primary email to an unverified email
            - \`errno: 148\` - Can not change primary email to an email that does not belong to this account
          `,
        },
        401: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 110\` - Invalid authentication token in request signature
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_SECONDARY_RESEND_CODE_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email/secondary/resend_code',
  notes: [
    swaggerText`
      🔒 Authenticated with session token

      This endpoint resend the otp verification to verify the secondary email.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 138\` - Unverified session
            - \`errno: 150\` - Can not resend email code to an email that does not belong to this account
          `,
        },
      },
    },
  },
};

const RECOVERY_EMAIL_SECONDARY_VERIFY_CODE_POST = {
  ...TAGS_EMAILS,
  description: '/recovery_email/secondary/verify_code',
  notes: [
    swaggerText`
      🔒 Authenticated with session MFA JWT (scope: mfa:email)

      This endpoint verifies a secondary email using a time based (otp) code.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 138\` - Unverified session
            - \`errno: 105\` - Invalid verification code
          `,
        },
      },
    },
  },
};

const API_DOCS = {
  EMAILS_REMINDERS_CAD_POST,
  RECOVERY_EMAIL_DESTROY_POST,
  MFA_RECOVERY_EMAIL_DESTROY_POST,
  RECOVERY_EMAIL_POST,
  RECOVERY_EMAIL_RESEND_CODE_POST,
  RECOVERY_EMAIL_SECONDARY_RESEND_CODE_POST,
  RECOVERY_EMAIL_SECONDARY_VERIFY_CODE_POST,
  RECOVERY_EMAIL_SET_PRIMARY_POST,
  MFA_RECOVERY_EMAIL_SET_PRIMARY_POST,
  RECOVERY_EMAIL_STATUS_GET,
  RECOVERY_EMAIL_VERIFY_CODE_POST,
  RECOVERY_EMAILS_GET,
};

export default API_DOCS;
