/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
import { useState } from 'react';
import {
  Account as AccountType,
  SecurityEvents as SecurityEventsType,
  Totp as TotpType,
  RecoveryKeys as RecoveryKeysType,
  LinkedAccount as LinkedAccountType,
  AccountEvent as AccountEventType,
  BackupCodes as BackupCodesType,
  RecoveryPhone as RecoveryPhoneType,
  Passkey as PasskeyType,
} from 'fxa-admin-server/src/types';
import { AdminPanelFeature } from '@fxa/shared/guards';
import Guard from '../../Guard';
import Subscription from '../Subscription';
import Relay from '../Relay';
import { ConnectedServices } from '../ConnectedServices';
import { AccountAuthorizations } from '../AccountAuthorizations';
import { SyncDataDeletion } from '../SyncDataDeletion';
import { TableRowYHeader, TableYHeaders } from '../../TableYHeaders';
import { TableRowXHeader, TableXHeaders } from '../../TableXHeaders';
import EmailBounces from '../EmailBounces';
import RiskBand from '../RiskBand';
import { getFormattedDate } from '../../../lib/utils';
import DangerZone from '../DangerZone';
import ResultBoolean from '../../ResultBoolean';
import { HIDE_ROW } from '../../../../constants';
import { adminApi } from '../../../lib/api';
import { Carts } from '../Cart';

const INITIAL_SECURITY_EVENT_COUNT = 10;

// The column holds a raw database value, so indent it only when it parses.
const formatAdditionalInfo = (additionalInfo: string) => {
  try {
    return JSON.stringify(JSON.parse(additionalInfo), null, 2);
  } catch {
    return additionalInfo;
  }
};

// The verified column is nullable, so some events have no value.
const formatVerified = (verified?: boolean | null) =>
  verified == null ? (
    <span className="text-grey-400">—</span>
  ) : (
    <ResultBoolean isTruthy={verified} />
  );

export type AccountProps = AccountType & {
  onCleared: () => void;
  query: string;
};

export const LinkedAccount = ({
  uid,
  authAt,
  providerId,
  onCleared,
}: {
  uid: string;
  authAt: number;
  providerId: number;
  onCleared: () => void;
}) => {
  const handleUnlinkAccount = async () => {
    if (!window.confirm('Are you sure? This cannot be undone.')) {
      return;
    }
    try {
      if (!(await adminApi.unlinkAccount(uid, providerId))) {
        window.alert('No linked account was removed.');
        return;
      }
      window.alert('The linked account has been removed.');
      onCleared();
    } catch {
      window.alert('Error unlinking account');
    }
  };

  return (
    <TableRowXHeader>
      <>{providerId}</>
      <>{getFormattedDate(authAt)}</>
      <button
        className="p-1 text-red-700 border-2 rounded border-grey-100 bg-grey-10 hover:border-grey-10 hover:bg-grey-50 hover:text-red-700"
        type="button"
        onClick={handleUnlinkAccount}
      >
        Unlink
      </button>
    </TableRowXHeader>
  );
};

