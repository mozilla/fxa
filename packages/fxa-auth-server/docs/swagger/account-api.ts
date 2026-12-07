/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import swaggerText from './shared/swagger-text';
import TAGS from './swagger-tags';

const TAGS_ACCOUNT = {
  tags: TAGS.ACCOUNT,
};

const ACCOUNT_CREATE_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/create',
  notes: [
    swaggerText`
      Creates a user account. The client provides the email address with which this account will be associated and a stretched password. Stretching is detailed on the [onepw](https://mozilla.github.io/ecosystem-platform/explanation/onepw-protocol#client-side-key-stretching) wiki page.

      This endpoint may send a verification email to the user. Callers may optionally provide the \`service\` parameter to indicate which service they are acting on behalf of. This is an opaque alphanumeric token that will be embedded in the verification link as a query parameter.

      Creating an account also logs in. The response contains a \`sessionToken\` and, optionally, a \`keyFetchToken\` if the url has a query parameter of \`keys=true\`.
  `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 101\` - Account already exists
            - \`errno: 144\` - Email already exists
          `,
        },
      },
    },
  },
};

const ACCOUNT_LOGIN_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/login',
  notes: [
    swaggerText`
      Obtain a \`sessionToken\` and, optionally, a \`keyFetchToken\` if \`keys=true\`.

      The response includes:
      - \`emailVerified\`: Whether the account's primary email address has been verified
      - \`sessionVerified\`: Whether the current session token has been verified
      - \`verified\`: **Deprecated** - Whether both email and session are verified (equivalent to \`emailVerified && sessionVerified\`). Use \`emailVerified\` and \`sessionVerified\` instead.
      - \`verificationMethod\`: Present if verification is incomplete, e.g. \`email\`, \`email-2fa\`, \`email-otp\`, \`totp-2fa\`
      - \`verificationReason\`: Present if verification is incomplete, e.g. \`login\`, \`signup\`
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 102\` - Unknown account
            - \`errno: 103\` - Incorrect password
            - \`errno: 125\` - The request was blocked for security reasons
            - \`errno: 127\` - Invalid unblock code
            - \`errno: 142\` - Sign in with this email type is not currently supported
            - \`errno: 149\` - This email can not currently be used to login
            - \`errno: 160\` - This request requires two step authentication enabled on your account
          `,
        },
        422: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 151\` - Failed to send email
          `,
        },
      },
    },
  },
};

const ACCOUNT_STATUS_GET = {
  ...TAGS_ACCOUNT,
  description: '/account/status',
  notes: [
    swaggerText`
      🔒🔓 Optionally authenticated with session token

      Gets the status of an account.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 108\` - Missing parameter in request body
          `,
        },
      },
    },
  },
};

const ACCOUNT_STATUS_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/status',
  notes: [
    'Gets the status of an account without exposing user data through query params. This endpoint is rate limited.',
  ],
};

const ACCOUNT_EMAIL_BOUNCE_STATUS_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/email_bounce_status',
  notes: [
    'Checks if there are any hard (permanent) email bounces recorded for the provided email address. Used during signup confirmation to detect if verification emails are bouncing.',
  ],
};

const ACCOUNT_EMAILS_GET = {
  ...TAGS_ACCOUNT,
  description: '/account/emails',
  notes: [
    'Returns the current primary email, secondary email, and original email that was used during sign up.',
  ],
};

const ACCOUNT_PROFILE_GET = {
  ...TAGS_ACCOUNT,
  description: '/account/profile',
  notes: [
    swaggerText`
      🔒 Authenticated with OAuth bearer token or authenticated with session token

      Get the email and locale of a user.

      If an OAuth bearer token is used, the values returned depend on the scopes that the token is authorized for:
        - \`email\` requires \`profile:email\` scope.
        - \`additionalEmails\` requires \`profile:additionalEmails\` scope. It lists the account's verified secondary email addresses.
        - \`locale\` requires \`profile:locale\` scope.
        - \`authenticationMethods\` and \`authenticatorAssuranceLevel\` require \`profile:amr\` scope.
        - \`accountDisabledAt\` requires \`profile:account_disabled_at\` scope.
        - \`accountLockedAt\` requires \`profile:account_locked_at\` scope.

      The \`profile\` scope includes all the above sub-scopes.
    `,
  ],
};

