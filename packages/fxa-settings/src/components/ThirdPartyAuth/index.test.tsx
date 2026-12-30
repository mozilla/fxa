/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import * as ReactUtils from 'fxa-react/lib/utils';
import { Subject } from './mocks';
import {
  THIRD_PARTY_AUTH_CODE_VERIFIER_KEY,
  THIRD_PARTY_AUTH_NONCE_KEY,
} from '../../models/integrations/third-party-auth-callback-integration';
import { createHash } from 'crypto';
import { getDefault } from '../../lib/config';

const mockStartGoogleAuthFromIndex = jest.fn();
const mockStartAppleAuthFromIndex = jest.fn();
const mockStartGoogleAuthFromLogin = jest.fn();
const mockStartAppleAuthFromLogin = jest.fn();
const mockStartGoogleAuthFromReg = jest.fn();
const mockStartAppleAuthFromReg = jest.fn();
const mockAlternativeAuthGoogleStart = jest.fn();
const mockAlternativeAuthAppleStart = jest.fn();
const mockGleanIsDone = jest.fn().mockResolvedValue(undefined);

jest.mock('../../lib/glean', () => {
  return {
    __esModule: true,
    default: {
      isDone: () => {
        return mockGleanIsDone();
      },
      emailFirst: {
        googleOauthStart: () => {
          mockStartGoogleAuthFromIndex();
        },
        appleOauthStart: () => {
          mockStartAppleAuthFromIndex();
        },
      },
      thirdPartyAuth: {
        startGoogleAuthFromLogin: () => {
          mockStartGoogleAuthFromLogin();
        },
        startAppleAuthFromLogin: () => {
          mockStartAppleAuthFromLogin();
        },
        startGoogleAuthFromReg: () => {
          mockStartGoogleAuthFromReg();
        },
        startAppleAuthFromReg: () => {
          mockStartAppleAuthFromReg();
        },
      },
      login: {
        alternativeAuthGoogleStart: () => {
          mockAlternativeAuthGoogleStart();
        },
        alternativeAuthAppleStart: () => {
          mockAlternativeAuthAppleStart();
        },
      },
    },
  };
});

// The state carries the single-use nonce that the click stores in sessionStorage.
function expectedState() {
  const nonce = sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY);
  expect(nonce).toMatch(/^[0-9a-f]{32}$/);
  return encodeURIComponent(`http://localhost/?flowId=123&tpaNonce=${nonce}`);
}

function renderWith(props?: any) {
  return renderWithLocalizationProvider(<Subject {...props} />);
}

