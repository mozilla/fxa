/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useCallback } from 'react';
import { FtlMsg, hardNavigate } from 'fxa-react/lib/utils';
import { uint8ToBase64Url } from 'fxa-auth-client/lib/utils';
import { useLocalization } from '@fluent/react';

import { ReactComponent as GoogleLogo } from './google-logo-viewbox.svg';
import { ReactComponent as AppleLogoBoxBlack } from './apple-logo-cropped-black.svg';
import { ReactComponent as AppleLogoBoxWhite } from './apple-logo-cropped-white.svg';

import { useConfig } from '../../models';
import {
  THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
  THIRD_PARTY_AUTH_NONCE_KEY,
} from '../../models/integrations/third-party-auth-callback-integration';
import { Config } from '../../lib/config';
import { useMetrics } from '../../lib/metrics';
import GleanMetrics from '../../lib/glean';
import { QueryParams } from '../..';
import BoxButton from '../BoxButton';

export type ThirdPartyAuthProps = {
  onContinueWithGoogle?: () => void;
  onContinueWithApple?: () => void;
  onContinueWithOidc?: () => void;
  viewName?: string;
  flowQueryParams?: QueryParams;
  disabled?: boolean;
};

/**
 * Whether the deployment's own OpenID Connect provider has a button: it is
 * enabled and has a client id and an authorization endpoint.
 */
export function isOidcAuthConfigured(
  oidcAuthConfig: Config['oidcAuthConfig'] | undefined
) {
  return (
    !!oidcAuthConfig?.enabled &&
    !!oidcAuthConfig.clientId &&
    !!oidcAuthConfig.authorizationEndpoint
  );
}

/**
 * ThirdPartyAuth component
 * A React component that renders Google and Apple third-party authentication buttons.
 * It handles user sign-in with the respective provider when the buttons are clicked.
 * A provider's button is only rendered when its `enabled` config is on.
 * The `oidc` provider is a deployment's own OpenID Connect provider, with its
 * configured name and logo.
 */
const ThirdPartyAuth = ({
  onContinueWithGoogle,
  onContinueWithApple,
  onContinueWithOidc,
  viewName = 'unknown',
  flowQueryParams,
  disabled = false,
}: ThirdPartyAuthProps) => {
  const { googleAuthConfig, appleAuthConfig, oidcAuthConfig } = useConfig();

  return (
    <div className="flex flex-col gap-2.5">
      {!!googleAuthConfig.enabled && (
        <ThirdPartySignInButton
          {...{
            party: 'google',
            ...googleAuthConfig,
            scope: 'openid email profile',
            responseType: 'code',
            accessType: 'offline',
            prompt: 'consent',
            viewName,
            flowQueryParams,
            disabled,
            onSubmit: onContinueWithGoogle,
          }}
        />
      )}
      {!!appleAuthConfig.enabled && (
        <ThirdPartySignInButton
          {...{
            party: 'apple',
            ...appleAuthConfig,
            scope: 'email',
            responseType: 'code id_token',
            accessType: 'offline',
            prompt: 'consent',
            viewName,
            responseMode: 'form_post',
            flowQueryParams,
            disabled,
            onSubmit: onContinueWithApple,
          }}
        />
      )}
      {isOidcAuthConfigured(oidcAuthConfig) && (
        <ThirdPartySignInButton
          {...{
            party: 'oidc',
            ...oidcAuthConfig,
            responseType: 'code',
            usePkce: true,
            viewName,
            flowQueryParams,
            disabled,
            onSubmit: onContinueWithOidc,
          }}
        />
      )}
    </div>
  );
};