const ACCOUNT_KEYS_GET = {
  ...TAGS_ACCOUNT,
  description: '/account/keys',
  notes: [
    swaggerText`
      🔒 Authenticated with key fetch token

      Get the base-16 bundle of encrypted \`kA|wrapKb\`. The return value must be decrypted with a key derived from \`keyFetchToken\`, then \`wrapKb\` must be further decrypted with a key derived from the user's password.

      Since \`keyFetchToken\` is single-use, this can only be done once per session. Note that \`keyFetchToken\` is consumed regardless of whether the request succeeds or fails.

      This request will fail unless the account's email address and current session has been verified.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 104\` - Unverified account
          `,
        },
      },
    },
  },
};

const ACCOUNT_RESET_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/reset',
  notes: [
    swaggerText`
      🔒 Authenticated with account reset token

      This sets the account password and resets \`wrapKb\` to a new random value.

      Account reset tokens are single-use and consumed regardless of whether the request succeeds or fails. They are returned by the \`POST /password/forgot/verify_code\` endpoint.

      The caller can optionally request a new \`sessionToken\` and \`keyFetchToken\`.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 108\` - Missing parameter in request body
          `,
        },
      },
    },
  },
};

const ACCOUNT_CREDENTIALS_STATUS = {
  ...TAGS_ACCOUNT,
  description: '/account/credentials/status',
  notes: [
    swaggerText`
      This provides access to the accounts some info about the format of the account credentials. If the version 2 credential
      format is in use, the client's unique salt will also be provided.
      `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 108\` - Missing parameter in request body
          `,
        },
      },
    },
  },
};

const ACCOUNT_DESTROY_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/destroy',
  notes: [
    swaggerText`
      🔒🔓 Optionally authenticated with session token

      Deletes an account. All stored data is erased. The client should seek user confirmation first. The client should erase data stored on any attached services before deleting the user's account data.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 103\` - Incorrect password
            - \`errno: 138\` - Unverified session
          `,
        },
      },
    },
  },
};

const ACCOUNT_SYNC_DATA_DESTROY_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/sync_data/destroy',
  notes: [
    swaggerText`
      🔒 Authenticated with an MFA token scoped \`mfa:sync_data\`, on a session that has re-entered its password via \`/session/reauth\`

      Deletes all of the account's Sync data from the Sync storage service. The account keeps syncing afterwards where sync is turned on; devices will re-upload whatever they still hold. This route does not sign out devices.

      Responds with \`deleted: false\` when there was no Sync data to delete.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        401: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 223\` - Invalid MFA token
            - \`errno: 237\` - The session has not re-entered its password
          `,
        },
        500: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 203\` - Backend service failure (tokenserver)
          `,
        },
      },
    },
  },
};

const syncDataManageDocs = (path: string, note: string) => ({
  ...TAGS_ACCOUNT,
  description: path,
  notes: [
    swaggerText`
      🔒 Authenticated with an MFA token scoped \`mfa:sync_data\`, on a session that has re-entered its password via \`/session/reauth\` in the last 15 minutes

      ${note}

      \`clientState\` is the base64url of the first 16 bytes of SHA-256(kB). Record payloads are Sync ciphertext; the server never decrypts them.
    `,
  ],
  plugins: {
    'hapi-swagger': {
      responses: {
        400: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 107\` with \`reason: sync_key_mismatch\` - \`clientState\` is not the Sync key that Sync storage holds for the account, for example after a password reset
            - \`errno: 107\` with \`reason: sync_conflict\` - the collection changed after \`ifUnmodifiedSince\`; read it again and retry
          `,
        },
        401: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 223\` - Invalid MFA token
            - \`errno: 237\` - The session has not re-entered its password in the last 15 minutes
          `,
        },
        500: {
          description: swaggerText`
            Failing requests may be caused by the following errors (this is not an exhaustive list):
            - \`errno: 203\` - Backend service failure (tokenserver or syncstorage). \`reason: too_large\` means the Sync storage response was over 4 MB; ask for a smaller \`limit\`
          `,
        },
      },
    },
  },
});

