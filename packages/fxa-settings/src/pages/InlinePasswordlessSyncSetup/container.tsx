/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import GleanMetrics from '../../lib/glean';
import { useGleanView } from '../../lib/glean/useGleanView';
import InlinePasswordlessSyncSetup from '.';
import AppLayout from '../../components/AppLayout';
import { ERRNO } from '@fxa/accounts/errors';
import { getLocalizedErrorMessage } from '../../lib/error-utils';
import type { BannerProps } from '../../components/Banner/interfaces';
import { usePasskeyWrapCreation } from '../../lib/passkeys/wrap/use-passkey-wrap-creation';
import { PASSKEY_TROUBLESHOOT_URL } from '../../lib/passkeys/constants';
import {
  useAlertBar,
  useFtlMsgResolver,
  useSensitiveDataClient,
} from '../../models';

/**
 * Offers to store a passkey wrap after a desktop browser sign-in that needed
 * encryption keys (Sync, for example) and so used a PRF-capable passkey and
 * then a password. Everything it needs was left in `SensitiveDataClient` by
 * those two steps; when any of it is missing (a reload clears it) the page
 * continues to the normal post-sign-in destination.
 *
 * A failed store continues too, with the message queued for the Settings
 * alert bar. The exception is a dismissed or timed-out authenticator prompt:
 * the sealed envelope survives that, so the offer stays up to be retried.
 *
 * Every exit lands in Settings: this page replaces the other post-sign-in
 * promos rather than preceding them.
 */
const InlinePasswordlessSyncSetupContainer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const ftlMsgResolver = useFtlMsgResolver();
  const alertBar = useAlertBar();
  const sensitiveDataClient = useSensitiveDataClient();
  const { isCreating, createFromKb } = usePasskeyWrapCreation();
  const [error, setError] =
    useState<Pick<BannerProps, 'type' | 'content' | 'link'>>();

  // Read once: leaving the route zeroes and drops the client's entry, and
  // the exit to Settings suspends on its chunk with this page still mounted.
  // A live read would have the offer vanish mid-render on the way out.
  const [pendingWrap] = useState(() => sensitiveDataClient.PasskeyWrapData);

  // Leaving the route zeroes the material, so this only has to pick the exit.
  const continueToSettings = useCallback(() => {
    navigate(`/settings${location.search}`, { replace: true });
  }, [location.search, navigate]);

  const isMissingWrapData = !pendingWrap?.kB;
  const surface = pendingWrap?.surface;

  useGleanView(
    () =>
      GleanMetrics.passkey.upgradePromptView({ event: { reason: surface } }),
    !isMissingWrapData
  );

  useEffect(() => {
    if (isMissingWrapData) {
      continueToSettings();
    }
  }, [isMissingWrapData, continueToSettings]);

  const onEnable = useCallback(async () => {
    if (!pendingWrap?.kB) {
      continueToSettings();
      return;
    }
    const outcome = await createFromKb(
      {
        credentialId: pendingWrap.credentialId,
        mfaToken: pendingWrap.mfaToken,
        prfOut: pendingWrap.prfOut,
        kB: pendingWrap.kB,
      },
      () => {
        GleanMetrics.passkey.upgradePromptSubmit({
          event: { reason: surface },
        });
        setError(undefined);
      }
    );
    // A second click, or the user left during the store or the step-up
    // prompt. Everything below is a global side effect — alert bar,
    // navigation — that would land on whatever page they are on now.
    if (!outcome) {
      return;
    }
    if (outcome.status === 'retryable') {
      // The envelope is everything a retry needs, so the material it was
      // sealed from has no reader left. The offer stays on this route, so
      // nothing else will zero it until the user leaves.
      pendingWrap.kB.fill(0);
      pendingWrap.prfOut.fill(0);
      const errorLabel = !outcome.error
        ? 'cancelled'
        : outcome.error.errno === ERRNO.THROTTLED
          ? 'throttled'
          : 'unexpected';
      GleanMetrics.passkey.upgradePromptFrontendError({
        event: { reason: `${surface}_${errorLabel}` },
      });
      setError(
        outcome.error
          ? // A server refusal says when to come back, which is only useful
            // while the button to come back to is still on screen.
            {
              type: 'error',
              content: {
                localizedHeading: getLocalizedErrorMessage(
                  ftlMsgResolver,
                  outcome.error
                ),
              },
            }
          : // A dismissed prompt is the user's own doing, so it carries the
            // same weight and the same help link as a dismissed sign-in.
            {
              type: 'warning',
              content: {
                localizedHeading: ftlMsgResolver.getMsg(
                  'inline-passwordless-sync-setup-error-cancelled',
                  'Passkey confirmation didn’t finish'
                ),
                localizedDescription: ftlMsgResolver.getMsg(
                  'inline-passwordless-sync-setup-error-cancelled-description',
                  'Confirm with your passkey to skip the password next time.'
                ),
              },
              link: {
                url: PASSKEY_TROUBLESHOOT_URL,
                localizedText: ftlMsgResolver.getMsg(
                  'passkey-authentication-trouble-link',
                  'How to use passkeys'
                ),
              },
            }
      );
      return;
    }
    if (outcome.status === 'stored') {
      GleanMetrics.passkey.upgradePromptSuccess({ event: { reason: surface } });
      alertBar.success(
        ftlMsgResolver.getMsg(
          'inline-passwordless-sync-setup-success-alert-v2',
          'This passkey is enabled for sync sign-in'
        )
      );
    } else {
      GleanMetrics.passkey.upgradePromptFrontendError({
        event: { reason: `${surface}_unexpected` },
      });
      // Sign-in already completed, and nothing was stored, so the next Sync
      // sign-in finds no wrap and offers again — whatever the cause was.
      alertBar.error(
        ftlMsgResolver.getMsg(
          'inline-passwordless-sync-setup-error-generic-v2',
          'We couldn’t enable this passkey for sync sign-in. You’ll need your password next time.'
        )
      );
    }
    continueToSettings();
  }, [
    pendingWrap,
    surface,
    createFromKb,
    continueToSettings,
    ftlMsgResolver,
    alertBar,
  ]);

  const onNotNow = useCallback(() => {
    GleanMetrics.passkey.upgradePromptNotnow({ event: { reason: surface } });
    continueToSettings();
  }, [surface, continueToSettings]);

  if (isMissingWrapData) {
    return <AppLayout loading />;
  }

  return (
    <InlinePasswordlessSyncSetup
      onEnable={onEnable}
      onNotNow={onNotNow}
      isEnabling={isCreating}
      error={error}
    />
  );
};

export default InlinePasswordlessSyncSetupContainer;
