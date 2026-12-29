/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { ReactNode, useId } from 'react';
import { AdminPanelFeature } from '@fxa/shared/guards';
import { AccountProps } from '../../PageAccountSearch/Account';
import Guard from '../../Guard';
import { getFormattedDate, getRelativeTime } from '../../../lib/utils';

const PROVIDER_NAMES: Record<number, string> = { 1: 'Google', 2: 'Apple' };

const BAND_CLASSES: Record<string, string> = {
  high: 'bg-red-50',
  medium: 'bg-orange-50',
};

const Ago = ({ at }: { at?: number | null }) =>
  at ? (
    <time dateTime={new Date(at).toISOString()} title={getFormattedDate(at)}>
      {getRelativeTime(at)}
    </time>
  ) : null;

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mb-5">
    <h3 className="mb-1 font-semibold">{title}</h3>
    <dl className="divide-y divide-grey-100">{children}</dl>
  </section>
);

const Row = ({
  name,
  warn = false,
  children,
}: {
  name: string;
  warn?: boolean;
  children: ReactNode;
}) => (
  <div className="flex flex-wrap items-baseline gap-x-3 py-1">
    <dt className="max-w-full break-words">{name}</dt>
    <dd
      className={`ml-auto text-right ${warn ? 'font-semibold text-red-700' : 'text-grey-500'}`}
    >
      {children}
    </dd>
  </div>
);

