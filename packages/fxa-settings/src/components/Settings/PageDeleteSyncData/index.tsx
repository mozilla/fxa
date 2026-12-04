/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { SETTINGS_PATH } from '../../../constants';
import {
  clearSignedInAccountUid,
  JwtTokenCache,
  MfaOtpRequestCache,
  sessionToken,
  setSigningOut,
} from '../../../lib/cache';
import firefox from '../../../lib/channels/firefox';
import GleanMetrics from '../../../lib/glean';
import { flushGlean } from '../../../lib/glean/flush';
import { useGleanView } from '../../../lib/glean/useGleanView';
import { useMfaErrorHandler, useNavigateWithQuery } from '../../../lib/hooks';
import { MfaReason } from '../../../lib/types';
import {
  AttachedClient,
  useAccount,
  useAlertBar,
  useFtlMsgResolver,
} from '../../../models';
import { MfaGuard } from '../MfaGuard';
import FlowDeleteSyncDataConfirmPwd from '../FlowDeleteSyncDataConfirmPwd';
import FlowDeleteSyncDataDevices, {
  SyncCapableDevice,
} from '../FlowDeleteSyncDataDevices';
import {
  disconnectWithRetry,
  getSyncCapableDevices,
  leavesDevicesSignedIn,
} from './utils';

export const MfaGuardPageDeleteSyncData = () => (
  <MfaGuard requiredScope="sync_data" reason={MfaReason.deleteSyncData}>
    <PageDeleteSyncData />
  </MfaGuard>
);

export type PageDeleteSyncDataProps = {
  /** Defaults to the account's sync-capable attached clients. */
  syncCapableDevices?: SyncCapableDevice[];
};

export const PageDeleteSyncData = ({
  syncCapableDevices,
}: PageDeleteSyncDataProps) => {
  const account = useAccount();
  const alertBar = useAlertBar();
  const ftlMsgResolver = useFtlMsgResolver();
  const handleMfaError = useMfaErrorHandler();
  const navigateWithQuery = useNavigateWithQuery();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [isLoading, setIsLoading] = useState(false);

  useGleanView(GleanMetrics.deleteSyncData.passwordView, currentStep === 1);
  useGleanView(GleanMetrics.deleteSyncData.devicesView, currentStep === 2);

  const devices =
    syncCapableDevices ?? getSyncCapableDevices(account.attachedClients);

  const localizedPageTitle = ftlMsgResolver.getMsg(
    'delete-sync-data-page-title',
    'Delete synced data'
  );
  const localizedBackButtonTitle = ftlMsgResolver.getMsg(
    'delete-sync-data-back-button-title',
    'Back to settings'
  );

  const localizedSuccess = ftlMsgResolver.getMsg(
    'delete-sync-data-success',
    'Your synced data has been deleted from Mozilla’s servers.'
  );
  const localizedSuccessStillSignedIn = ftlMsgResolver.getMsg(
    'delete-sync-data-success-still-signed-in',
    'Your synced data has been deleted from Mozilla’s servers. Data will sync back wherever you’re still signed in.'
  );
  const localizedSignOutError = ftlMsgResolver.getMsg(
    'delete-sync-data-sign-out-error',
    'Your synced data has been deleted from Mozilla’s servers. We couldn’t sign out of some devices. Try again later.'
  );
  const localizedDeleteError = ftlMsgResolver.getMsg(
    'delete-sync-data-error',
    'We couldn’t delete your synced data from Mozilla’s servers. Try again later.'
  );

  const goHome = () =>
    navigateWithQuery(`${SETTINGS_PATH}#data-collection`, { replace: true });

  const signOut = async (client: AttachedClient) => {
    await disconnectWithRetry((c) => account.disconnectClient(c), client);
    GleanMetrics.accountPref.deviceSignout({
      event: { reason: 'sync_data_deletion' },
    });
  };

  /**
   * Deletes first, then signs out, so a failed delete does not sign any devices
   * out. The current device goes last because its record carries the session
   * Settings is running on, so signing it out ends this session.
   *
   * There's an edge case we should consider with (issue #2 to be filed). FxA pushes
   * the disconnect to attached devices, but a device that misses the push keeps
   * syncing until its access token expires, because we don't revoke access tokens
   * (only refresh and session tokens) and even if we did, tokenserver verifies JWTs
   * locally and doesn't know it's been revoked.
   */
  const handleConfirm = async (signOutClients: AttachedClient[]) => {
    setIsLoading(true);

    try {
      await account.deleteSyncData();
    } catch (err) {
      // An expired MFA token re-opens the guard instead of showing an error.
      if (!handleMfaError(err)) {
        GleanMetrics.deleteSyncData.error({
          event: { reason: 'delete_failed' },
        });
        alertBar.error(localizedDeleteError);
      }
      setIsLoading(false);
      return;
    }
    GleanMetrics.deleteSyncData.success();

    const devicesStillSignedIn = leavesDevicesSignedIn(devices, signOutClients);
    const current = signOutClients.find((c) => c.isCurrentSession);
    const others = signOutClients.filter((c) => c !== current);

    const results = await Promise.allSettled(others.map(signOut));
    let signOutFailed = results.some((r) => r.status === 'rejected');

    if (!signOutFailed && current) {
      try {
        await signOut(current);
      } catch {
        signOutFailed = true;
      }
    }

    if (!signOutFailed && current) {
      const token = sessionToken();
      // Mobile dismisses the Settings web view on logout, dropping queued pings.
      await flushGlean();
      // The browser holds this session too and decides what to do on logout;
      // mobile dismisses the Settings web view instead of showing email-first.
      firefox.fxaLogout({ uid: account.uid });
      if (token) {
        JwtTokenCache.clearTokens(token);
        MfaOtpRequestCache.clear(token);
      }
      setSigningOut(true);
      clearSignedInAccountUid();
      // Drops `email` from the query; email-first would otherwise resubmit
      // the account that was just signed out.
      navigate('/', {
        state: {
          deleteSyncDataSuccess: true,
          deleteSyncDataDevicesStillSignedIn: devicesStillSignedIn,
        },
      });
      return;
    }

    if (signOutClients.length > 0) {
      // disconnectClient's cache update can drop devices still signed in, and
      // Settings and this flow read that list. The alerts show either way.
      await account.refresh('clients').catch(() => {});
    }

    if (signOutFailed) {
      GleanMetrics.deleteSyncData.error({
        event: { reason: 'sign_out_failed' },
      });
      alertBar.warning(localizedSignOutError);
    } else if (devicesStillSignedIn) {
      alertBar.warning(localizedSuccessStillSignedIn);
    } else {
      alertBar.success(localizedSuccess);
    }
    goHome();
  };

  const sharedStepProps = {
    localizedBackButtonTitle,
    localizedPageTitle,
  };

  return currentStep === 1 ? (
    <FlowDeleteSyncDataConfirmPwd
      {...sharedStepProps}
      navigateBackward={goHome}
      navigateForward={() => setCurrentStep(2)}
    />
  ) : (
    <FlowDeleteSyncDataDevices
      {...sharedStepProps}
      {...{ devices, isLoading }}
      navigateBackward={() => !isLoading && setCurrentStep(1)}
      onCancel={() => !isLoading && goHome()}
      onConfirm={handleConfirm}
    />
  );
};

export default PageDeleteSyncData;
