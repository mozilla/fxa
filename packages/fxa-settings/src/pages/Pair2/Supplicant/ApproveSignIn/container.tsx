/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useEffect, useRef } from 'react';
import * as Sentry from '@sentry/browser';
import ApproveSignIn from '.';
import {
  Integration,
  PairingSupplicantIntegration,
  SupplicantState,
} from '../../../../models';
import { navigateWithQuery } from '../../../../lib/utilities';
import { usePairingIdleTimeout } from '../../usePairingIdleTimeout';

export const ApproveSignInContainer = ({
  integration,
}: {
  integration: Integration | PairingSupplicantIntegration;
}) => {
  if (!(integration instanceof PairingSupplicantIntegration)) {
    throw new Error(
      'Invalid integration. Expecting instance of PairingSupplicantIntegration'
    );
  }
  if (!integration.remoteMetadata) {
    throw new Error(
      'Invalid integration state. Remote meta data should be populated.'
    );
  }

  const routedInitialState = useRef(false);
  usePairingIdleTimeout(integration, '/pair/supplicant/timeout_and_cancel');

  useEffect(() => {
    const onStateChange = (state: SupplicantState) => {
      switch (state) {
        case SupplicantState.Complete:
          navigateWithQuery('/pair/supplicant/sync_success', {}, true);
          // The OAuth code has arrived, so nothing else crosses the channel.
          integration.destroy().catch((err) => Sentry.captureException(err));
          break;
        case SupplicantState.Failed:
          console.warn('SupplicantState failed', { tags: { state } });
          navigateWithQuery(
            '/pair/supplicant/timeout_and_cancel',
            {
              state: {
                reason: integration.canceledByAuthority
                  ? 'canceled'
                  : 'unknown',
                cause: integration.failureCause,
              },
            },
            true
          );
          break;
        default:
          console.warn('Unexpected state change: ' + state);
          break;
      }
    };
    integration.onStateChange = onStateChange;

    // A fast v2 approval can end the flow before this page subscribes. The ref
    // stops a second navigation when StrictMode runs this effect again.
    if (
      !routedInitialState.current &&
      (integration.state === SupplicantState.Complete ||
        integration.state === SupplicantState.Failed)
    ) {
      routedInitialState.current = true;
      onStateChange(integration.state);
    }

    return () => {
      // Unsubscribe only — the Complete case closes the channel.
      integration.onStateChange = null;
    };
  }, [integration]);

  // Leave even if the channel will not close; the user asked to stop. The
  // reason rides along so the dead-end screen says "Canceled" rather than
  // blaming a timeout the user never waited out.
  const onCancel = async () => {
    try {
      await integration.cancel();
    } catch (err) {
      Sentry.captureException(err);
    }
    navigateWithQuery(
      '/pair/supplicant/timeout_and_cancel',
      { state: { reason: 'canceled' } },
      true
    );
  };

  return (
    <ApproveSignIn
      {...{ remoteMetadata: integration.remoteMetadata, onCancel }}
    />
  );
};

export default ApproveSignInContainer;