export const AccountState = ({
  uid,
  email,
  emails,
  createdAt,
  disabledAt,
  lockedAt,
  locale,
  verifierSetAt,
  emailBounces,
  totp,
  backupCodes,
  recoveryPhone,
  recoveryKeys,
  passkeys,
  linkedAccounts,
  attachedClients,
  subscriptions,
  accountAuthorizations,
  riskBand,
  relay,
}: AccountProps) => {
  const riskHeadingId = useId();
  const isSame = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
  const [recoveryKey] = recoveryKeys ?? [];
  const activeTotp = totp?.find(({ enabled, verified }) => enabled && verified);
  const bounceTypes = (address: string) => [
    ...new Set(
      emailBounces
        ?.filter((bounce) => isSame(bounce.email, address))
        .map(({ bounceType }) => bounceType)
    ),
  ];

  return (
    <aside aria-label="Account now" className="text-sm">
      {riskBand !== undefined && (
        <section
          aria-labelledby={riskHeadingId}
          className={`mb-5 rounded p-3 ${
            riskBand && riskBand.overriddenAt == null
              ? (BAND_CLASSES[riskBand.band] ?? 'bg-grey-50')
              : 'bg-grey-50'
          }`}
        >
          <h3 id={riskHeadingId} className="font-semibold">
            Fraud risk
          </h3>
          {riskBand ? (
            <>
              <p>
                {riskBand.band},{' '}
                {riskBand.breakdown.reduce(
                  (sum, { points }) => sum + points,
                  0
                )}{' '}
                points
                {riskBand.overriddenAt != null &&
                  `, marked not fraud by ${riskBand.overrideBy}`}
              </p>
              <ul>
                {riskBand.breakdown.map(({ key, points, source, time }) => (
                  <li key={`${key}-${time}`} className="break-words">
                    {key} ({source}), {points}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>No risk signals.</p>
          )}
        </section>
      )}

      <Group title="Account">
        {disabledAt != null && (
          <Row name="Disabled" warn>
            <Ago at={disabledAt} />
          </Row>
        )}
        {lockedAt != null && (
          <Row name="Locked" warn>
            <Ago at={lockedAt} />
          </Row>
        )}
        <Row name="Created">
          <Ago at={createdAt} />
        </Row>
        <Row name="Locale">{locale || 'Not set'}</Row>
        <div className="py-1">
          <dt>uid</dt>
          <dd className="break-all text-xs text-grey-500">{uid}</dd>
        </div>
      </Group>

      <Group title="Emails">
        {emails.map(({ email: address, isPrimary, isVerified }) => {
          const bounces = bounceTypes(address);
          return (
            <Row
              key={address}
              name={address}
              warn={bounces.length > 0 || !isVerified}
            >
              {[
                isPrimary && 'Primary',
                isSame(address, email) && !isPrimary && 'Sign-up email',
                isVerified ? 'Confirmed' : 'Not confirmed',
                bounces.length > 0 && `Bounced: ${bounces.join(', ')}`,
              ]
                .filter(Boolean)
                .join(', ')}
            </Row>
          );
        })}
        {!emails.some((entry) => isSame(entry.email, email)) && (
          <Row name={email}>Sign-up email, removed</Row>
        )}
      </Group>

      <Group title="Ways to sign in">
        <Row name="Password">{verifierSetAt ? 'Set' : 'Not set'}</Row>
        {passkeys?.map(({ credentialId, name, lastUsedAt }) => (
          <Row key={credentialId} name={`Passkey: ${name}`}>
            {lastUsedAt ? (
              <>
                Used <Ago at={lastUsedAt} />
              </>
            ) : (
              'Never used'
            )}
          </Row>
        ))}
        {linkedAccounts?.map(({ providerId, authAt }) => (
          <Row
            key={providerId}
            name={PROVIDER_NAMES[providerId!] ?? `Provider ${providerId}`}
          >
            Linked <Ago at={authAt} />
          </Row>
        ))}
      </Group>

      <Group title="Second step and recovery">
        <Row name="Authenticator app">
          {activeTotp ? (
            <>
              Added <Ago at={activeTotp.createdAt} />
            </>
          ) : (
            'Off'
          )}
        </Row>
        <Row name="Backup codes">
          {backupCodes?.reduce((sum, { count }) => sum + count, 0) ?? 0} left
        </Row>
        <Row name="Recovery phone">
          {recoveryPhone?.some(({ exists }) => exists)
            ? `Ends in ${recoveryPhone.find(({ exists }) => exists)?.lastFourDigits ?? 'unknown'}`
            : 'None'}
        </Row>
        <Row name="Recovery key">
          {!recoveryKey ? (
            'None'
          ) : !recoveryKey.enabled ? (
            'Disabled'
          ) : !recoveryKey.verifiedAt ? (
            'Not confirmed'
          ) : (
            <>
              Created <Ago at={recoveryKey.createdAt} />
            </>
          )}
        </Row>
      </Group>

      <Guard features={[AdminPanelFeature.ConnectedServices]}>
        <Group title="Signed in now">
          {attachedClients?.length ? (
            attachedClients.map((client, index) => (
              <Row key={index} name={client.name || 'Unnamed session'}>
                <Ago
                  at={client.lastAccessTime ?? client.approximateLastAccessTime}
                />
              </Row>
            ))
          ) : (
            <Row name="No sessions">{null}</Row>
          )}
        </Group>
      </Guard>

      <Group title="Relying parties">
        {subscriptions?.map(({ subscriptionId, productName, status }) => (
          <Row key={subscriptionId} name={productName}>
            Subscription {status}
          </Row>
        ))}
        <Guard features={[AdminPanelFeature.RelayAccountDetails]}>
          <Row name="Relay" warn={relay?.status === 'error'}>
            {relay?.status === 'found'
              ? [`${relay.totalMasks ?? 0} masks`, relay.state]
                  .filter(Boolean)
                  .join(', ')
              : relay?.status === 'none'
                ? 'No account'
                : relay?.status === 'error'
                  ? 'Lookup failed'
                  : 'Lookup is off'}
          </Row>
        </Guard>
        <Guard features={[AdminPanelFeature.ConnectedServices]}>
          {accountAuthorizations?.map(
            ({ clientId, service, scope, deauthorizedAt }) => (
              <Row key={`${clientId}-${service}-${scope}`} name={service}>
                {deauthorizedAt ? 'Authorization removed' : 'Authorized'}
              </Row>
            )
          )}
        </Guard>
      </Group>
    </aside>
  );
};

export default AccountState;
