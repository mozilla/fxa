/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { act, screen, waitFor } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { AuthUiErrors } from '../../lib/auth-errors/auth-errors';
import { AuthMachineProvider } from '../../lib/auth-machine/AuthMachineProvider';
import type { EffectEnv } from '../../lib/auth-machine/effects';
import { entrySlice } from '../../lib/auth-machine/entry-slice';
import { leavePage, navigateCalls } from '../../lib/auth-machine/mocks';
import { useAuthMachine } from '../../lib/auth-machine/useAuthMachine';
import firefox from '../../lib/channels/firefox';
import { checkEmailDomain } from '../../lib/email-domain-validator';
import GleanMetrics from '../../lib/glean';
import { useNavigateWithQuery } from '../../lib/hooks';
import { mockUseFxAStatus } from '../../lib/hooks/useFxAStatus/mocks';
import { MozServices } from '../../lib/types';
import { Integration } from '../../models';
import { mockSensitiveDataClient } from '../../models/mocks';
import { MOCK_EMAIL } from '../mocks';
import * as IndexModule from '.';
import IndexContainer from './container';
import { IndexProps } from './interfaces';
import {
  createMockIndexOAuthIntegration,
  createMockIndexOAuthNativeIntegration,
  createMockIndexWebIntegration,
} from './mocks';

let mockFlows: string[] = [];
const mockAuthClient = {
  accountStatusByEmail: jest.fn(),
  passwordlessSendCode: jest.fn(),
};
jest.mock('../../models', () => ({
  ...jest.requireActual('../../models'),
  useAuthClient: () => mockAuthClient,
  useSensitiveDataClient: () => mockSensitiveDataClient,
  useConfig: () => ({ featureFlags: { authStateMachineFlows: mockFlows } }),
}));