const ACCOUNT_SYNC_DATA_COLLECTIONS_POST = syncDataManageDocs(
  '/account/sync_data/collections',
  "Lists the account's Sync collections with the last modified time, record count and size in KB. The list is empty when the account has no Sync data."
);

const ACCOUNT_SYNC_DATA_RECORDS_POST = syncDataManageDocs(
  '/account/sync_data/records',
  'Reads encrypted records from one Sync collection, newest first. Pass `nextOffset` from the response as `offset` to read the next page. `lastModified` is the last modified time of the collection. Collection names are lowercase; `meta` is refused.'
);

const ACCOUNT_SYNC_DATA_RECORDS_WRITE_POST = syncDataManageDocs(
  '/account/sync_data/records/write',
  'Writes encrypted records to one of the collections `history`, `passwords`, `addresses`, `creditcards`, `forms` and `bookmarks`. The settings page uses it to write tombstones and to rewrite a bookmark folder. A payload is the Sync envelope `{"ciphertext":<base64>,"IV":<base64 of 16 bytes>,"hmac":<64 lowercase hex>}` with no other keys or whitespace, of at most 512 bytes, or 256 KB in `bookmarks`; the request body is at most 512 KB. Outside `bookmarks` the ciphertext must have the length of the encrypted tombstone `{"id":<id>,"deleted":true}` for the record id; in `bookmarks` at most 20 records per request may have another length. Record ids must be unique in one request. With `ifUnmodifiedSince` (the `lastModified` of a read or of the previous write), the write fails when the collection changed after that time. The response has `lastModified` when Sync storage reports the modified time of the write.'
);

const ACCOUNT_SYNC_DATA_COLLECTION_DESTROY_POST = syncDataManageDocs(
  '/account/sync_data/collection/destroy',
  'Deletes one Sync collection from the Sync storage service. Devices that still hold the data upload it again. Collection names are lowercase; `crypto`, `meta` and `clients` are refused.'
);

const ACCOUNT_METRICS_OPT_POST = {
  ...TAGS_ACCOUNT,
  description: '/account/metrics_opt',
  notes: [
    swaggerText`
      Set the metrics opt-in or opt-out state for the account. Notifies relying parties of the profile data change.
    `,
  ],
};

const API_DOCS = {
  ACCOUNT_CREATE_POST,
  ACCOUNT_DESTROY_POST,
  ACCOUNT_EMAIL_BOUNCE_STATUS_POST,
  ACCOUNT_EMAILS_GET,
  ACCOUNT_KEYS_GET,
  ACCOUNT_LOGIN_POST,
  ACCOUNT_METRICS_OPT_POST,
  ACCOUNT_PROFILE_GET,
  ACCOUNT_RESET_POST,
  ACCOUNT_CREDENTIALS_STATUS,
  ACCOUNT_STATUS_GET,
  ACCOUNT_STATUS_POST,
  ACCOUNT_SYNC_DATA_DESTROY_POST,
  ACCOUNT_SYNC_DATA_COLLECTIONS_POST,
  ACCOUNT_SYNC_DATA_RECORDS_POST,
  ACCOUNT_SYNC_DATA_RECORDS_WRITE_POST,
  ACCOUNT_SYNC_DATA_COLLECTION_DESTROY_POST,
};

export default API_DOCS;
