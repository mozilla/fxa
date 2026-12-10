/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { ReactNode } from 'react';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { FtlMsg } from 'fxa-react/lib/utils';
import { PASSKEY_TROUBLESHOOT_URL } from './constants';

export const unsupportedPasskeyMessage = (): ReactNode => (
  <>
    <FtlMsg id="passkey-registration-error-not-supported-v3">
      <span>Your browser or device may not support passkeys.</span>
    </FtlMsg>{' '}
    <FtlMsg id="passkey-registration-error-not-supported-link">
      <LinkExternal
        href={PASSKEY_TROUBLESHOOT_URL}
        className="link-blue"
        gleanDataAttrs={{ id: 'account_pref_passkey_unsupported_learn_more' }}
      >
        Learn more
      </LinkExternal>
    </FtlMsg>
  </>
);

export const passkeyRegistrationErrorMessage = (
  {
    ftlId,
    fallbackText,
    learnMore,
  }: {
    ftlId: string;
    fallbackText: string;
    learnMore: boolean;
  },
  learnMoreGleanId: string
): ReactNode => (
  <>
    <FtlMsg id={ftlId}>
      <span>{fallbackText}</span>
    </FtlMsg>
    {learnMore && (
      <>
        {' '}
        <FtlMsg id="passkey-registration-error-could-not-complete-link">
          <LinkExternal
            href={PASSKEY_TROUBLESHOOT_URL}
            className="link-blue"
            gleanDataAttrs={{ id: learnMoreGleanId }}
          >
            Learn more
          </LinkExternal>
        </FtlMsg>
      </>
    )}
  </>
);
