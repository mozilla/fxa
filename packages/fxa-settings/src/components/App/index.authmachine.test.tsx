/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, screen, waitFor } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { MemoryRouter, useNavigate } from 'react-router';
import App from '.';
import {
  AppContext,
  Integration,
  OAuthWebIntegration,
  useInitialMetricsQueryState,
  useIntegration,
  useLocalSignedInQueryState,
} from '../../models';
import { createAppContext, mockAppContext } from '../../models/mocks';
import { AuthMachineProvider } from '../../lib/auth-machine/AuthMachineProvider';
import { buildAuthMachineFacts } from '../../lib/auth-machine/facts';
import config from '../../lib/config';
import { useFxAStatus } from '../../lib/hooks';
import mockUseFxAStatus from '../../lib/hooks/useFxAStatus/mocks';
import { OAuthError } from '../../lib/oauth';
import { createMockOAuthWebIntegration } from '../../pages/Signup/ConfirmSignupCode/mocks';

jest.mock('../../lib/hooks/useFxAStatus', () => ({
  __esModule: true,
  useFxAStatus: jest.fn(),
}));

jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  isProbablyFirefox: () => false,
  useInitialMetricsQueryState: jest.fn(),
  useLocalSignedInQueryState: jest.fn(),
  useIntegration: jest.fn(),
  useDefaultCmsState: () => ({ loading: false }),
}));

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: {
    initialize: jest.fn(),
    getEnabled: jest.fn(),
    setEnabled: jest.fn(),
    useGlean: () => ({ enabled: true }),
    pageLoad: jest.fn(),
    error: { view: jest.fn() },
  },
}));

jest.mock('../../lib/auth-machine/AuthMachineProvider', () => ({
  AuthMachineProvider: jest.fn(() => null),
}));

const FLOW_QUERY_PARAMS = {
  deviceId: 'device',
  flowBeginTime: 123456,
  flowId: 'abc123',
};

let navigate: ReturnType<typeof useNavigate>;
const NavigateProbe = () => {
  navigate = useNavigate();
  return null;
};

async function renderApp(integration: Integration) {
  jest.mocked(useIntegration).mockReturnValue(integration);
  await act(async () => {
    renderWithLocalizationProvider(
      <MemoryRouter initialEntries={['/signup?a=1']}>
        <NavigateProbe />
        <AppContext.Provider
          value={{ ...mockAppContext(), ...createAppContext() }}
        >
          <App flowQueryParams={FLOW_QUERY_PARAMS} />
        </AppContext.Provider>
      </MemoryRouter>
    );
  });
}

const passedFacts = () =>
  jest.mocked(AuthMachineProvider).mock.calls.map(([{ facts }]) => facts);

describe('App auth-machine facts', () => {
  let integration: Integration;

  beforeEach(() => {
    jest.clearAllMocks();
    integration = createMockOAuthWebIntegration() as OAuthWebIntegration;
    jest.mocked(useFxAStatus).mockReturnValue(mockUseFxAStatus());
    (useInitialMetricsQueryState as jest.Mock).mockReturnValue({
      loading: false,
    });
    (useLocalSignedInQueryState as jest.Mock).mockReturnValue({
      data: { isSignedIn: false },
    });
  });

  it('keeps the same facts object until location.search changes', async () => {
    await renderApp(integration);
    await waitFor(() => expect(AuthMachineProvider).toHaveBeenCalled());
    expect(passedFacts()[0]).toEqual(
      buildAuthMachineFacts(integration, '?a=1', config.redirectAllowlist)
    );

    await act(async () => navigate('/signin?a=1'));
    const before = new Set(passedFacts());
    expect(passedFacts().length).toBeGreaterThan(1);
    expect(before.size).toBe(1);

    await act(async () => navigate('/signin?a=2'));
    expect(new Set(passedFacts()).size).toBe(2);
    expect(passedFacts().at(-1)).toMatchObject({ queryParams: '?a=2' });
  });

  it('shows the OAuthDataError page when the facts and the service name throw', async () => {
    const error = new OAuthError(109, { param: 'scope' });
    const fail = () => {
      throw error;
    };
    jest.spyOn(integration, 'getServiceName').mockImplementation(fail);
    jest.spyOn(integration, 'isFirefoxNonSync').mockImplementation(fail);
    await renderApp(integration);

    expect(await screen.findByText('Bad Request')).toBeInTheDocument();
    expect(screen.getByText(error.message)).toBeInTheDocument();
  });
});
