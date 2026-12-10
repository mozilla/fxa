/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { useForm } from 'react-hook-form';
import LoadingSpinner, {
  SpinnerType,
} from 'fxa-react/components/LoadingSpinner';
import { FtlMsg } from 'fxa-react/lib/utils';
import { Banner } from '../../Banner';
import InputPassword from '../../InputPassword';
import {
  PasskeySyncConfirmImage,
  PasskeySyncOfferImage,
  PasskeySyncRetryImage,
} from '../../images';
import { useFtlMsgResolver } from '../../../models';

export type PagePasskeySyncOfferProps = {
  onSubmit: (password: string) => void;
  onNotNow: () => void;
  isSubmitting: boolean;
  /** False while a sealed wrap waits to be sent again, which needs no key. */
  needsPassword: boolean;
  passwordError?: string;
  banner: {
    type: 'success' | 'warning' | 'error';
    heading: string;
    description?: string;
  };
  graphic: 'offer' | 'confirm' | 'retry';
};

const GRAPHICS = {
  offer: PasskeySyncOfferImage,
  confirm: PasskeySyncConfirmImage,
  retry: PasskeySyncRetryImage,
};

const PASSWORD_ERROR_ID = 'passkey-sync-offer-password-error';

export const PagePasskeySyncOffer = ({
  onSubmit,
  onNotNow,
  isSubmitting,
  needsPassword,
  passwordError,
  banner,
  graphic,
}: PagePasskeySyncOfferProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const { formState, handleSubmit, register } = useForm<{ password: string }>({
    defaultValues: { password: '' },
  });
  const errorText =
    passwordError ??
    (formState.errors.password
      ? ftlMsgResolver.getMsg(
          'passkey-sync-offer-password-required',
          'Enter your password'
        )
      : undefined);
  const Graphic = GRAPHICS[graphic];

  return (
    <div
      className="max-w-lg mx-auto mt-6 p-10 tablet:my-10 flex flex-col bg-box shadow tablet:rounded-xl nova:rounded-2xl nova:mx-4 nova:[@media(min-width:34rem)]:mx-auto border border-transparent"
      data-testid="page-passkey-sync-offer"
    >
      {/* Keyed so a change of type mounts a fresh node and is announced. */}
      <Banner
        key={banner.type}
        type={banner.type}
        content={{
          localizedHeading: banner.heading,
          localizedDescription: banner.description,
        }}
      />

      <Graphic className="mx-auto my-6 h-28 w-auto" />

      <FtlMsg id="passkey-sync-offer-heading">
        <h2 className="text-xl font-heading mb-2">
          Use this passkey for sync too?
        </h2>
      </FtlMsg>
      <FtlMsg id="passkey-sync-offer-description">
        <p className="text-sm mb-6">
          Enter your password one time. After that, this passkey signs you in to
          sync without it.
        </p>
      </FtlMsg>

      <form
        noValidate
        onSubmit={handleSubmit(({ password }) => onSubmit(password))}
      >
        {errorText && (
          <Banner
            type="error"
            bannerId={PASSWORD_ERROR_ID}
            content={{ localizedHeading: errorText }}
          />
        )}
        {needsPassword && (
          <InputPassword
            label={ftlMsgResolver.getMsg(
              'passkey-sync-offer-password-label',
              'Password'
            )}
            prefixDataTestId="passkey-sync-offer-password"
            disabled={isSubmitting}
            registration={register('password', { required: true })}
            ariaDescribedBy={errorText ? PASSWORD_ERROR_ID : undefined}
            {...{ errorText }}
          />
        )}
        <button
          type="submit"
          className="cta-primary cta-xl w-full mt-4 flex items-center justify-center gap-2"
          data-testid="passkey-sync-offer-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              {/* LoadingSpinner always sets aria-label; the text label covers it. */}
              <span aria-hidden>
                <LoadingSpinner
                  spinnerType={SpinnerType.White}
                  imageClassName="w-4 h-4 animate-spin"
                />
              </span>
              <FtlMsg id="passkey-sync-offer-submitting">
                Confirm with your passkey…
              </FtlMsg>
            </>
          ) : (
            <FtlMsg id="passkey-sync-offer-submit">Turn on</FtlMsg>
          )}
        </button>
      </form>

      <div className="mt-6 text-sm text-center">
        <FtlMsg id="passkey-sync-offer-not-now">
          <button
            type="button"
            className="link-blue disabled:no-underline disabled:text-grey-500 dark:disabled:text-grey-300 nova:disabled:text-disabled disabled:cursor-wait"
            onClick={onNotNow}
            data-testid="passkey-sync-offer-not-now"
            disabled={isSubmitting}
          >
            Not now
          </button>
        </FtlMsg>
      </div>
    </div>
  );
};

export default PagePasskeySyncOffer;
