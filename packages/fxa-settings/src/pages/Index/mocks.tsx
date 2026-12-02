/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { MemoryRouter } from 'react-router';
import { MozServices } from '../../lib/types';
import {
  AppContext,
  IntegrationData,
  IntegrationType,
  OAuthIntegrationData,
  OAuthWebIntegration,
  RelierCmsInfo,
} from '../../models';
import { mockAppContext } from '../../models/mocks';
import type AuthClient from 'fxa-auth-client/browser';
import { IndexIntegration, IndexProps } from './interfaces';
import Index from '.';
import { MOCK_CLIENT_ID } from '../mocks';
import { Constants } from '../../lib/constants';
import { GenericData } from '../../lib/model-data';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';

export function createMockIndexOAuthIntegration({
  clientId = MOCK_CLIENT_ID,
}): IndexIntegration {
  // Leaving for historical record. Remove once baked.
  // return {
  //   type: IntegrationType.OAuthWeb,
  //   isSync: () => false,
  //   getClientId: () => clientId,
  //   isFirefoxClientServiceRelay: () => false,
  //   data: new OAuthIntegrationData(
  //     new GenericData({
  //       context: '',
  //     })
  //   ),
  // };

  return new OAuthWebIntegration(
    new GenericData({
      context: '',
      service: '',
      client_id: clientId,
    }),
    new GenericData({}),
    {
      isPromptNoneEnabled: false,
      isPromptNoneEnabledClientIds: [],
      scopedKeysEnabled: false,
      scopedKeysValidation: {},
    }
  );
}
export function createMockIndexOAuthNativeIntegration({
  isSync = true,
  isFirefoxClientServiceRelay = false,
  isFirefoxClientServiceSmartWindow = false,
  isFirefoxClientServiceVpn = false,
  cmsInfo,
}: {
  isSync?: boolean;
  isFirefoxClientServiceRelay?: boolean;
  isFirefoxClientServiceSmartWindow?: boolean;
  isFirefoxClientServiceVpn?: boolean;
  cmsInfo?: RelierCmsInfo;
} = {}): IndexIntegration {
  return {
    type: IntegrationType.OAuthNative,
    isSync: () => isSync,
    isDesktopSync: () => isSync,
    getClientId: () => MOCK_CLIENT_ID,
    getService: () => MOCK_CLIENT_ID,
    isFirefoxClient: () => true,
    isFirefoxClientServiceRelay: () => isFirefoxClientServiceRelay,
    isFirefoxClientServiceSmartWindow: () => isFirefoxClientServiceSmartWindow,
    isFirefoxClientServiceVpn: () => isFirefoxClientServiceVpn,
    isFirefoxDesktopClient: () => false,
    isFirefoxMobileClient: () => false,
    isFirefoxNonSync: () =>
      isFirefoxClientServiceRelay ||
      isFirefoxClientServiceSmartWindow ||
      isFirefoxClientServiceVpn,
    getCmsInfo: () => cmsInfo,
    getLegalTerms: () => undefined,
    getWebChannelServices: () => undefined,
    requiresKeys: () => false,
    wantsKeys: () => false,
    wantsKeysIfPasswordEntered: () => false,
    requiresPasswordForLogin: () => false,
    wantsLogin: () => false,
    wantsTwoStepAuthentication: () => false,
    data: new OAuthIntegrationData(
      new GenericData({
        context: Constants.OAUTH_WEBCHANNEL_CONTEXT,
      })
    ),
  };
}

export function createMockIndexWebIntegration(): IndexIntegration {
  return {
    type: IntegrationType.Web,
    isSync: () => false,
    isDesktopSync: () => false,
    getClientId: () => undefined,
    getService: () => undefined,
    isFirefoxClient: () => false,
    isFirefoxClientServiceRelay: () => false,
    isFirefoxClientServiceSmartWindow: () => false,
    isFirefoxClientServiceVpn: () => false,
    isFirefoxDesktopClient: () => false,
    isFirefoxMobileClient: () => false,
    isFirefoxNonSync: () => false,
    getCmsInfo: () => undefined,
    getLegalTerms: () => undefined,
    getWebChannelServices: () => undefined,
    requiresKeys: () => false,
    wantsKeys: () => false,
    wantsKeysIfPasswordEntered: () => false,
    requiresPasswordForLogin: () => false,
    wantsLogin: () => false,
    wantsTwoStepAuthentication: () => false,
    data: new IntegrationData(
      new GenericData({
        context: '',
      })
    ),
  };
}

export const Subject = ({
  integration = createMockIndexWebIntegration(),
  serviceName = MozServices.Default,
  prefillEmail,
  initialErrorBanner = '',
  initialSuccessBanner = '',
  initialSuccessBannerType,
  initialTooltipMessage = '',
  isMobile = false,
  supportsKeysOptionalLogin = false,
  passkeyEnabled = false,
}: {
  integration?: IndexIntegration;
  serviceName?: MozServices;
  prefillEmail?: string;
  initialErrorBanner?: string;
  initialSuccessBanner?: string;
  initialSuccessBannerType?: IndexProps['successBannerType'];
  initialTooltipMessage?: string;
  isMobile?: boolean;
  supportsKeysOptionalLogin?: boolean;
  /** Turns the passkey signin feature flags on, so the CTA renders. */
  passkeyEnabled?: boolean;
}) => {
  const [errorBannerMessage, setErrorBannerMessage] =
    React.useState(initialErrorBanner);
  const [successBannerMessage, setSuccessBannerMessage] =
    React.useState(initialSuccessBanner);
  const [tooltipErrorMessage, setTooltipErrorMessage] = React.useState(
    initialTooltipMessage
  );
  const mockUseFxAStatusResult = mockUseFxAStatus({
    supportsKeysOptionalLogin,
  });
  const contextValue = mockAppContext();
  if (passkeyEnabled && contextValue.config) {
    contextValue.config = {
      ...contextValue.config,
      featureFlags: {
        ...contextValue.config.featureFlags,
        passkeysEnabled: true,
        passkeyAuthenticationEnabled: true,
      },
    };
  }
  return (
    <MemoryRouter>
      <AppContext.Provider value={contextValue}>
        <Index
          processEmailSubmission={async () => {}}
          disableAutoSubmit={() => {}}
          authClient={
            {
              beginPasskeyAuthentication: async () => {},
              completePasskeyAuthentication: async () => {},
              accountProfile: async () => {},
            } as unknown as AuthClient
          }
          finishOAuthFlowHandler={async () => ({
            redirect: 'http://example.com',
            code: 'mock-code',
            state: 'mock-state',
            scope: 'profile',
            error: undefined,
          })}
          {...{
            prefillEmail,
            integration,
            serviceName,
            errorBannerMessage,
            successBannerMessage,
            successBannerType: initialSuccessBannerType,
            tooltipErrorMessage,
            setErrorBannerMessage,
            setSuccessBannerMessage,
            setTooltipErrorMessage,
            isMobile,
            useFxAStatusResult: mockUseFxAStatusResult,
          }}
        />
      </AppContext.Provider>
    </MemoryRouter>
  );
};