export const Account = ({
  uid,
  email,
  emails,
  createdAt,
  disabledAt,
  locale,
  lockedAt,
  emailBounces,
  totp: totps,
  recoveryKeys,
  attachedClients,
  subscriptions,
  carts,
  onCleared,
  query,
  securityEvents,
  linkedAccounts,
  accountEvents,
  verifierSetAt,
  clientSalt,
  backupCodes,
  recoveryPhone,
  passkeys,
  accountAuthorizations,
  riskBand,
  relay,
}: AccountProps) => {
  const [showAllSecurityEvents, setShowAllSecurityEvents] = useState(false);
  const createdAtDate = getFormattedDate(createdAt);
  const disabledAtDate = getFormattedDate(disabledAt);
  const lockedAtDate = getFormattedDate(lockedAt);
  const primaryEmail = emails!.find((email) => email.isPrimary)!;
  const secondaryEmails = emails!.filter((email) => !email.isPrimary);

  const handleEditLocale = async () => {
    try {
      const newLocale = window.prompt('Enter a new locale.');
      if (!newLocale) {
        return;
      }

      const success = await adminApi.editLocale(uid, newLocale);

      if (success) {
        onCleared();
      } else {
        window.alert(`Edit unsuccessful.`);
      }
    } catch (err) {
      window.alert(`An unexpected error was encountered. Edit unsuccessful.`);
    }
  };

  const handleRemovePasskey = async (credentialId: string, name: string) => {
    if (
      !window.confirm(
        `Remove the passkey "${name}" for "${primaryEmail.email}"? This also removes its passwordless sync access. This cannot be undone.`
      )
    ) {
      return;
    }
    try {
      const removed = await adminApi.removePasskey(uid, credentialId);
      if (!removed) {
        window.alert('No passkey was removed.');
        return;
      }
      adminApi
        .recordSecurityEvent(uid, 'account.passkey.removed')
        .catch(() => {});
      window.alert('The passkey has been removed.');
      onCleared();
    } catch {
      window.alert('Error removing passkey.');
    }
  };

  const handleRemovePasskeyWrap = async (
    credentialId: string,
    name: string
  ) => {
    if (
      !window.confirm(
        `Remove passwordless sync for the passkey "${name}" on "${primaryEmail.email}"? The passkey stays and still signs in; the user will need their password to unlock sync.`
      )
    ) {
      return;
    }
    try {
      const removed = await adminApi.removePasskeyWrap(uid, credentialId);
      if (!removed) {
        window.alert('This passkey has no passwordless sync to remove.');
        return;
      }
      window.alert('Passwordless sync has been removed for this passkey.');
      onCleared();
    } catch {
      window.alert('Error removing passwordless sync.');
    }
  };

  function valueClass(val: string) {
    return query === val ? 'break-all bg-yellow-100' : 'break-all';
  }

  return (
    <>
      <section data-testid="account-section">
        <TableYHeaders header="Account Details">
          <TableRowYHeader
            header="Sign-up Email"
            children={<span className={valueClass(email)}>{email}</span>}
            testId="sign-up-email"
          />
          <TableRowYHeader
            header="uid"
            children={<span className={valueClass(uid)}>{uid}</span>}
            testId="account-uid"
          />
          <TableRowYHeader
            header="Created At"
            children={`${createdAtDate} (${createdAt})`}
            testId="account-created-at"
          />
          <TableRowYHeader
            header="Password Set"
            children={verifierSetAt != null && verifierSetAt > 0 ? 'Yes' : 'No'}
            testId="account-password-set"
          />
          <TableRowYHeader
            header="Key Stretch Version"
            children={/quickStretchV2:/.test(clientSalt || '') ? 'v2' : 'v1'}
            testId="key-stretch-version"
          />
          <TableRowYHeader
            header="Locale"
            children={
              <>
                {locale}

                <Guard features={[AdminPanelFeature.EditLocale]}>
                  <button
                    className="bg-grey-10 border-2 border-grey-100 font-small leading-6 ml-2 rounded text-red-700 w-10 hover:border-2 hover:border-grey-10 hover:bg-grey-50"
                    type="button"
                    onClick={handleEditLocale}
                    data-testid="edit-account-locale"
                  >
                    Edit
                  </button>
                </Guard>
              </>
            }
            testId="account-locale"
          />
          <>
            {lockedAt != null && (
              <TableRowYHeader
                header="Locked At"
                className="bg-yellow-100"
                children={`${lockedAtDate} (${lockedAt})`}
                testId="account-locked-at"
              />
            )}
          </>
          <>
            {disabledAt != null && (
              <TableRowYHeader
                header="Disabled At"
                className="bg-yellow-100"
                children={`${disabledAtDate} (${disabledAt})`}
                testId="account-disabled-at"
              />
            )}
          </>
        </TableYHeaders>

        {riskBand !== undefined && (
          <RiskBand {...{ uid, riskBand, onCleared }} />
        )}

        <TableXHeaders
          header="Primary Email"
          rowHeaders={['Email', 'Confirmed']}
        >
          <TableRowXHeader>
            <span
              data-testid="primary-email"
              className={valueClass(primaryEmail.email)}
            >
              {primaryEmail.email}
            </span>

            <ResultBoolean
              isTruthy={primaryEmail.isVerified}
              testId="primary-verified"
            />
          </TableRowXHeader>
        </TableXHeaders>

        <h3 className="header-lg">Secondary Emails</h3>
        {secondaryEmails.length > 0 ? (
          <TableXHeaders
            rowHeaders={['Email', 'Confirmed']}
            testId="secondary-section"
          >
            {secondaryEmails.map((secondaryEmail) => (
              <TableRowXHeader key={secondaryEmail.createdAt}>
                <span
                  data-testid="secondary-email"
                  className={valueClass(secondaryEmail.email)}
                >
                  {secondaryEmail.email}
                </span>
                <ResultBoolean
                  isTruthy={secondaryEmail.isVerified}
                  testId="secondary-verified"
                />
              </TableRowXHeader>
            ))}
          </TableXHeaders>
        ) : (
          <p className="result-none">
            This account doesn't have any secondary emails.
          </p>
        )}

        <EmailBounces {...{ emailBounces, uid, emails, onCleared }} />

        <h3 className="header-lg">
          2FA / TOTP (Time-Based One-Time Passwords)
        </h3>
        {totps && totps.length > 0 ? (
          <>
            <TableXHeaders rowHeaders={['Created At', 'Enabled', 'Confirmed']}>
              {totps.map((totp: TotpType) => (
                <TableRowXHeader key={totp.createdAt}>
                  <td data-testid="totp-created-at">
                    {getFormattedDate(totp.createdAt)}
                  </td>
                  <ResultBoolean
                    isTruthy={totp.enabled}
                    testId="totp-enabled"
                  />
                  <ResultBoolean
                    isTruthy={totp.verified}
                    testId="totp-verified"
                  />
                </TableRowXHeader>
              ))}
            </TableXHeaders>
            <h3 className="mb-2">2FA Recovery Methods</h3>
            {backupCodes && backupCodes.length > 0 ? (
              <TableXHeaders
                rowHeaders={['Method', 'Enabled', 'Codes remaining']}
              >
                {backupCodes.map((backupCode: BackupCodesType, index) => (
                  <TableRowXHeader key={`backupCodes-${index}`}>
                    <td>Backup codes</td>
                    <ResultBoolean
                      isTruthy={backupCode.hasBackupCodes}
                      testId="backup-codes-exists"
                    />
                    <td data-testid="backup-codes-count">{backupCode.count}</td>
                  </TableRowXHeader>
                ))}
              </TableXHeaders>
            ) : (
              <p className="result-none">
                No backup authentication codes available.
              </p>
            )}
            {recoveryPhone ? (
              recoveryPhone.map((recoveryPhone: RecoveryPhoneType, index) => (
                <TableXHeaders
                  rowHeaders={['Method', 'Enabled', 'Phone number']}
                >
                  <TableRowXHeader key={`recoveryPhone-${index}`}>
                    <td>Recovery phone</td>
                    <ResultBoolean
                      isTruthy={recoveryPhone.exists}
                      testId="recovery-phone-exists"
                    />
                    <td data-testid="recovery-phone-number">
                      {recoveryPhone.lastFourDigits
                        ? `(***) ***-${recoveryPhone.lastFourDigits}`
                        : 'None'}
                    </td>
                  </TableRowXHeader>
                </TableXHeaders>
              ))
            ) : (
              <p className="result-none">No recovery phone configured.</p>
            )}
          </>
        ) : (
          <p className="result-none">
            This account hasn't started 2FA / TOTP setup.
          </p>
        )}

        <h3 className="header-lg">Passkeys</h3>
        {passkeys && passkeys.length > 0 ? (
          <>
            <Guard
              features={[
                AdminPanelFeature.RemovePasskeys,
                AdminPanelFeature.RemovePasskeyWrap,
              ]}
            >
              <div
                className="border-l-2 border-red-600 mb-4 pl-4"
                data-testid="passkeys-note"
              >
                <p>
                  <strong>Remove</strong> deletes the passkey entirely. The user
                  can no longer sign in with it, and any ability it had to sign
                  into sync without a password is removed with it.
                </p>
                <p className="mt-2">
                  <strong>Remove sync</strong> only removes the ability for the
                  passkey to sign into sync without a password. The passkey
                  stays and still signs the user in, but they will need their
                  password to unlock sync.
                </p>
              </div>
            </Guard>
            <div
              className="overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Passkeys"
            >
              <TableXHeaders
                rowHeaders={[
                  'Name',
                  'Created',
                  'Last Used',
                  'Backup State',
                  'PRF Enabled',
                  'Passwordless sync',
                  'Authenticator',
                  'Actions',
                ]}
              >
                {passkeys.map((passkey: PasskeyType) => (
                  <TableRowXHeader key={passkey.credentialId}>
                    <td data-testid="passkey-name">{passkey.name}</td>
                    <td data-testid="passkey-created-at">
                      {getFormattedDate(passkey.createdAt)}
                    </td>
                    <td data-testid="passkey-last-used-at">
                      {passkey.lastUsedAt == null
                        ? 'Never'
                        : getFormattedDate(passkey.lastUsedAt)}
                    </td>
                    <td data-testid="passkey-backup-state">
                      <ResultBoolean isTruthy={passkey.backupState} />
                    </td>
                    <td data-testid="passkey-prf-enabled">
                      <ResultBoolean isTruthy={passkey.prfEnabled} />
                    </td>
                    <td data-testid="passkey-passwordless-sync">
                      {passkey.passwordlessSyncStale ? (
                        <span
                          className="font-semibold text-orange-600"
                          title="This passkey's passwordless sync no longer works because the account's keys changed after it was set up, for example by a password reset. The user must set it up again."
                        >
                          Stale
                        </span>
                      ) : (
                        <ResultBoolean isTruthy={passkey.hasPasswordlessSync} />
                      )}
                    </td>
                    <td data-testid="passkey-authenticator-name">
                      {passkey.authenticatorName || 'Unknown'}
                    </td>
                    <td>
                      <div className="flex flex-col items-start gap-2 whitespace-nowrap">
                        <Guard features={[AdminPanelFeature.RemovePasskeys]}>
                          <button
                            className="p-1 text-red-700 border-2 rounded border-grey-100 bg-grey-10 hover:border-grey-10 hover:bg-grey-50 hover:text-red-700"
                            type="button"
                            data-testid={`remove-passkey-${passkey.credentialId}`}
                            aria-label={`Remove passkey ${passkey.name}`}
                            onClick={() =>
                              handleRemovePasskey(
                                passkey.credentialId,
                                passkey.name
                              )
                            }
                          >
                            Remove
                          </button>
                        </Guard>
                        {passkey.hasPasswordlessSync && (
                          <Guard
                            features={[AdminPanelFeature.RemovePasskeyWrap]}
                          >
                            <button
                              className="p-1 text-red-700 border-2 rounded border-grey-100 bg-grey-10 hover:border-grey-10 hover:bg-grey-50 hover:text-red-700"
                              type="button"
                              data-testid={`remove-passkey-wrap-${passkey.credentialId}`}
                              aria-label={`Remove passwordless sync for passkey ${passkey.name}`}
                              onClick={() =>
                                handleRemovePasskeyWrap(
                                  passkey.credentialId,
                                  passkey.name
                                )
                              }
                            >
                              Remove sync
                            </button>
                          </Guard>
                        )}
                      </div>
                    </td>
                  </TableRowXHeader>
                ))}
              </TableXHeaders>
            </div>
          </>
        ) : (
          <p className="result-none" data-testid="passkeys-none">
            This account doesn't have any passkeys.
          </p>
        )}

        <h3 className="header-lg">Account Recovery Key</h3>
        {recoveryKeys && recoveryKeys.length > 0 ? (
          <>
            {recoveryKeys.map((recoveryKey: RecoveryKeysType) => (
              <TableYHeaders key={recoveryKey.createdAt}>
                <TableRowYHeader
                  header="Created At"
                  children={getFormattedDate(recoveryKey.createdAt)}
                  testId="recovery-keys-created-at"
                />
                <TableRowYHeader
                  header="Enabled"
                  children={<ResultBoolean isTruthy={!!recoveryKey.enabled} />}
                  testId="recovery-keys-enabled"
                />
                <TableRowYHeader
                  header="Confirmed"
                  children={
                    <ResultBoolean isTruthy={!!recoveryKey.verifiedAt} />
                  }
                  testId="recovery-keys-verified"
                />
                <TableRowYHeader
                  header="Confirmed At"
                  children={
                    recoveryKey.verifiedAt
                      ? getFormattedDate(recoveryKey.verifiedAt)
                      : HIDE_ROW
                  }
                />
              </TableYHeaders>
            ))}
          </>
        ) : (
          <p className="result-none">
            This account doesn't have an account recovery key created.
          </p>
        )}

        <h3 className="header-lg">Subscriptions</h3>
        {subscriptions && subscriptions.length > 0 ? (
          <>
            {subscriptions.map((subscription) => (
              <Subscription
                key={subscription.subscriptionId}
                {...subscription}
              />
            ))}
          </>
        ) : (
          <p className="result-none">
            This account doesn't have any subscriptions.
          </p>
        )}

        <h3 className="header-lg">Carts</h3>
        <Carts carts={carts} />

        <Guard features={[AdminPanelFeature.RelayAccountDetails]}>
          <h3 className="header-lg">Relay</h3>
          {/* An older admin-server omits the field entirely. */}
          <Relay {...(relay ?? { status: 'disabled' })} />
        </Guard>

        <Guard features={[AdminPanelFeature.ConnectedServices]}>
          <h3 className="header-lg">Connected Services</h3>
          <ConnectedServices services={attachedClients} />

          <h3 className="header-lg">Sync Data Deletion</h3>
          <SyncDataDeletion clients={attachedClients} />

          <details>
            <summary className="hover:cursor-pointer text-violet-900 font-semibold">
              <h3 className="header-lg inline-block">
                Authorized Browser Services
              </h3>
            </summary>
            <p className="mb-2">
              OAuth consent records, not a record of active usage. A row means
              the account has authorized the service through a Firefox flow at
              some point. Note: Sync rows are accurate for sign-ins on or after
              Aug 19, 2026, when the Firefox Desktop fix reached production. A
              Sync row from before that date can come from a non-Sync
              browser-service sign-in (Smart Window, Relay, VPN).
            </p>
            <AccountAuthorizations authorizations={accountAuthorizations} />
          </details>
        </Guard>

        <h3 className="header-lg">Account History</h3>
        {securityEvents && securityEvents.length > 0 ? (
          <>
            <details className="mb-2">
              <summary className="hover:cursor-pointer text-violet-900 font-semibold">
                What does Verified mean?
              </summary>
              <ul className="ml-5 mt-1 list-disc">
                <li>
                  Yes: no unverified session token was linked to the event. The
                  token was verified, verification was skipped, the event
                  carried no token, or the session token was already deleted
                  when the event was recorded, as on sign-out.
                </li>
                <li>
                  No: the event is linked to a session token that still needs
                  verification. The row changes to Yes when the user confirms
                  that session.
                </li>
                <li>
                  —: no value was stored. Every event written today stores one,
                  so treat this as a legacy row.
                </li>
              </ul>
            </details>
            <div
              className="overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Account History"
            >
              <TableXHeaders
                rowHeaders={[
                  'Event',
                  'Timestamp',
                  'IP',
                  'Verified',
                  'Additional Info',
                ]}
              >
                {(showAllSecurityEvents
                  ? securityEvents
                  : securityEvents.slice(0, INITIAL_SECURITY_EVENT_COUNT)
                ).map((securityEvent: SecurityEventsType, index: number) => {
                  return (
                    // Every event carries the same uid, so pair it with the index.
                    <TableRowXHeader key={`${securityEvent.uid}-${index}`}>
                      <>{securityEvent.name}</>
                      <>{getFormattedDate(securityEvent.createdAt)}</>
                      <>{securityEvent.ipAddr}</>
                      <>{formatVerified(securityEvent.verified)}</>
                      <>
                        {securityEvent.additionalInfo && (
                          <pre className="whitespace-pre-wrap">
                            {formatAdditionalInfo(securityEvent.additionalInfo)}
                          </pre>
                        )}
                      </>
                    </TableRowXHeader>
                  );
                })}
              </TableXHeaders>
            </div>
            {!showAllSecurityEvents &&
              securityEvents.length > INITIAL_SECURITY_EVENT_COUNT && (
                <button
                  type="button"
                  className="bg-grey-10 border-2 border-grey-100 mt-2 px-4 py-2 rounded hover:bg-grey-50 hover:border-grey-10"
                  onClick={() => setShowAllSecurityEvents(true)}
                >
                  Show more
                </button>
              )}
          </>
        ) : (
          <p data-testid="account-security-events" className="result-none">
            This account doesn't have any account history.
          </p>
        )}

        <h3 className="header-lg">Email History</h3>
        {accountEvents && accountEvents.length > 0 ? (
          <TableXHeaders rowHeaders={['Event', 'Template', 'Timestamp']}>
            {accountEvents.map((accountEvent: AccountEventType) => (
              <TableRowXHeader key={accountEvent.createdAt}>
                <>{accountEvent.name}</>
                <>{accountEvent.template}</>
                <>{getFormattedDate(accountEvent.createdAt)}</>
              </TableRowXHeader>
            ))}
          </TableXHeaders>
        ) : (
          <p data-testid="account-events" className="result-none">
            This account doesn't have any email history.
          </p>
        )}

        <h3 className="header-lg">Linked Accounts</h3>
        {linkedAccounts && linkedAccounts.length > 0 ? (
          <TableXHeaders rowHeaders={['Event', 'Timestamp', 'Action']}>
            {linkedAccounts.map((linkedAccount: LinkedAccountType) => (
              <LinkedAccount
                // every row has the account's uid; one per provider and link
                key={`${linkedAccount.providerId}-${linkedAccount.authAt}`}
                {...{
                  uid,
                  providerId: linkedAccount.providerId!,
                  authAt: linkedAccount.authAt!,
                  onCleared: onCleared,
                }}
              />
            ))}
          </TableXHeaders>
        ) : (
          <p className="result-none">
            This account doesn't have any linked accounts.
          </p>
        )}
      </section>

      <DangerZone
        {...{
          uid,
          disabledAt: disabledAt!,
          email: primaryEmail, // only the primary for now
          onCleared: onCleared,
          has2FA: totps && totps.some((x) => x.enabled),
          hasRecoveryPhone:
            recoveryPhone && recoveryPhone.some((x) => x.exists),
          hasPasskeys: passkeys && passkeys.length > 0,
        }}
      />
    </>
  );
};

export default Account;
