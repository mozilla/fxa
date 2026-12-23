/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import * as Sentry from '@sentry/browser';
import { FtlMsgResolver } from 'fxa-react/lib/utils';
import { useNavigate } from 'react-router';

import { AuthUiError, AuthUiErrors } from '../../auth-errors/auth-errors';
import { getLocalizedErrorMessage } from '../../error-utils';
import GleanMetrics from '../../glean';
import { useGleanView } from '../../glean/useGleanView';
import { useMounted } from '../useMounted';
import { useNavigateWithQuery } from '../useNavigateWithQuery';
import { FinishOAuthFlowHandler } from '../../oauth/hooks';
import { handleNavigation } from '../../../pages/Signin/utils';
import { toSigninFacts } from '../../../pages/Signin/routeSignin';
import { useAuthMachine } from '../../auth-machine/useAuthMachine';
import { PASSKEY_ASSERTED_STATES } from '../../auth-machine/entry-slice';
import {
  isSigninMachineEnabled,
  useAuthMachineFlow,
} from '../../auth-machine/flag';
import { isSigninAuthenticating } from '../../auth-machine/signin-slice';
import { queryParamsToMetricsContext } from '../../metrics';
import type { QueryParams } from '../../..';
import { isWebAuthnSupported } from '../../passkeys';
import { authenticateWithPasskey } from '../../passkeys/signin-passkey-auth';
import { resolveSignedInAccount } from '../../passkeys/signin-account';
import { recoverPasswordlessKb } from '../../passkeys/wrap/recover';
import { recordTotpVerified } from '../../account-storage';
import { useConfig, useSensitiveDataClient } from '../../../models';
import {
  PASSKEY_SIGNIN_SURFACES,
  toPasskeyMetricsSurface,
  buildPasskeyAuthSuccessReason,
  passkeyErrorBanner,
  passkeyUnexpectedBanner,
  shouldRequestWrapMaterial,
  type PasskeyFallbackCause,
  type PasskeySignInAuthClient,
  type PasskeySignInBanner,
  type PasskeySignInIntegration,
  type PasskeySignInSurface,
} from '../../passkeys/signin-flow';
import {
  passkeyPasswordRoute,
  routePasskeyAssertion,
} from '../../passkeys/signin-routing';

export interface UsePasskeySignInArgs {
  integration: PasskeySignInIntegration;
  authClient: PasskeySignInAuthClient;
  finishOAuthFlowHandler: FinishOAuthFlowHandler;
  ftlMsgResolver: FtlMsgResolver;
  navigateWithQuery: ReturnType<typeof useNavigateWithQuery>;
  queryParams: string;
  // Frozen load-time flow snapshot for the metrics join; not the live
  // `queryParams` above, which the SPA may strip of flow params after load.
  flowQueryParams?: QueryParams;
  surface: PasskeySignInSurface;
  isButtonVisible?: boolean;
  supportsKeysOptionalLogin?: boolean;
}

type PasskeySignInStatus = 'idle' | 'loading' | 'navigating';

export interface UsePasskeySignInResult {
  /** `status !== 'idle'`. */
  isLoading: boolean;
  /** `status === 'navigating'`. */
  isNavigating: boolean;
  banner: PasskeySignInBanner | undefined;
  onClick: () => Promise<void>;
  /** Dismisses the passkey banner. */
  clearError: () => void;
}

