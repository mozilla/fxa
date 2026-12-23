/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ReactComponent as IconCloseLegacy } from '@fxa/shared/assets/images/close.svg';
import { FtlMsg } from 'fxa-react/lib/utils';
import GleanMetrics from '../../lib/glean';
import { Constants } from '../../lib/constants';
import { ReactComponent as KeyLegacy } from './key.svg';
import { ReactComponent as PhoneLegacy } from './phone-star-icon.svg';
import { ReactComponent as KeyNova } from '../images/nova/recovery-key-promo.min.svg';
import { ReactComponent as PhoneNova } from '../images/nova/recovery-phone-promo.min.svg';
import { useFtlMsgResolver } from '../../models';
import LinkExternal from 'fxa-react/components/LinkExternal';
import { ReactComponent as Close } from '../Icons/nova/close.min.svg';
import { withNova } from '../../lib/nova';

const IconClose = withNova(IconCloseLegacy, Close);
const KeyImage = withNova(KeyLegacy, KeyNova);
const PhoneImage = withNova(PhoneLegacy, PhoneNova);

const PromoKeys: { [key: string]: string } = {
  'account-recovery-dismissed':
    Constants.DISABLE_PROMO_ACCOUNT_RECOVERY_KEY_BANNER,
  'recovery-phone-dismissed': Constants.DISABLE_PROMO_RECOVERY_PHONE_BANNER,
};

type DismissKey = keyof typeof PromoKeys;

type PromotionBannerProps = {
  Image: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  ctaText: string;
  heading: string;
  description: string;
  route: string;
  dismissKey: DismissKey;
  metricsKey: string;
  link?: string;
  linkText?: string;
};

export const AccountRecoveryKeyPromoBanner = () => {
  const ftlMsgResolver = useFtlMsgResolver();

  return (
    <PromotionBanner
      Image={KeyImage}
      ctaText={ftlMsgResolver.getMsg(
        'account-recovery-notification-cta',
        'Create'
      )}
      heading={ftlMsgResolver.getMsg(
        'account-recovery-notification-header-value',
        'Don’t lose your data if you forget your password'
      )}
      description={ftlMsgResolver.getMsg(
        'account-recovery-notification-header-description',
        'Create an account recovery key to restore your sync browsing data if you ever forget your password.'
      )}
      route="/settings/account_recovery"
      dismissKey="account-recovery-dismissed"
      metricsKey="create_recovery_key"
    />
  );
};

export const RecoveryPhonePromoBanner = () => {
  const ftlMsgResolver = useFtlMsgResolver();

  return (
    <PromotionBanner
      Image={PhoneImage}
      ctaText={ftlMsgResolver.getMsg(
        'recovery-phone-promo-cta',
        'Add recovery phone'
      )}
      heading={ftlMsgResolver.getMsg(
        'recovery-phone-promo-heading',
        'Add extra protection to your account with a recovery phone'
      )}
      description={ftlMsgResolver.getMsg(
        'recovery-phone-promo-description',
        'Now you can sign in with a one-time-password via SMS if you can’t use your two-step authenticator app.'
      )}
      route="/settings/recovery_phone/setup"
      dismissKey="recovery-phone-dismissed"
      metricsKey="add_recovery_phone"
      link="https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication"
      linkText={ftlMsgResolver.getMsg(
        'recovery-phone-promo-info-link',
        'Learn more about recovery and SIM swap risk'
      )}
    />
  );
};

const PromotionBanner = ({
  Image,
  ctaText,
  heading,
  description,
  dismissKey,
  route,
  metricsKey,
  link,
  linkText,
}: PromotionBannerProps) => {
  const location = useLocation();
  // This value is used to animate the banner out of view when the user dismisses it.
  const [isClosing, setIsClosing] = useState(false);
  const sentMetric = useRef(false);

  const storageKey = PromoKeys[dismissKey];

  // Parent determines if the banner should be rendered, including check for dismissed status in local storage
  // We start out visible by default
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    if (visible && !sentMetric.current) {
      // We have to manually emit the custom view event here because the promo banner is not a page
      switch (metricsKey) {
        case 'add_recovery_phone':
          GleanMetrics?.accountBanner?.addRecoveryPhoneView();
          break;
        case 'create_recovery_key':
          GleanMetrics?.accountBanner?.createRecoveryKeyView();
          break;
        default:
          break;
      }
    }
  }, [metricsKey, visible]);

  const showLink = !!(link && linkText);

  return !visible ? null : (
    // transparent border is for Windows high-contrast mode
    <div
      className={`relative flex flex-col mobileLandscape:flex-row mobileLandscape:items-center gap-4 p-5 rounded-lg nova:rounded-2xl nova:shadow bg-gradient-to-tr from-blue-600/10 to-purple-500/10 nova:bg-none nova:bg-box nova:mx-4 nova:tablet:mx-0
         transition-transform border border-transparent duration-300 ease-in-out ${
           isClosing ? 'translate-x-full' : 'translate-x-0'
         }`}
    >
      <FtlMsg id="promo-banner-dismiss-button" attrs={{ 'aria-label': true }}>
        <button
          type="button"
          aria-label="Dismiss banner"
          data-testid={`close-${dismissKey}`}
          onClick={() => {
            if (storageKey) localStorage.setItem(storageKey, 'true');
            setIsClosing(true);
            setTimeout(() => setVisible(false), 300);
          }}
          className="absolute top-3 end-1 nova:end-3 p-2 nova:rounded-full nova:transition-colors nova:hover:bg-hover-tint nova:active:bg-hover-tint nova:focus-visible:focus-ring"
          data-glean-id={`account_banner_${metricsKey}_dismiss`}
        >
          <IconClose
            className="text-black dark:text-grey-100 nova:text-default w-4 h-4"
            aria-hidden
          />
        </button>
      </FtlMsg>
      <Image
        aria-hidden
        className="h-20 w-auto shrink-0 self-center mobileLandscape:h-28"
      />
      <div className="flex flex-col grow text-sm">
        <p className="font-bold pe-8">{heading}</p>
        <p>{description}</p>
        <div className="flex flex-row flex-wrap items-center gap-4 mt-3">
          <Link
            className="cta-neutral cta-base cta-base-p text-sm transition-standard"
            to={`${route}${location.search ?? ''}`}
            data-testid={`submit_${metricsKey}`}
            data-glean-id={`account_banner_${metricsKey}_submit`}
          >
            {ctaText}
          </Link>
          {showLink && (
            <LinkExternal href={link} className="link-grey">
              {linkText}
            </LinkExternal>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromotionBanner;
