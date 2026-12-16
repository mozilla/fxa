/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import * as Sentry from '@sentry/react';
import ScanQR from '.';
import {
  AuthorityState,
  Integration,
  PairingAuthorityIntegration,
  useAuthClient,
  useConfig,
  useSwitchIntegration,
} from '../../../../models';
import {
  UseFxAStatusResult,
  useNavigateWithQuery,
} from '../../../../lib/hooks';
import GleanMetrics from '../../../../lib/glean';
import firefox from '../../../../lib/channels/firefox';
import { Constants } from '../../../../lib/constants';
import { hardNavigate } from 'fxa-react/lib/utils';
import LoadingSpinner from 'fxa-react/components/LoadingSpinner';
import { getPairingAccount } from '../../../../lib/pairing/pairing-account';
import { pairingRequiresTotp } from '../../../../lib/pairing/totp-gate';

export const SIGNED_IN_POLL_MS = 5_000;

type ScanQRContainerProps = {
  integration: Integration;
  fxaStatusResult: UseFxAStatusResult;
};

/**
 * Owns the pairing channel for the authority. Mints a channel once any TOTP
 * check passes, so the QR always scans to one that exists on the channel
 * server. The channel then outlives this page — the authority moves on while
 * the supplicant is still joining — so it is only torn down when creation
 * itself fails or the user skips pairing.
 */