export function usePasskeySignIn({
  integration,
  authClient,
  finishOAuthFlowHandler,
  ftlMsgResolver,
  navigateWithQuery,
  queryParams,
  flowQueryParams,
  surface,
  isButtonVisible = false,
  supportsKeysOptionalLogin,
}: UsePasskeySignInArgs): UsePasskeySignInResult {
  const [status, setStatus] = useState<PasskeySignInStatus>('idle');
  const [banner, setBanner] = useState<PasskeySignInBanner>();
  // Synchronous re-entry guard; `status` lags a render behind.
  const inFlight = useRef(false);
  // A ceremony the user walked away from must not leave material behind,
  // nor overwrite what a ceremony started on the next page has stashed.
  const mounted = useMounted();
  const navigate = useNavigate();
  const config = useConfig();
  const sensitiveDataClient = useSensitiveDataClient();
  // Null on a surface with no machine provider; the legacy call runs then.
  const machine = useAuthMachine();
  const machineOn = useAuthMachineFlow('entry');
  // The state can change during the ceremony, after onClick captured `machine`.
  const latestMachine = useRef(machine);
  useLayoutEffect(() => {
    latestMachine.current = machine;
  });

  // One impression per surface when the button is shown, so click-through is measurable.
  useGleanView(
    () =>
      GleanMetrics.passkey.buttonView({
        event: { reason: toPasskeyMetricsSurface(surface) },
      }),
    isButtonVisible
  );

  // Callers pass onClick straight to a button; it isn't memoised.
  const onClick = async () => {
    if (inFlight.current) {
      return;
    }
    setBanner(undefined);
    const { glean } = PASSKEY_SIGNIN_SURFACES[surface];

    // Button stays visible even without support — the user may have a passkey
    // on another device and deserves an explicit error rather than a silently
    // missing option.
    if (!isWebAuthnSupported()) {
      glean.submitFrontendError('not_supported');
      setBanner(
        passkeyErrorBanner(
          ftlMsgResolver,
          'passkey-authentication-error-not-supported-v3',
          'Your browser or device may not support passkeys.',
          surface
        )
      );
      return;
    }

    // Defensive: webchannel-driven OAuth may leave this component mounted on
    // success; without finish() the button stays stuck in loading.
    const finish = () => {
      inFlight.current = false;
      setStatus('idle');
    };

    inFlight.current = true;
    setStatus('loading');
    glean.submit();
    // Material from an abandoned ceremony must not survive into this one.
    sensitiveDataClient.clearPasskeyWrapData();

    // True when this login still needs encryption keys that a follow-up
    // password step will provide.
    const keysRequired = integration.requiresPasswordForLogin(
      supportsKeysOptionalLogin
    );

    const wrapMaterialRequested = shouldRequestWrapMaterial(
      integration,
      config.featureFlags,
      keysRequired
    );

    try {
      const assertion = await authenticateWithPasskey({
        authClient,
        integration,
        surface,
        ftlMsgResolver,
        keysRequired,
        withWrapMaterial: wrapMaterialRequested,
        metricsContext: queryParamsToMetricsContext(flowQueryParams),
      });
      if (!assertion.ok) {
        setBanner(assertion.banner);
        finish();
        return;
      }
      const { completion, credentialId, prfOut } = assertion;

      // The PRF output must not outlive this ceremony, whichever exit is
      // taken. The opt-in stash holds its own copy.
      try {
        const account = await resolveSignedInAccount({
          authClient,
          integration,
          completion,
          ftlMsgResolver,
          navigateWithQuery,
        });
        if (!account) {
          // Defensive finish() — the merge gate navigates away, but Index →
          // Index with prefill keeps this component mounted and the button
          // needs to be clickable again.
          finish();
          return;
        }
        // A UV passkey is AAL2, so pairing need not ask a TOTP account for a code.
        if (account.accountHasTotp) {
          recordTotpVerified(completion.uid);
        }

        // Same path as password sign-in. `kB` is set when a passkey wrap
        // supplied it, so no password step is needed.
        const signIn = async (kB?: hexstring) => {
          const navigationOptions = {
            navigate,
            email: account.email,
            signinData: {
              uid: completion.uid,
              sessionToken: completion.sessionToken,
              // Passkey assertion is AAL2; email was verified at registration.
              emailVerified: true,
              sessionVerified: completion.verified,
              verificationMethod: undefined,
              verificationReason: undefined,
            },
            integration,
            finishOAuthFlowHandler,
            queryParams,
            kB,
            handleFxaLogin: true,
            handleFxaOAuthLogin: true,
            // On Firefox mobile, the browser finishes sign-in via WebChannel
            // messages; navigating the WebView away would interrupt it.
            performNavigation: !integration.isFirefoxMobileClient(),
            isPasskeySession: true,
            accountHasTotp: account.accountHasTotp,
            authClient,
          };
          const { error: navError } =
            isSigninAuthenticating(machine?.state) &&
            isSigninMachineEnabled(integration, queryParams, config)
              ? await machine.send(
                  {
                    type: 'SIGNIN_OK',
                    facts: toSigninFacts(navigationOptions),
                  },
                  navigationOptions
                )
              : await handleNavigation(navigationOptions);
          if (navError) {
            // Synthetic Error: backend error bodies may carry identifiers.
            Sentry.captureException(new Error('passkey-signin nav error'), {
              tags: { errno: String(navError.errno ?? 'none') },
            });
            setBanner(passkeyUnexpectedBanner(ftlMsgResolver, surface));
            finish();
            return;
          }
          // Deliberately not finish()'d — the loading state must survive the
          // hard redirect or WebChannel handoff as this component unmounts.
          setStatus('navigating');
          GleanMetrics.passkey.authSuccess({
            event: {
              reason: buildPasskeyAuthSuccessReason(
                toPasskeyMetricsSurface(surface),
                kB ? 'passkeywrap' : 'nopassword'
              ),
            },
          });
        };

        const facts = {
          keysRequired,
          wrapMaterialRequested,
          verified: completion.verified,
          hasPassword: completion.hasPassword,
          surface: toPasskeyMetricsSurface(surface),
        };
        let route = routePasskeyAssertion(facts);
        let fallbackCause: PasskeyFallbackCause | undefined;
        if (route.kind === 'sign-in') {
          await signIn();
          return;
        }

        // Runs without PRF output too, so a wrap that exists but can't be
        // used here is told apart from no wrap at all.
        if (route.kind === 'try-wrap') {
          const recovered = await recoverPasswordlessKb({
            authClient,
            uid: completion.uid,
            mfaToken: completion.mfaToken,
            credentialId,
            prfOut,
            mounted,
            // The opt-in page only renders on desktop: on Firefox mobile,
            // performNavigation:false hands sign-in off to WebChannel first.
            offerOptIn: !integration.isFirefoxMobileClient(),
            sensitiveDataClient,
            surface: toPasskeyMetricsSurface(surface),
          });
          // Spent: zeroed now rather than after the sign-in round-trip below.
          prfOut?.fill(0);
          if (recovered.outcome === 'left') {
            return;
          }
          if (recovered.outcome === 'recovered') {
            await signIn(recovered.kB);
            return;
          }
          fallbackCause = recovered.cause;
          route = passkeyPasswordRoute(facts, fallbackCause);
        }

        // A password is needed to derive scoped keys before the browser
        // login/OAuth messages are sent. An existing-password account re-enters
        // its password; a passwordless account creates one.
        setStatus('navigating');
        // The passkey context lets the destination page tag its Glean
        // events with the originating surface.
        const current = latestMachine.current;
        // `send` drops an event it cannot handle without an error, so check first.
        if (
          machineOn &&
          mounted.current &&
          current?.state &&
          PASSKEY_ASSERTED_STATES.includes(current.state.name)
        ) {
          await current.send({
            type: 'PASSKEY_ASSERTED',
            facts,
            fallbackCause,
          });
        } else {
          navigateWithQuery(route.to, { state: route.state });
        }
      } finally {
        prfOut?.fill(0);
      }
    } catch (err) {
      const errno = (err as { errno?: number })?.errno;
      if (errno === AuthUiErrors.PASSKEY_NOT_FOUND.errno) {
        // Expected divergence between server state and authenticator state
        // (e.g. user deleted the passkey elsewhere). Not Sentry-worthy.
        glean.submitFrontendError('no_passkey_found');
        setBanner(
          passkeyErrorBanner(
            ftlMsgResolver,
            'passkey-authentication-error-not-found-v2',
            'Passkey not recognized. Try signing in with a different method.',
            surface
          )
        );
      } else if (
        errno === AuthUiErrors.THROTTLED.errno ||
        errno === AuthUiErrors.REQUEST_BLOCKED.errno
      ) {
        glean.submitFrontendError(
          errno === AuthUiErrors.THROTTLED.errno
            ? 'throttled'
            : 'request_blocked'
        );
        setBanner({
          type: 'error',
          content: {
            localizedHeading: getLocalizedErrorMessage(
              ftlMsgResolver,
              err as AuthUiError
            ),
          },
        });
      } else if (
        errno === AuthUiErrors.PASSKEY_AUHENTICATION_FAILED.errno ||
        errno === AuthUiErrors.PASSKEY_CHALLENGE_EXPIRED.errno
      ) {
        glean.submitFrontendError(
          errno === AuthUiErrors.PASSKEY_AUHENTICATION_FAILED.errno
            ? 'authentication_failed'
            : 'challenge_expired'
        );
        setBanner(passkeyUnexpectedBanner(ftlMsgResolver, surface));
      } else {
        // Drop upstream err.message — backend shapes may include identifiers
        // (uid, email) we can't enforce from here. errno tag + Sentry stack
        // are enough for triage.
        glean.submitFrontendError('unexpected');
        Sentry.captureException(new Error('passkey-signin error'), {
          tags: { errno: String(errno ?? 'none') },
        });
        setBanner(passkeyUnexpectedBanner(ftlMsgResolver, surface));
      }
      finish();
    }
  };

  const clearError = useCallback(() => setBanner(undefined), []);

  return {
    isLoading: status !== 'idle',
    isNavigating: status === 'navigating',
    banner,
    onClick,
    clearError,
  };
}