describe('ThirdPartyAuthComponent', () => {
  const onContinueWithApple = jest.fn();
  const onContinueWithGoogle = jest.fn();
  let hardNavigateSpy: jest.SpyInstance;

  beforeEach(() => {
    hardNavigateSpy = jest
      .spyOn(ReactUtils, 'hardNavigate')
      .mockImplementation(() => {});
  });

  afterEach(() => {
    hardNavigateSpy.mockRestore();
    jest.clearAllMocks();
    sessionStorage.clear();
  });

  it('renders', async () => {
    renderWith({
      enabled: true,
      flowQueryParams: {
        flowId: '123',
      },
    });

    await screen.findByLabelText('Continue with Google');
    await screen.findByLabelText('Continue with Apple');
  });

  it('submits apple form', async () => {
    const user = userEvent.setup();
    renderWith({
      enabled: true,
      onContinueWithApple,
      onContinueWithGoogle,
      flowQueryParams: { flowId: '123' },
    });

    const button = await screen.findByLabelText('Continue with Apple');
    await user.click(button);

    expect(onContinueWithApple).toHaveBeenCalled();
    expect(onContinueWithGoogle).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(hardNavigateSpy).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          state: expectedState(),
        }),
        false,
        false,
        0
      );
    });
  });

  it('submits google form', async () => {
    const user = userEvent.setup();
    renderWith({
      enabled: true,
      onContinueWithApple,
      onContinueWithGoogle,
      flowQueryParams: { flowId: '123' },
    });

    const button = await screen.findByLabelText('Continue with Google');
    await user.click(button);

    expect(onContinueWithGoogle).toHaveBeenCalled();
    expect(onContinueWithApple).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(hardNavigateSpy).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          state: expectedState(),
        }),
        false,
        false,
        0
      );
    });
  });

  it('disables both provider buttons when disabled is true', async () => {
    renderWith({
      onContinueWithApple,
      onContinueWithGoogle,
      flowQueryParams: { flowId: '123' },
      disabled: true,
    });

    expect(await screen.findByLabelText('Continue with Google')).toBeDisabled();
    expect(screen.getByLabelText('Continue with Apple')).toBeDisabled();
  });

  it('does not start a provider flow when a disabled button is clicked', async () => {
    const user = userEvent.setup();
    renderWith({
      onContinueWithApple,
      onContinueWithGoogle,
      flowQueryParams: { flowId: '123' },
      disabled: true,
    });

    await user.click(await screen.findByLabelText('Continue with Google'));

    expect(onContinueWithGoogle).not.toHaveBeenCalled();
    expect(hardNavigateSpy).not.toHaveBeenCalled();
  });

  it('buttons match snapshot', async () => {
    renderWith({
      enabled: true,
    });

    const googleButton = await screen.findByLabelText('Continue with Google');
    const appleButton = await screen.findByLabelText('Continue with Apple');
    expect(googleButton).toMatchSnapshot('google');
    expect(appleButton).toMatchSnapshot('apple');
  });

  it('renders Google and Apple as box buttons with localized labels', async () => {
    renderWith({ enabled: true });

    const googleButton = await screen.findByRole('button', {
      name: 'Continue with Google',
    });
    const appleButton = await screen.findByRole('button', {
      name: 'Continue with Apple',
    });

    expect(googleButton).toHaveTextContent('Continue with Google');
    expect(appleButton).toHaveTextContent('Continue with Apple');

    const chevrons = screen.getAllByText('icon_chevron_right.min.svg');
    expect(chevrons).toHaveLength(2);
  });

  describe('provider config', () => {
    const { googleAuthConfig, appleAuthConfig } = getDefault();

    it('leaves out the Apple button when Apple is not enabled', async () => {
      renderWith({
        config: { appleAuthConfig: { ...appleAuthConfig, enabled: false } },
      });

      await screen.findByLabelText('Continue with Google');
      expect(
        screen.queryByLabelText('Continue with Apple')
      ).not.toBeInTheDocument();
    });

    it('leaves out the Google button when Google is not enabled', async () => {
      renderWith({
        config: { googleAuthConfig: { ...googleAuthConfig, enabled: false } },
      });

      await screen.findByLabelText('Continue with Apple');
      expect(
        screen.queryByLabelText('Continue with Google')
      ).not.toBeInTheDocument();
    });

    it('renders no button when neither provider is enabled', () => {
      renderWith({
        config: {
          googleAuthConfig: { ...googleAuthConfig, enabled: false },
          appleAuthConfig: { ...appleAuthConfig, enabled: false },
        },
      });

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('renders nothing for a flag that is 0 rather than false', () => {
      const { container } = renderWith({
        config: {
          googleAuthConfig: {
            ...googleAuthConfig,
            enabled: 0 as unknown as boolean,
          },
          appleAuthConfig: {
            ...appleAuthConfig,
            enabled: 0 as unknown as boolean,
          },
        },
      });

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(container).not.toHaveTextContent('0');
    });
  });

  describe('oidc provider', () => {
    const { oidcAuthConfig } = getDefault();
    const oidc = {
      ...oidcAuthConfig,
      enabled: true,
      name: 'Example SSO',
      clientId: 'fxa',
      redirectUri:
        'https://accounts.example.org/post_verify/third_party_auth/callback?provider=oidc',
      authorizationEndpoint: 'https://sso.example.org/auth',
    };

    it('is not shown by default', async () => {
      renderWith();
      await screen.findByLabelText('Continue with Google');
      expect(screen.getAllByRole('button')).toHaveLength(2);
    });

    it.each([
      ['an authorization endpoint', { authorizationEndpoint: '' }],
      ['a client id', { clientId: '' }],
    ])('is not shown without %s', async (_case, overrides) => {
      renderWith({
        config: { oidcAuthConfig: { ...oidc, ...overrides } },
      });
      await screen.findByLabelText('Continue with Google');
      expect(screen.getAllByRole('button')).toHaveLength(2);
    });

    it.each(['', '  '])(
      'falls back to a generic label when the name is %p',
      async (name) => {
        renderWith({ config: { oidcAuthConfig: { ...oidc, name } } });

        const button = await screen.findByRole('button', {
          name: 'Continue with single sign-on',
        });
        expect(button).toHaveTextContent('Continue with single sign-on');
      }
    );

    it('shows the configured name in the localized label, and the logo', async () => {
      renderWith({
        config: {
          oidcAuthConfig: { ...oidc, logoUrl: '/images/sso.svg' },
        },
      });

      const button = await screen.findByRole('button', {
        name: 'Continue with Example SSO',
      });
      expect(button).toHaveTextContent('Continue with Example SSO');
      expect(button.querySelector('img')).toHaveAttribute(
        'src',
        '/images/sso.svg'
      );
    });

    it('shows no logo when none is configured', async () => {
      renderWith({ config: { oidcAuthConfig: oidc } });

      const button = await screen.findByRole('button', {
        name: 'Continue with Example SSO',
      });
      expect(button.querySelector('img')).toBeNull();
    });

    it('starts an authorization code flow with the configured scopes and PKCE', async () => {
      const user = userEvent.setup();
      renderWith({
        flowQueryParams: { flowId: '123' },
        config: {
          oidcAuthConfig: { ...oidc, scope: 'openid email profile' },
        },
      });

      await user.click(
        await screen.findByRole('button', { name: 'Continue with Example SSO' })
      );

      await waitFor(() => {
        expect(hardNavigateSpy).toHaveBeenCalled();
      });
      const codeVerifier = sessionStorage.getItem(
        THIRD_PARTY_AUTH_CODE_VERIFIER_KEY
      );
      expect(codeVerifier).toMatch(/^[A-Za-z0-9_-]{43}$/);
      expect(hardNavigateSpy).toHaveBeenCalledWith(
        'https://sso.example.org/auth',
        {
          state: expectedState(),
          client_id: 'fxa',
          scope: 'openid email profile',
          redirect_uri: oidc.redirectUri,
          response_type: 'code',
          code_challenge: createHash('sha256')
            .update(codeVerifier!)
            .digest('base64url'),
          code_challenge_method: 'S256',
        },
        false,
        false,
        0
      );
    });

    it("calls onContinueWithOidc, and not the other providers' callbacks, on click", async () => {
      const user = userEvent.setup();
      const onContinueWithOidc = jest.fn();
      renderWith({
        onContinueWithApple,
        onContinueWithGoogle,
        onContinueWithOidc,
        config: { oidcAuthConfig: oidc },
      });

      await user.click(
        await screen.findByRole('button', { name: 'Continue with Example SSO' })
      );

      expect(onContinueWithOidc).toHaveBeenCalledTimes(1);
      expect(onContinueWithGoogle).not.toHaveBeenCalled();
      expect(onContinueWithApple).not.toHaveBeenCalled();
      await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
    });

    it('uses a new code_verifier for each flow', async () => {
      const user = userEvent.setup();
      renderWith({ config: { oidcAuthConfig: oidc } });
      const button = await screen.findByRole('button', {
        name: 'Continue with Example SSO',
      });

      await user.click(button);
      await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalledTimes(1));
      const first = sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY);
      await user.click(button);
      await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalledTimes(2));

      expect(
        sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY)
      ).not.toBe(first);
    });

    it('starting any sign-in clears the code_verifier of an earlier oidc flow', async () => {
      const user = userEvent.setup();
      sessionStorage.setItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY, 'left-over');
      renderWith({ config: { oidcAuthConfig: oidc } });

      await user.click(await screen.findByLabelText('Continue with Google'));

      await waitFor(() => expect(hardNavigateSpy).toHaveBeenCalled());
      expect(
        sessionStorage.getItem(THIRD_PARTY_AUTH_CODE_VERIFIER_KEY)
      ).toBeNull();
    });

    describe('without crypto.subtle (not a secure context)', () => {
      const subtle = globalThis.crypto.subtle;

      beforeEach(() => {
        Object.defineProperty(globalThis.crypto, 'subtle', {
          value: undefined,
          configurable: true,
        });
      });

      afterEach(() => {
        Object.defineProperty(globalThis.crypto, 'subtle', {
          value: subtle,
          configurable: true,
        });
      });

      it('disables the button and says why', async () => {
        renderWith({ config: { oidcAuthConfig: oidc } });

        const button = await screen.findByRole('button', {
          name: 'Continue with Example SSO',
        });
        expect(button).toBeDisabled();
        expect(button).toHaveAccessibleDescription(
          'This sign-in option needs a secure (HTTPS) connection to this site.'
        );
      });

      it('does not start a flow when the button is clicked', async () => {
        const user = userEvent.setup();
        renderWith({ config: { oidcAuthConfig: oidc } });

        await user.click(
          await screen.findByRole('button', {
            name: 'Continue with Example SSO',
          })
        );

        expect(hardNavigateSpy).not.toHaveBeenCalled();
        expect(sessionStorage.getItem(THIRD_PARTY_AUTH_NONCE_KEY)).toBeNull();
      });

      it('leaves the Google and Apple buttons alone', async () => {
        renderWith({ config: { oidcAuthConfig: oidc } });

        expect(
          await screen.findByLabelText('Continue with Google')
        ).toBeEnabled();
        expect(screen.getByLabelText('Continue with Apple')).toBeEnabled();
        expect(
          screen.getAllByText(
            'This sign-in option needs a secure (HTTPS) connection to this site.'
          )
        ).toHaveLength(1);
      });
    });

    it('is the only button when Google and Apple are disabled', async () => {
      const { googleAuthConfig, appleAuthConfig } = getDefault();
      renderWith({
        config: {
          googleAuthConfig: { ...googleAuthConfig, enabled: false },
          appleAuthConfig: { ...appleAuthConfig, enabled: false },
          oidcAuthConfig: oidc,
        },
      });

      await screen.findByRole('button', { name: 'Continue with Example SSO' });
      expect(screen.getAllByRole('button')).toHaveLength(1);
    });
  });

  describe('emits metrics', () => {
    it('emits glean metrics startGoogleAuthFromIndex', async () => {
      renderWith({
        enabled: true,
        viewName: 'index',
      });
      const button = await screen.findByLabelText('Continue with Google');
      button.click();
      expect(mockStartGoogleAuthFromIndex).toHaveBeenCalled();
      expect(mockGleanIsDone).toHaveBeenCalled();
    });

    it('emits glean metrics startAppleAuthFromIndex', async () => {
      renderWith({
        enabled: true,
        viewName: 'index',
      });
      const button = await screen.findByLabelText('Continue with Apple');
      button.click();
      expect(mockStartAppleAuthFromIndex).toHaveBeenCalled();
    });

    it('emits glean metrics startGoogleAuthFromLogin', async () => {
      renderWith({
        enabled: true,
        viewName: 'signin',
      });
      const button = await screen.findByLabelText('Continue with Google');
      button.click();
      expect(mockStartGoogleAuthFromLogin).toHaveBeenCalled();
      expect(mockGleanIsDone).toHaveBeenCalled();
    });

    it('emits glean metrics startAppleAuthFromLogin', async () => {
      renderWith({
        enabled: true,
        viewName: 'signin',
      });
      const button = await screen.findByLabelText('Continue with Apple');
      button.click();
      expect(mockStartAppleAuthFromLogin).toHaveBeenCalled();
    });

    it('emits glean metrics startGoogleAuthFromReg', async () => {
      renderWith({
        enabled: true,
        viewName: 'signup',
      });
      const button = await screen.findByLabelText('Continue with Google');
      button.click();
      expect(mockStartGoogleAuthFromReg).toHaveBeenCalled();
      expect(mockGleanIsDone).toHaveBeenCalled();
    });

    it('emits glean metrics startAppleAuthFromReg', async () => {
      renderWith({
        enabled: true,
        viewName: 'signup',
      });
      const button = await screen.findByLabelText('Continue with Apple');
      button.click();
      expect(mockStartAppleAuthFromReg).toHaveBeenCalled();
      expect(mockGleanIsDone).toHaveBeenCalled();
    });

    it('emits glean metrics alternativeAuthGoogleStart for the signin-alternative-auth view', async () => {
      renderWith({
        enabled: true,
        viewName: 'signin-alternative-auth',
      });
      const button = await screen.findByLabelText('Continue with Google');
      button.click();
      expect(mockAlternativeAuthGoogleStart).toHaveBeenCalled();
      expect(mockStartGoogleAuthFromLogin).not.toHaveBeenCalled();
      expect(mockGleanIsDone).toHaveBeenCalled();
    });

    it('emits glean metrics alternativeAuthAppleStart for the signin-alternative-auth view', async () => {
      renderWith({
        enabled: true,
        viewName: 'signin-alternative-auth',
      });
      const button = await screen.findByLabelText('Continue with Apple');
      button.click();
      expect(mockAlternativeAuthAppleStart).toHaveBeenCalled();
      expect(mockStartAppleAuthFromLogin).not.toHaveBeenCalled();
      expect(mockGleanIsDone).toHaveBeenCalled();
    });
  });
});
