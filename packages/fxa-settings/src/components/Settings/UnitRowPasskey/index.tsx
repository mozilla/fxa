/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import UnitRow, { UnitRowProps } from '../UnitRow';
import {
  useAccount,
  useAlertBar,
  useFtlMsgResolver,
  useConfig,
} from '../../../models';
import { FtlMsg } from 'fxa-react/lib/utils';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { PasskeySubRow } from '../SubRow';
import { isWebAuthnSupported } from '../../../lib/passkeys/webauthn';
import { PASSKEY_SUPPORT_URL } from '../../../lib/passkeys/constants';
import { unsupportedPasskeyMessage } from '../../../lib/passkeys/unsupported-message';
import { Banner } from '../../Banner';

export const UnitRowPasskey = () => {
  const account = useAccount();
  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const config = useConfig();
  const maxPasskeys = config.passkeys.maxPerUser;
  const passkeys = account.passkeys;
  const hasPasskeys = passkeys.length > 0;
  const isAtLimit = passkeys.length >= maxPasskeys;
  const webAuthnSupported = isWebAuthnSupported();

  const conditionalUnitRowProps: Partial<UnitRowProps> = hasPasskeys
    ? {
        statusIcon: 'checkmark',
        headerValue: ftlMsgResolver.getMsg('passkey-row-enabled', 'Enabled'),
      }
    : {
        statusIcon: 'alert',
        defaultHeaderValueText: ftlMsgResolver.getMsg(
          'passkey-row-not-set',
          'Not set'
        ),
      };

  const getSubRows = () => (
    <>
      {webAuthnSupported && isAtLimit && (
        <Banner
          bannerId="passkey-max-limit-banner"
          type="warning"
          className="mb-2"
          content={{
            localizedDescription: ftlMsgResolver.getMsg(
              'passkey-row-max-limit-banner',
              `You’ve used all ${maxPasskeys} passkeys. Delete a passkey to create a new one.`,
              { count: maxPasskeys }
            ),
          }}
        />
      )}
      {hasPasskeys && (
        // Safari with VoiceOver drops list semantics under list-style: none.
        // eslint-disable-next-line jsx-a11y/no-redundant-roles
        <ul role="list">
          {passkeys.map((passkey) => (
            <li key={passkey.credentialId}>
              <PasskeySubRow passkey={passkey} />
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const learnMoreLink = (
    <FtlMsg id="passkey-row-info-link-2">
      <LinkExternal href={PASSKEY_SUPPORT_URL} className="link-blue text-sm">
        Learn more
      </LinkExternal>
    </FtlMsg>
  );

  return (
    <UnitRow
      header={ftlMsgResolver.getMsg('passkey-row-header', 'Passkeys')}
      headerId="passkeys"
      prefixDataTestId="passkey"
      ctaText={ftlMsgResolver.getMsg('passkey-row-action-create', 'Create')}
      ctaAriaLabel={ftlMsgResolver.getMsg(
        'passkey-row-action-create-label',
        'Create passkey'
      )}
      ctaGleanDataAttrs={{
        id: webAuthnSupported
          ? 'account_pref_passkey_create_submit'
          : 'account_pref_passkey_create_unsupported',
      }}
      route={
        webAuthnSupported && !isAtLimit ? '/settings/passkeys/add' : undefined
      }
      revealModal={
        !webAuthnSupported
          ? () =>
              alertBar.error(
                unsupportedPasskeyMessage(),
                undefined,
                'account_pref_passkey_unsupported'
              )
          : undefined
      }
      disabled={webAuthnSupported && isAtLimit}
      disabledDescribedBy="passkey-max-limit-banner"
      disabledReason={ftlMsgResolver.getMsg(
        'passkey-row-max-limit-disabled-reason',
        "You've reached the maximum number of passkeys."
      )}
      {...conditionalUnitRowProps}
      subRows={getSubRows()}
    >
      <FtlMsg id="passkey-row-description">
        <p className="text-sm my-2">
          Make sign in easier and more secure by using your phone or other
          supported device to get into your account.
        </p>
      </FtlMsg>
      <div className="mt-2">{learnMoreLink}</div>
    </UnitRow>
  );
};

export default UnitRowPasskey;