const ThirdPartySignInButton = ({
  party,
  name,
  logoUrl,
  authorizationEndpoint,
  clientId,
  scope,
  redirectUri,
  accessType,
  prompt,
  responseType,
  responseMode,
  usePkce = false,
  onSubmit,
  viewName,
  flowQueryParams,
  disabled = false,
}: {
  party: 'google' | 'apple' | 'oidc';
  name?: string;
  logoUrl?: string;
  authorizationEndpoint: string;
  clientId: string;
  scope: string;
  redirectUri: string;
  accessType?: string;
  prompt?: string;
  responseType: string;
  responseMode?: string;
  usePkce?: boolean;
  onSubmit?: () => void;
  viewName?: string;
  flowQueryParams?: QueryParams;
  disabled?: boolean;
}) => {
  const { logViewEventOnce } = useMetrics();
  const { l10n } = useLocalization();
  // A provider without a name gets a generic label
  const providerName = name?.trim();
  // PKCE needs crypto.subtle, which browsers only offer in a secure context
  // (HTTPS or localhost). Without it the button can't start a flow.
  const pkceUnavailable = usePkce && !globalThis.crypto?.subtle;
  const pkceUnavailableId = `${party}-needs-secure-context`;

  const getLoginAriaLabel = () => {
    const labels = {
      google: l10n.getString(
        'continue-with-google-button',
        null,
        'Continue with Google'
      ),
      apple: l10n.getString(
        'continue-with-apple-button',
        null,
        'Continue with Apple'
      ),
      oidc: providerName
        ? l10n.getString(
            'continue-with-oidc-button',
            { providerName },
            `Continue with ${providerName}`
          )
        : l10n.getString(
            'continue-with-oidc-default-button',
            null,
            'Continue with single sign-on'
          ),
    };
    return labels[party];
  };

  const handleClick = useCallback(async () => {
    onSubmit?.();
    logViewEventOnce(`flow.${party}`, 'oauth-start');
    switch (`${party}-${viewName}`) {
      case 'google-index':
        GleanMetrics.emailFirst.googleOauthStart();
        break;
      case 'apple-index':
        GleanMetrics.emailFirst.appleOauthStart();
        break;
      case 'google-signin':
        GleanMetrics.thirdPartyAuth.startGoogleAuthFromLogin();
        break;
      case 'apple-signin':
        GleanMetrics.thirdPartyAuth.startAppleAuthFromLogin();
        break;
      case 'google-signin-alternative-auth':
        GleanMetrics.login.alternativeAuthGoogleStart();
        break;
      case 'apple-signin-alternative-auth':
        GleanMetrics.login.alternativeAuthAppleStart();
        break;
      case 'google-signup':
        GleanMetrics.thirdPartyAuth.startGoogleAuthFromReg();
        break;
      case 'apple-signup':
        GleanMetrics.thirdPartyAuth.startAppleAuthFromReg();
        break;
    }

    // Wait for all Glean events to be sent before navigating away.
    await GleanMetrics.isDone();

    // Single-use nonce that ties the callback to a flow this tab started.
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
      b.toString(16).padStart(2, '0')
    ).join('');
    sessionStorage.setItem(THIRD_PARTY_AUTH_NONCE_KEY, nonce);

    // The oidc flow binds its code to this tab with PKCE (RFC 7636, S256):
    // the callback sends the verifier with the code. Starting a flow clears
    // the verifier of an earlier one.
    let pkceParams = {};
    if (usePkce) {
      const codeVerifier = await createCodeVerifier();
      sessionStorage.setItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY, codeVerifier);
      pkceParams = {
        code_challenge: await createCodeChallenge(codeVerifier),
        code_challenge_method: 'S256',
      };
    } else {
      sessionStorage.removeItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY);
    }

    const params = {
      state: getState(flowQueryParams, nonce),
      client_id: clientId,
      scope,
      redirect_uri: redirectUri,
      ...(accessType ? { access_type: accessType } : {}),
      ...(prompt ? { prompt } : {}),
      response_type: responseType,
      ...(responseMode ? { response_mode: responseMode } : {}),
      ...pkceParams,
    };
    hardNavigate(authorizationEndpoint, params, false, false, 0);
  }, [
    party,
    viewName,
    logViewEventOnce,
    flowQueryParams,
    clientId,
    scope,
    redirectUri,
    accessType,
    prompt,
    responseType,
    responseMode,
    usePkce,
    authorizationEndpoint,
    onSubmit,
  ]);

  const isGoogle = party === 'google';
  const labelFtlId =
    party === 'oidc' && !providerName
      ? 'continue-with-oidc-default-button'
      : `continue-with-${party}-button`;
  const labelDefault = {
    google: 'Continue with Google',
    apple: 'Continue with Apple',
    oidc: providerName
      ? `Continue with ${providerName}`
      : 'Continue with single sign-on',
  }[party];
  const leadingIcon =
    party === 'oidc' ? (
      logoUrl ? (
        <img src={logoUrl} alt="" className="w-6 h-6 object-contain" />
      ) : undefined
    ) : isGoogle ? (
      <GoogleLogo className="w-6 h-6" />
    ) : (
      // In forced-color mode (HCM), the Apple mark opts out of the system palette
      // and gets an opposite-colour chip for contrast.
      <>
        <span className="flex items-center justify-center dark:hidden forced-colors:[forced-color-adjust:none] forced-colors:rounded-full forced-colors:bg-white forced-colors:p-1.5">
          <AppleLogoBoxBlack className="w-6 h-6" />
        </span>
        <span className="hidden items-center justify-center dark:flex forced-colors:[forced-color-adjust:none] forced-colors:rounded-full forced-colors:bg-black forced-colors:p-1.5">
          <AppleLogoBoxWhite className="w-6 h-6" />
        </span>
      </>
    );

  return (
    <>
      <BoxButton
        onClick={handleClick}
        aria-label={getLoginAriaLabel()}
        aria-describedby={pkceUnavailable ? pkceUnavailableId : undefined}
        leadingIcon={leadingIcon}
        disabled={disabled || pkceUnavailable}
      >
        <FtlMsg
          id={labelFtlId}
          vars={party === 'oidc' && providerName ? { providerName } : undefined}
        >
          {labelDefault}
        </FtlMsg>
      </BoxButton>
      {pkceUnavailable && (
        <FtlMsg id="third-party-auth-needs-secure-context">
          <p
            id={pkceUnavailableId}
            className="text-sm text-grey-500 dark:text-grey-200"
          >
            This sign-in option needs a secure (HTTPS) connection to this site.
          </p>
        </FtlMsg>
      )}
    </>
  );
};