const AuthorityScanQR = ({
  integration,
  fxaStatusResult,
}: ScanQRContainerProps) => {
  const navigateWithQuery = useNavigateWithQuery();
  const navigate = useNavigate();
  const switchIntegration = useSwitchIntegration();
  const authClient = useAuthClient();
  const config = useConfig();
  const [qrCodeValue, setQrCodeValue] = useState('');
  // A 2FA account enters its code before the channel opens.
  const [totpChecked, setTotpChecked] = useState(false);

  if (!(integration instanceof PairingAuthorityIntegration)) {
    throw new Error(
      'Invalid integration type. Expected PairingAuthorityIntegration.'
    );
  }
  if (integration.isFirefoxMobileClient()) {
    throw new Error('Mobile to desktop not supported!');
  }

  // Approving a sign-in needs a signed-in browser, and Firefox does not tell
  // the page when the user signs out of sync. A reload, or the retry from the
  // timeout page, is where that shows up, so the channel waits on fxa_status.
  const { fxaStatusState } = fxaStatusResult;
  const signedInUser = fxaStatusResult.fxaStatus?.signedInUser;
  const isSignedIn = !!(signedInUser?.sessionToken && signedInUser.verified);
  // Firefox for Android has no fxaccounts:pair_oauth_finish and says so by
  // leaving `pairing` out of fxa_status. With "Desktop site" on, its user agent
  // is a desktop one, so the capability is the only thing that tells it apart.
  const canApprove = !!fxaStatusResult.fxaStatus?.capabilities.pairing;

  useEffect(() => {
    if (
      fxaStatusState === 'pending' ||
      !isSignedIn ||
      !canApprove ||
      totpChecked
    ) {
      return;
    }
    const { sessionToken, totpVerifiedAt } = getPairingAccount(signedInUser);
    let cancelled = false;
    pairingRequiresTotp(authClient, sessionToken, {
      verifiedAt: totpVerifiedAt,
      maxAgeMs: config.pairing.totpMaxAgeMinutes * 60 * 1000,
    }).then((required) => {
      if (cancelled) {
        return;
      }
      if (required) {
        navigateWithQuery('/pair/authority/totp', { replace: true });
        return;
      }
      setTotpChecked(true);
    });

    return () => {
      cancelled = true;
    };
  }, [
    authClient,
    config,
    navigateWithQuery,
    fxaStatusState,
    isSignedIn,
    canApprove,
    signedInUser,
    totpChecked,
  ]);

  useEffect(() => {
    if (fxaStatusState === 'pending') {
      return;
    }
    if (!isSignedIn) {
      // /pair owns the signed-out desktop: it starts the sync sign-in and
      // comes back here once the browser has an account again.
      switchIntegration(`/pair${window.location.search}`);
      return;
    }
    if (!canApprove) {
      // /pair and the settings promo keep these browsers out, so getting here
      // means an entry point missed one. The extras are what could tell a
      // phone from a desktop without the user agent.
      Sentry.captureMessage('Pairing scan_qr reached without capability', {
        extra: {
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          maxTouchPoints: navigator.maxTouchPoints,
          pointerCoarse: window.matchMedia?.('(pointer: coarse)').matches,
          hoverNone: window.matchMedia?.('(hover: none)').matches,
          hasOrientation: 'orientation' in window,
          pairingVersion:
            fxaStatusResult.fxaStatus?.capabilities.pairingVersion,
          fxaStatusState,
        },
      });
      navigateWithQuery('/pair/unsupported', { replace: true });
      return;
    }
    if (!totpChecked) {
      return;
    }

    // This exit ends the flow, so the channel goes with it. Leave either way:
    // a channel that will not close must not strand the user here.
    const giveUp = async (reason: 'timeout' | 'unknown') => {
      try {
        await integration.destroy();
      } catch (err) {
        Sentry.captureException(err);
      }
      navigateWithQuery('/pair/authority/timeout_and_cancel', {
        state: { reason, cause: integration.failureCause },
      });
    };

    integration.onStateChange = (state: AuthorityState) => {
      switch (state) {
        case AuthorityState.WaitingForAuthorizations:
          navigateWithQuery('/pair/authority/continue_on_mobile');
          break;
        case AuthorityState.Failed:
          giveUp('unknown');
          break;
        default:
          // Connecting and WaitingForMetadata both resolve on this page.
          break;
      }
    };

    // The resumable socket keeps the channel alive, so the page ends itself.
    let active = true;
    let qrTimer: number | undefined;
    (async () => {
      try {
        await integration.createChannel();
        setQrCodeValue(integration.getPairUrl('2'));
        if (active) {
          qrTimer = window.setTimeout(
            () => giveUp('timeout'),
            config.pairing.qrTimeoutMinutes * 60 * 1000
          );
        }
      } catch (err) {
        setQrCodeValue('');
        Sentry.captureException(err);
        // A half-created channel is unusable downstream, so this is the one
        // path that closes it. Guarded because effect code cannot let the
        // rejection escape.
        await integration.destroy().catch((e) => Sentry.captureException(e));
      }
    })();

    return () => {
      // Unsubscribe only — the channel outlives this page for continue_on_mobile.
      active = false;
      window.clearTimeout(qrTimer);
      integration.onStateChange = null;
    };
  }, [
    config.pairing.qrTimeoutMinutes,
    integration,
    navigateWithQuery,
    switchIntegration,
    fxaStatusState,
    fxaStatusResult.fxaStatus?.capabilities.pairingVersion,
    isSignedIn,
    canApprove,
    totpChecked,
  ]);

  useEffect(() => {
    if (!isSignedIn) {
      return;
    }
    // Firefox sends nothing to the page on a sync sign-out, so a QR already on
    // screen only learns of one by asking again.
    let active = true;
    const timer = window.setInterval(async () => {
      const status = await firefox.fxaStatus({
        context: Constants.OAUTH_CONTEXT,
        isPairing: true,
        service: Constants.SYNC_SERVICE,
      });
      if (!active) {
        return;
      }
      // Silence counts as signed out: a sign-out resets Firefox's FxA root
      // pref, so a page on a non-production FxA loses its channel entirely.
      const user = status?.signedInUser;
      if (user?.sessionToken && user.verified) {
        return;
      }
      window.clearInterval(timer);
      // Nobody is left to approve a scan of this QR, so the channel goes too.
      integration.destroy().catch((err) => Sentry.captureException(err));
      switchIntegration(`/pair${window.location.search}`);
    }, SIGNED_IN_POLL_MS);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [integration, isSignedIn, switchIntegration]);

  const onSkip = () => {
    GleanMetrics.dtmDesktop.qrSkip();
    // Skipping ends the flow, so the channel goes with it. `destroy()` drops
    // the state handler first, so the close cannot route to the timeout page.
    // Not awaited: a channel that will not close must not hold the user here.
    integration.destroy().catch((err) => Sentry.captureException(err));
    // Settings is the exit from every pairing promo, so the pairing query
    // parameters stop here rather than following the user there.
    navigate('/settings');
  };

  // Nothing of the QR card shows until the TOTP check settles, so a 2FA
  // account is not shown a code it is about to be routed away from.
  if (!totpChecked) {
    return <LoadingSpinner fullScreen />;
  }

  return <ScanQR {...{ qrCodeValue, onSkip }} />;
};

const ScanQRContainer = (props: ScanQRContainerProps) => {
  // A client-side return to this page, such as Back after Skip, arrives with
  // the integration built for the page it left, and only a full load builds
  // the pairing one. Decided once at mount, so an integration rebuilt while
  // the reload is pending cannot open a channel the reload then abandons.
  const [needsReload] = useState(
    () => !(props.integration instanceof PairingAuthorityIntegration)
  );
  useEffect(() => {
    if (needsReload) {
      hardNavigate('/pair/authority/scan_qr', {}, true, true);
    }
  }, [needsReload]);

  if (needsReload) {
    return <LoadingSpinner fullScreen />;
  }
  return <AuthorityScanQR {...props} />;
};

export default ScanQRContainer;