jest.mock('../../lib/email-domain-validator', () => ({
  checkEmailDomain: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

const EXISTING = { exists: true, hasLinkedAccount: false, hasPassword: true };
const EXISTING_PASSWORDLESS = {
  exists: true,
  hasLinkedAccount: false,
  hasPassword: false,
  hasPasskey: true,
  passwordlessSupported: true,
};
const NEW = { exists: false };
const NEW_PASSWORDLESS = { exists: false, passwordlessSupported: true };

let pageProps: IndexProps | undefined;
let reduceSpy: jest.SpyInstance;
let submitFailSpy: jest.SpyInstance;

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  pageProps = undefined;
  mockAuthClient.accountStatusByEmail.mockReset().mockResolvedValue(EXISTING);
  mockAuthClient.passwordlessSendCode.mockReset().mockResolvedValue({});
  (checkEmailDomain as jest.Mock).mockReset().mockResolvedValue(undefined);
  reduceSpy = jest.spyOn(entrySlice, 'reduce');
  submitFailSpy = jest.spyOn(GleanMetrics.emailFirst, 'submitFail');
  jest.spyOn(IndexModule, 'default').mockImplementation((props: IndexProps) => {
    pageProps = props;
    return <div>email-first mock</div>;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

const MachineRoot = ({ children }: { children: React.ReactNode }) => {
  const navigateWithQuery = useNavigateWithQuery();
  return (
    <AuthMachineProvider
      slices={[entrySlice]}
      env={{ navigateWithQuery } as unknown as EffectEnv}
      facts={{ queryParams: '' }}
    >
      <MachineState />
      {children}
    </AuthMachineProvider>
  );
};

const MachineState = () => (
  <output>{useAuthMachine()?.state?.name ?? 'no state'}</output>
);
const machineState = () => screen.getByRole('status').textContent;

function renderIndex({
  flows = ['entry'],
  integration = createMockIndexWebIntegration(),
  search = '',
  supportsCanLinkAccountUid,
}: {
  flows?: string[];
  integration?: unknown;
  search?: string;
  supportsCanLinkAccountUid?: boolean;
} = {}) {
  mockFlows = flows;
  // The query param model reads window.location, not the router.
  window.history.replaceState({}, '', `/${search}`);
  return renderWithLocalizationProvider(
    <MemoryRouter initialEntries={['/']}>
      <MachineRoot>
        <Link to="/signin">Leave page</Link>
        <Routes>
          <Route
            path="/"
            element={
              <IndexContainer
                integration={integration as Integration}
                serviceName={MozServices.Default}
                useFxAStatusResult={mockUseFxAStatus({
                  supportsCanLinkAccountUid,
                })}
              />
            }
          />
          <Route path="*" element={null} />
        </Routes>
      </MachineRoot>
    </MemoryRouter>
  );
}

const submit = (email = MOCK_EMAIL) =>
  act(async () => {
    await pageProps!.processEmailSubmission(email);
  });

const sentEvents = () => reduceSpy.mock.calls.map(([, event]) => event);
const sentTypes = () => sentEvents().map(({ type }) => type);

describe('Index container with the auth machine', () => {
  const web = createMockIndexWebIntegration;
  const oauthWeb = () => createMockIndexOAuthIntegration({});

  describe.each([
    ['X10', web, EXISTING_PASSWORDLESS, '', '/signin_passwordless_code'],
    [
      'X10',
      oauthWeb,
      EXISTING_PASSWORDLESS,
      '',
      '/oauth/signin_passwordless_code',
    ],
    ['X11', web, EXISTING, '', '/signin'],
    ['X11', oauthWeb, EXISTING, '', '/oauth/signin'],
    [
      'X12',
      web,
      NEW_PASSWORDLESS,
      '?force_passwordless=true',
      '/signin_passwordless_code',
    ],
    [
      'X12',
      oauthWeb,
      NEW_PASSWORDLESS,
      '?force_passwordless=true',
      '/oauth/signin_passwordless_code',
    ],
    ['X13', web, NEW, '', '/signup'],
    ['X13', oauthWeb, NEW, '', '/oauth/signup'],
  ])('%s', (_, createIntegration, status, search, to) => {
    const submitWith = async (flows: string[]) => {
      mockNavigate.mockClear();
      mockAuthClient.accountStatusByEmail.mockResolvedValue(status);
      const integration = createIntegration();
      const { unmount } = renderIndex({ flows, integration, search });
      await submit();
      unmount();
      return navigateCalls(mockNavigate);
    };

    it(`navigates to ${to} with the state of the flag-off path`, async () => {
      const off = await submitWith([]);
      expect(sentEvents()).toEqual([]);

      const on = await submitWith(['entry']);
      expect(sentTypes()).toEqual(['EMAIL_SUBMITTED', 'ACCOUNT_STATUS']);

      expect(on).toEqual(off);
      expect(on).toEqual([[to, expect.anything()]]);
    });
  });

  describe.each([
    ['X10', EXISTING_PASSWORDLESS, '', { hasPasskey: true }],
    ['X12', NEW_PASSWORDLESS, '?force_passwordless=true', { isSignup: true }],
  ])('%s code send', (_, status, search, state) => {
    it.each([
      ['is sent', true],
      ['fails', false],
    ])(
      'sends one code before the navigation, and when it %s codeSent is %s',
      async (_, codeSent) => {
        mockAuthClient.accountStatusByEmail.mockResolvedValue(status);
        if (!codeSent) {
          mockAuthClient.passwordlessSendCode.mockRejectedValue(
            AuthUiErrors.THROTTLED
          );
        }
        renderIndex({ search });
        await submit();

        const { passwordlessSendCode } = mockAuthClient;
        expect(passwordlessSendCode).toHaveBeenCalledTimes(1);
        expect(navigateCalls(mockNavigate)).toEqual([
          [
            '/signin_passwordless_code',
            {
              state: expect.objectContaining({
                ...state,
                email: MOCK_EMAIL,
                codeSent,
              }),
              replace: false,
            },
          ],
        ]);
        expect(passwordlessSendCode.mock.invocationCallOrder[0]).toBeLessThan(
          mockNavigate.mock.invocationCallOrder[0]
        );
      }
    );
  });

  describe('login_hint auto-submit', () => {
    const search = `?login_hint=${encodeURIComponent(MOCK_EMAIL)}`;

    it('keeps the form hidden and requests the status one time while it is pending', async () => {
      let resolveStatus: (status: object) => void = () => {};
      mockAuthClient.accountStatusByEmail.mockReturnValue(
        new Promise((resolve) => {
          resolveStatus = resolve;
        })
      );
      renderIndex({ search });

      await waitFor(() =>
        expect(machineState()).toBe('identifying.checkingAccount')
      );
      expect(IndexModule.default).not.toHaveBeenCalled();

      await act(async () => resolveStatus(EXISTING));
      expect(navigateCalls(mockNavigate)).toEqual([
        ['/signin', { state: expect.anything(), replace: false }],
      ]);
      expect(mockAuthClient.accountStatusByEmail).toHaveBeenCalledTimes(1);
      expect(IndexModule.default).not.toHaveBeenCalled();
    });

    it('shows the form with the error when the status request fails', async () => {
      mockAuthClient.accountStatusByEmail.mockRejectedValue(
        AuthUiErrors.UNEXPECTED_ERROR
      );
      renderIndex({ search });

      await screen.findByText('email-first mock');
      await waitFor(() =>
        expect(pageProps!.errorBannerMessage).toBe(
          AuthUiErrors.UNEXPECTED_ERROR.message
        )
      );
      expect(machineState()).toBe('identifying.emailFirst');
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe('late submit', () => {
    // The mocked navigate keeps the page open, as a lazy route does while it loads.
    it.each([
      ['/signin', EXISTING],
      ['/signup', NEW],
    ])(
      'navigates to %s with the second email when the page is still open',
      async (to, status) => {
        mockAuthClient.accountStatusByEmail.mockResolvedValue(status);
        const run = async (flows: string[]) => {
          mockNavigate.mockClear();
          const { unmount } = renderIndex({ flows });
          await submit('first@example.com');
          await submit('second@example.com');
          const banner = pageProps!.errorBannerMessage;
          unmount();
          return { banner, navigates: navigateCalls(mockNavigate) };
        };
        const off = await run([]);
        const on = await run(['entry']);

        expect(on).toEqual(off);
        expect(on.banner).toBe('');
        expect(on.navigates[1]).toEqual([
          to,
          {
            state: expect.objectContaining({ email: 'second@example.com' }),
            replace: false,
          },
        ]);
      }
    );

    it.each([
      ['succeeds', EXISTING, 1],
      ['fails', undefined, 0],
    ])(
      'does the same as the flag-off path when the user leaves and the request then %s',
      async (_, status, navigations) => {
        const run = async (flows: string[]) => {
          mockNavigate.mockClear();
          let settle: () => void = () => {};
          mockAuthClient.accountStatusByEmail.mockReturnValue(
            new Promise((resolve, reject) => {
              settle = () =>
                status
                  ? resolve(status)
                  : reject(AuthUiErrors.UNEXPECTED_ERROR);
            })
          );
          const { unmount } = renderIndex({ flows });
          let submitted: Promise<void> | undefined;
          await act(async () => {
            submitted = pageProps!.processEmailSubmission(MOCK_EMAIL);
          });
          await leavePage();
          await act(async () => {
            settle();
            await submitted;
          });
          unmount();
          return navigateCalls(mockNavigate);
        };
        const off = await run([]);
        const on = await run(['entry']);

        expect(off).toHaveLength(navigations);
        expect(on).toEqual(off);
      }
    );
  });

  describe('failed submit', () => {
    const failures: [
      string,
      () => Parameters<typeof renderIndex>[0],
      object,
    ][] = [
      [
        'the account status request fails',
        () => {
          mockAuthClient.accountStatusByEmail.mockRejectedValueOnce(
            AuthUiErrors.UNEXPECTED_ERROR
          );
          return {};
        },
        AuthUiErrors.UNEXPECTED_ERROR,
      ],
      [
        'the email domain check fails',
        () => {
          mockAuthClient.accountStatusByEmail.mockResolvedValueOnce(NEW);
          (checkEmailDomain as jest.Mock).mockRejectedValueOnce(
            AuthUiErrors.INVALID_EMAIL_DOMAIN
          );
          return {};
        },
        AuthUiErrors.INVALID_EMAIL_DOMAIN,
      ],
      [
        'the code send is blocked',
        () => {
          mockAuthClient.accountStatusByEmail.mockResolvedValueOnce(
            EXISTING_PASSWORDLESS
          );
          mockAuthClient.passwordlessSendCode.mockRejectedValueOnce(
            AuthUiErrors.REQUEST_BLOCKED
          );
          return {};
        },
        AuthUiErrors.REQUEST_BLOCKED,
      ],
      [
        'the user cancels the Firefox account prompt',
        () => {
          jest
            .spyOn(firefox, 'fxaCanLinkAccount')
            .mockResolvedValueOnce({ ok: false })
            .mockResolvedValue({ ok: true });
          return {
            integration: createMockIndexOAuthNativeIntegration(),
            supportsCanLinkAccountUid: false,
          };
        },
        AuthUiErrors.USER_CANCELED_LOGIN,
      ],
    ];

    const errorMessages = () => ({
      banner: pageProps!.errorBannerMessage,
      tooltip: pageProps!.tooltipErrorMessage,
    });

    it.each(failures)(
      'when %s, returns to identifying.emailFirst with the flag-off error',
      async (_, setup, error) => {
        const { unmount } = renderIndex({ ...setup(), flows: [] });
        await submit();
        const off = {
          errors: errorMessages(),
          submitFail: submitFailSpy.mock.calls.slice(),
        };
        unmount();
        submitFailSpy.mockClear();

        renderIndex(setup());
        await submit();

        expect(sentEvents()).toEqual([
          { type: 'EMAIL_SUBMITTED' },
          { type: 'ACCOUNT_STATUS_FAILED', error },
        ]);
        expect(machineState()).toBe('identifying.emailFirst');
        expect(mockNavigate).not.toHaveBeenCalled();
        expect(errorMessages()).not.toEqual({ banner: '', tooltip: '' });
        expect({
          errors: errorMessages(),
          submitFail: submitFailSpy.mock.calls,
        }).toEqual(off);
      }
    );

    it.each(failures)(
      'when %s, the next submit navigates',
      async (_, setup) => {
        renderIndex(setup());
        await submit();
        await submit();
        expect(sentTypes().slice(2)).toEqual([
          'EMAIL_SUBMITTED',
          'ACCOUNT_STATUS',
        ]);
        expect(mockNavigate).toHaveBeenCalledTimes(1);
      }
    );

    it('sends no event for an invalid email', async () => {
      renderIndex();
      await submit('not an email');

      expect(sentEvents()).toEqual([]);
      expect(machineState()).toBe('identifying.emailFirst');
      expect(pageProps!.tooltipErrorMessage).toBe(
        AuthUiErrors.EMAIL_REQUIRED.message
      );
    });

    it('shows the error and sends no ACCOUNT_STATUS_FAILED when the navigation throws', async () => {
      mockNavigate.mockImplementationOnce(() => {
        throw AuthUiErrors.UNEXPECTED_ERROR;
      });
      renderIndex();
      await submit();

      expect(sentTypes()).toEqual(['EMAIL_SUBMITTED', 'ACCOUNT_STATUS']);
      expect(pageProps!.errorBannerMessage).toBe(
        AuthUiErrors.UNEXPECTED_ERROR.message
      );
    });
  });
});
