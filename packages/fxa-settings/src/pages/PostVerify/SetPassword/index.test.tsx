/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { getFtlBundle, testL10n } from 'fxa-react/lib/test-utils';
import { createMockIntegration, Subject } from './mocks';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  MOCK_EMAIL,
  MOCK_CMS_INFO,
  createMockIntegrationWithCms,
} from '../../mocks';
import { RelierCmsInfo } from '../../../models';
import GleanMetrics from '../../../lib/glean';

jest.mock('../../../lib/glean', () => ({
  __esModule: true,
  default: {
    postVerifySetPassword: {
      view: jest.fn(),
      engage: jest.fn(),
      submit: jest.fn(),
      submitFrontendError: jest.fn(),
      success: jest.fn(),
    },
  },
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe('SetPassword page', () => {
  it('renders as expected', () => {
    renderWithLocalizationProvider(<Subject />);

    expect(
      screen.getByRole('heading', { name: 'Create password to sync' })
    ).toBeInTheDocument();
    expect(screen.getByText(MOCK_EMAIL)).toBeInTheDocument();
    expect(
      screen.getByText(
        'This encrypts your data. It needs to be different from your Google or Apple account password.'
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Start syncing')).toBeInTheDocument();
  });

  it('renders both password inputs, including for non-Sync flows', () => {
    renderWithLocalizationProvider(
      <Subject
        integration={createMockIntegration(undefined, { isSync: false })}
      />
    );

    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Repeat password')).toBeInTheDocument();
  });

  it('renders CMS overrides when PostVerifySetPasswordPage is set', () => {
    const cmsInfo: RelierCmsInfo = {
      ...MOCK_CMS_INFO,
      PostVerifySetPasswordPage: {
        headline: 'Set a sync password',
        description: 'Your password encrypts your synced data.',
        primaryButtonText: 'Sync now',
      },
    };

    renderWithLocalizationProvider(
      <Subject integration={createMockIntegration(cmsInfo)} />
    );

    expect(
      screen.getByRole('heading', { name: 'Set a sync password' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Your password encrypts your synced data.')
    ).toBeInTheDocument();
    expect(screen.getByText('Sync now')).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Create password to sync' })
    ).not.toBeInTheDocument();
  });

  it.each([['otp'], ['passkey']] as const)(
    'renders the CMS description instead of the passwordless copy on the %s path',
    (passwordCreationReason) => {
      renderWithLocalizationProvider(
        <Subject
          passwordCreationReason={passwordCreationReason}
          integration={createMockIntegrationWithCms()}
        />
      );

      expect(
        screen.getByText(MOCK_CMS_INFO.PostVerifySetPasswordPage.description)
      ).toBeInTheDocument();
      expect(
        screen.queryByText(
          'This password encrypts your synced data and keeps it secure.'
        )
      ).not.toBeInTheDocument();
    }
  );

  it('falls back to the passwordless info copy on the OTP path when no CMS description is set', () => {
    renderWithLocalizationProvider(<Subject passwordCreationReason="otp" />);

    expect(
      screen.getByText(
        'This password encrypts your synced data and keeps it secure.'
      )
    ).toBeInTheDocument();
  });

  describe('signed in with the oidc provider', () => {
    const OIDC_COPY =
      'This encrypts your data. It needs to be different from your Example SSO account password.';

    it('names the provider instead of Google and Apple', () => {
      const { container } = renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="third_party_auth"
          oidcProvider={{ name: 'Example SSO' }}
        />
      );

      expect(screen.getByText(OIDC_COPY)).toBeInTheDocument();
      expect(screen.queryByText(/Google|Apple/)).not.toBeInTheDocument();
      expect(
        container.querySelector('#set-password-info-oidc')
      ).toBeInTheDocument();
      expect(container.querySelector('#set-password-info-v2')).toBeNull();
    });

    // Only the JSX fallback, where React escapes the name. When the provider
    // is enabled, the content server's startup check also refuses a name
    // (oidcAuthConfig.name, OIDC_AUTH_NAME) that isn't plain text; the name is
    // escaped either way.
    it('renders a markup-like name as plain text in the fallback copy', () => {
      const name = '<b>Example</b> SSO';
      const { container } = renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="third_party_auth"
          oidcProvider={{ name }}
        />
      );

      const copy = screen.getByText(
        `This encrypts your data. It needs to be different from your ${name} account password.`
      );
      // Only text nodes: no element is made from the name
      expect(copy.children).toHaveLength(0);
      expect(container.querySelector('#set-password-info-oidc b')).toBeNull();
    });

    it.each([
      ['set-password-info-oidc', 'Example SSO'],
      ['set-password-info-oidc-default', ''],
    ])(
      'keeps the %s fallback copy in step with the en bundle',
      async (ftlId, name) => {
        const bundle = await getFtlBundle('settings');
        const { container } = renderWithLocalizationProvider(
          <Subject
            passwordCreationReason="third_party_auth"
            oidcProvider={{ name }}
          />
        );

        const message = container.querySelector<HTMLElement>(`#${ftlId}`);
        expect(message).not.toBeNull();
        // The bundle's copy, the name filled in, matches the fallback
        testL10n(message!, bundle, { providerName: name });
      }
    );

    it('renders the single sign-on copy when the provider has no name', () => {
      const { container } = renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="third_party_auth"
          oidcProvider={{ name: '' }}
        />
      );

      expect(
        screen.getByText(
          'This encrypts your data. It needs to be different from your single sign-on password.'
        )
      ).toBeInTheDocument();
      expect(screen.queryByText(/Google|Apple/)).not.toBeInTheDocument();
      expect(
        container.querySelector('#set-password-info-oidc-default')
      ).toBeInTheDocument();
    });

    it('keeps the Google and Apple copy without an oidc provider', () => {
      const { container } = renderWithLocalizationProvider(
        <Subject passwordCreationReason="third_party_auth" />
      );

      expect(
        screen.getByText(
          'This encrypts your data. It needs to be different from your Google or Apple account password.'
        )
      ).toBeInTheDocument();
      expect(
        container.querySelector('#set-password-info-v2')
      ).toBeInTheDocument();
    });

    it('keeps the passwordless copy on the OTP path', () => {
      renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="otp"
          oidcProvider={{ name: 'Example SSO' }}
        />
      );

      expect(
        screen.getByText(
          'This password encrypts your synced data and keeps it secure.'
        )
      ).toBeInTheDocument();
      expect(screen.queryByText(OIDC_COPY)).not.toBeInTheDocument();
    });

    it('renders the CMS description instead', () => {
      renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="third_party_auth"
          oidcProvider={{ name: 'Example SSO' }}
          integration={createMockIntegrationWithCms()}
        />
      );

      expect(
        screen.getByText(MOCK_CMS_INFO.PostVerifySetPasswordPage.description)
      ).toBeInTheDocument();
      expect(screen.queryByText(OIDC_COPY)).not.toBeInTheDocument();
    });
  });

  it('renders the description above the email to match the Signup layout', () => {
    renderWithLocalizationProvider(<Subject />);

    const description = screen.getByText(
      'This encrypts your data. It needs to be different from your Google or Apple account password.'
    );
    const email = screen.getByText(MOCK_EMAIL);

    // DOCUMENT_POSITION_FOLLOWING means `email` appears after `description`.
    expect(
      description.compareDocumentPosition(email) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  describe('terms and privacy agreement', () => {
    it('renders the default Mozilla Terms of Service and Privacy Notice links when no custom legal terms are set', () => {
      renderWithLocalizationProvider(<Subject />);

      expect(
        screen.getByRole('link', { name: /Terms of Service/ })
      ).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /Privacy Notice/ })
      ).toBeInTheDocument();
    });

    it('renders the client-specific legal terms when the integration provides them', () => {
      renderWithLocalizationProvider(
        <Subject
          integration={createMockIntegration(undefined, {
            legalTerms: {
              label: 'Mozilla VPN',
              termsOfServiceLink: 'https://www.mozilla.org/vpn/terms/',
              privacyNoticeLink: 'https://www.mozilla.org/vpn/privacy/',
              fontSize: 'default',
            },
          })}
        />
      );

      expect(screen.getByText(/Mozilla VPN:/)).toBeInTheDocument();
    });
  });

  describe('Glean events', () => {
    // First row asserts the default-arg behaviour (no prop passed); the
    // others assert explicit pass-through for each non-default value.
    it.each([
      ['third_party_auth', undefined],
      ['otp', 'otp' as const],
      ['passkey', 'passkey' as const],
    ])(
      'fires postVerifySetPassword.view with reason=%s',
      (expectedReason, propValue) => {
        renderWithLocalizationProvider(
          <Subject passwordCreationReason={propValue} />
        );
        expect(GleanMetrics.postVerifySetPassword.view).toHaveBeenCalledWith({
          event: { reason: expectedReason },
        });
      }
    );

    it('uses the container-supplied gleanReason for the funnel events', () => {
      renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="passkey"
          gleanReason="signin_passkey"
        />
      );
      expect(GleanMetrics.postVerifySetPassword.view).toHaveBeenCalledWith({
        event: { reason: 'signin_passkey' },
      });
    });

    it('fires postVerifySetPassword.engage on first keystroke', async () => {
      const user = userEvent.setup();
      renderWithLocalizationProvider(
        <Subject passwordCreationReason="passkey" />
      );
      await user.type(screen.getByLabelText('Password'), 'a');
      await waitFor(() => {
        expect(GleanMetrics.postVerifySetPassword.engage).toHaveBeenCalledWith({
          event: { reason: 'passkey' },
        });
      });
    });

    it('fires postVerifySetPassword.submitFrontendError when createPasswordHandler rejects', async () => {
      const user = userEvent.setup();
      const createPasswordHandler = jest.fn().mockResolvedValue({
        error: { errno: 999, message: 'boom' },
      });
      renderWithLocalizationProvider(
        <Subject
          passwordCreationReason="passkey"
          createPasswordHandler={createPasswordHandler}
        />
      );
      await user.type(screen.getByLabelText('Password'), 'hunter2-hunter2');
      await user.type(
        screen.getByLabelText('Repeat password'),
        'hunter2-hunter2'
      );
      await user.click(screen.getByRole('button', { name: 'Start syncing' }));
      await waitFor(() => {
        expect(
          GleanMetrics.postVerifySetPassword.submitFrontendError
        ).toHaveBeenCalledWith({ event: { reason: 'passkey' } });
      });
    });
  });
});
