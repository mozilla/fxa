/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, fireEvent, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { Subject } from './mocks';
import { Constants } from '../../lib/constants';
import * as ReactUtils from '../../../../fxa-react/lib/utils';
import GleanMetrics from '../../lib/glean';

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: { recoveryKey: { downloadView: jest.fn(), hintView: jest.fn() } },
}));

const mockNavigateWithQuery = jest.fn();
jest.mock('../../lib/hooks/useNavigateWithQuery', () => ({
  useNavigateWithQuery: () => mockNavigateWithQuery,
}));

function mockReactUtilsModule() {
  jest.spyOn(ReactUtils, 'hardNavigate').mockImplementation(() => {});
}

describe('InlineRecoveryKeySetup', () => {
  beforeEach(() => {
    localStorage.clear();
    mockNavigateWithQuery.mockClear();
    mockReactUtilsModule();
  });

  it('renders as expected, step 1', () => {
    renderWithLocalizationProvider(<Subject currentStep={1} />);

    // Expect 'create' component to be rendered
    screen.getByRole('heading', {
      name: 'Got a minute to protect your data?',
    });
  });
  it('renders as expected, step 2', async () => {
    await act(() => {
      renderWithLocalizationProvider(<Subject currentStep={2} />);
    });

    screen.getByText('Account recovery key created', { exact: false });

    screen.getByRole('heading', {
      name: 'Secure your account',
    });
    screen.getByLabelText(
      'Illustration to represent an account recovery key.',
      {
        selector: 'svg',
        exact: false,
      }
    );
    screen.getByRole('heading', {
      name: 'Download and store it now',
    });
    screen.getByText(
      'Store this key somewhere you’ll remember — you won’t be able to get back to this page later.'
    );

    // Renders RecoveryKeySetupDownload
    screen.getByRole('heading', {
      name: 'Places to store your key:',
    });
    expect(GleanMetrics.recoveryKey.downloadView).toHaveBeenCalledWith({
      event: { flow: 'inline' },
    });
  });
  it('renders as expected, step 3', () => {
    renderWithLocalizationProvider(<Subject currentStep={3} />);
    screen.getByRole('heading', {
      name: 'Security recommendation',
    });
    // Renders RecoveryKeySetupHint
    screen.getByRole('heading', {
      name: 'Add a hint to help find your key',
    });
    expect(GleanMetrics.recoveryKey.hintView).toHaveBeenCalledWith({
      event: { flow: 'inline' },
    });
  });

  it('finishing the hint step navigates to `pair` as a completed sign-in', async () => {
    const user = userEvent.setup();
    renderWithLocalizationProvider(<Subject currentStep={3} />);
    await user.click(screen.getByRole('button', { name: 'Finish' }));
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/pair', {
      state: { origin: 'signin' },
    });
  });

  it('clicks `do it later` navigates to `pair`', async () => {
    renderWithLocalizationProvider(<Subject />);
    await act(async () => {
      fireEvent.click(await screen.findByText('Do it later'));
    });
    expect(mockNavigateWithQuery).toHaveBeenCalledWith('/pair', {
      state: { origin: 'signin' },
    });
    expect(ReactUtils.hardNavigate).not.toHaveBeenCalled();
    expect(
      localStorage.getItem(
        Constants.DISABLE_PROMO_ACCOUNT_RECOVERY_KEY_DO_IT_LATER
      )
    ).toBe('true');
  });
});
