/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ERRNO } from '@fxa/accounts/errors';
import PagePasskeySyncOffer, { PagePasskeySyncOfferProps } from '.';
import type { PasskeySyncOfferLocationState } from './constants';
import { SETTINGS_PATH } from '../../../constants';
import { AuthUiErrors } from '../../../lib/auth-errors/auth-errors';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';
import { useNavigateWithQuery } from '../../../lib/hooks/useNavigateWithQuery';
import { usePasskeyWrapCreation } from '../../../lib/passkeys/wrap/use-passkey-wrap-creation';
import { useAlertBar, useFtlMsgResolver } from '../../../models';

const SURFACE = 'passkey_create';

/**
 * Offers passwordless sync right after a passkey is created in Settings. The
 * passkey already exists, so every exit lands in Settings with an alert that
 * says so. After a reload there is no state, and the page leaves silently.
 */
const PagePasskeySyncOfferContainer = () => {
  const location = useLocation();
  const navigateWithQuery = useNavigateWithQuery();
  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const { isCreating, hasPendingRetry, createFromPassword } =
    usePasskeyWrapCreation();
  const [problem, setProblem] = useState<PagePasskeySyncOfferProps['banner']>();
  const [passwordError, setPasswordError] = useState<string>();
  // Remounts the form, which is the only way to clear its password field.
  const [formKey, setFormKey] = useState(0);

  const navigate = useNavigate();
  // Read once, then dropped from the history entry: the browser keeps
  // location state across a reload, and the offer must not show again.
  const [state] = useState(
    () => location.state as PasskeySyncOfferLocationState | null
  );
  const hasOfferState = !!location.state?.credentialId;
  useEffect(() => {
    if (hasOfferState) {
      // Other keys stay: ScrollToTop writes its marker back when it is gone.
      const { credentialId, prfEval, ...rest } = location.state;
      navigate(location, { replace: true, state: rest });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasOfferState]);
  const hasState = !!state?.credentialId && !!state.prfEval?.first;

  const goToSettings = useCallback(() => {
    navigateWithQuery(SETTINGS_PATH + '#security', { replace: true });
  }, [navigateWithQuery]);

  useEffect(() => {
    if (!hasState) {
      goToSettings();
    }
  }, [hasState, goToSettings]);

  useGleanView(
    () =>
      GleanMetrics.passkey.upgradePromptView({ event: { reason: SURFACE } }),
    hasState
  );

  const recordError = (label: string) =>
    GleanMetrics.passkey.upgradePromptFrontendError({
      event: { reason: `${SURFACE}_${label}` },
    });

  const dismissed = (description?: string) => ({
    type: 'warning' as const,
    heading: ftlMsgResolver.getMsg(
      'passkey-sync-offer-error-dismissed',
      'Passkey confirmation didn’t finish'
    ),
    description,
  });

  const onSubmit = async (password: string) => {
    if (!state) {
      return;
    }
    const outcome = await createFromPassword(
      { credentialId: state.credentialId, prfEval: state.prfEval, password },
      () => {
        GleanMetrics.passkey.upgradePromptSubmit({
          event: { reason: SURFACE },
        });
        setPasswordError(undefined);
      }
    );
    switch (outcome?.status) {
      case undefined:
        return;
      case 'wrong_password':
        setPasswordError(
          getLocalizedErrorMessage(
            ftlMsgResolver,
            AuthUiErrors.INCORRECT_PASSWORD
          )
        );
        return;
      case 'prompt_dismissed':
        recordError('cancelled');
        setProblem(
          dismissed(
            ftlMsgResolver.getMsg(
              'passkey-sync-offer-error-dismissed-description',
              'Enter your password and confirm with your passkey to try again.'
            )
          )
        );
        setFormKey((key) => key + 1);
        return;
      case 'retryable':
        recordError(
          !outcome.error
            ? 'cancelled'
            : outcome.error.errno === ERRNO.THROTTLED
              ? 'throttled'
              : 'unexpected'
        );
        setProblem(
          outcome.error
            ? {
                type: 'error',
                heading: getLocalizedErrorMessage(
                  ftlMsgResolver,
                  outcome.error
                ),
              }
            : dismissed()
        );
        return;
      case 'stored':
        GleanMetrics.passkey.upgradePromptSuccess({
          event: { reason: SURFACE },
        });
        alertBar.success(
          ftlMsgResolver.getMsg(
            'passkey-sync-offer-success-alert',
            'Passkey created and enabled for sync sign-in'
          )
        );
        break;
      case 'failed':
        recordError('unexpected');
        alertBar.error(
          // With no errno from the server, the wrap may be stored.
          outcome.error?.errno === AuthUiErrors.UNEXPECTED_ERROR.errno
            ? ftlMsgResolver.getMsg(
                'passkey-sync-offer-unconfirmed-alert',
                'Passkey created, but we couldn’t confirm it’s enabled for sync sign-in. You might need your password next time.'
              )
            : ftlMsgResolver.getMsg(
                'passkey-sync-offer-failed-alert',
                'Passkey created, but we couldn’t enable it for sync sign-in. You’ll need your password next time.'
              )
        );
        break;
    }
    goToSettings();
  };

  const onNotNow = () => {
    GleanMetrics.passkey.upgradePromptNotnow({ event: { reason: SURFACE } });
    alertBar.success(
      ftlMsgResolver.getMsg('page-passkey-add-success', 'Passkey created')
    );
    goToSettings();
  };

  if (!hasState) {
    return null;
  }

  return (
    <PagePasskeySyncOffer
      key={formKey}
      onSubmit={onSubmit}
      onNotNow={onNotNow}
      isSubmitting={isCreating}
      needsPassword={!hasPendingRetry}
      passwordError={passwordError}
      banner={
        problem ?? {
          type: 'success',
          heading: ftlMsgResolver.getMsg(
            'passkey-sync-offer-created-banner',
            'Passkey created'
          ),
        }
      }
      graphic={isCreating ? 'confirm' : problem ? 'retry' : 'offer'}
    />
  );
};

export default PagePasskeySyncOfferContainer;