// 32 random bytes, 43 characters (RFC 7636 4.1)
async function createCodeVerifier() {
  return uint8ToBase64Url(
    new Uint8Array(crypto.getRandomValues(new Uint8Array(32)))
  );
}

// BASE64URL(SHA256(code_verifier)) (RFC 7636 4.2)
async function createCodeChallenge(codeVerifier: string) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(codeVerifier)
  );
  return uint8ToBase64Url(new Uint8Array(digest));
}

function deleteParams(searchParams: URLSearchParams, paramsToDelete: string[]) {
  paramsToDelete.forEach((param) => searchParams.delete(param));
  return searchParams;
}

function getState(flowQueryParams: QueryParams | undefined, nonce: string) {
  // We stash the originating location in the state oauth param
  // because we will need it to use it to reconstruct the redirect URL for RP
  const params = new URLSearchParams(window.location.search);

  // Combine flowQueryParams and paramsObject, ensuring all values are strings
  const paramsObject = Object.fromEntries(params.entries());
  const combinedParams = {
    ...paramsObject,
    ...Object.fromEntries(
      Object.entries(flowQueryParams || {}).map(([key, value]) => [
        key,
        String(value),
      ])
    ),
  };

  // Remove unwanted keys
  const filteredParams = deleteParams(new URLSearchParams(combinedParams), [
    'email',
    'emailStatusChecked',
    'forceExperiment',
    'forceExperimentGroup',
    'showReactApp',
  ]);
  filteredParams.set('tpaNonce', nonce);
  // we won't need these params that are used for internal backbone/react navigation
  return encodeURIComponent(
    `${window.location.origin}${
      window.location.pathname
    }?${filteredParams.toString()}`
  );
}

export default ThirdPartyAuth;
