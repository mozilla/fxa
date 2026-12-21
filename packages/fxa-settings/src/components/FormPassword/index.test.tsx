/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { typeByTestIdFn } from '../../lib/test-utils';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import { Subject } from './mocks';

export const inputNewPassword = typeByTestIdFn('new-password-input-field');
export const inputVerifyPassword = typeByTestIdFn(
  'verify-password-input-field'
);
export const inputCurrentPassword = typeByTestIdFn(
  'current-password-input-field'
);

const mockNavigate = jest.fn();
jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigate: () => mockNavigate,
}));

describe('with current password field', () => {
  it('renders current password field as expected', () => {
    renderWithLocalizationProvider(<Subject />);
    screen.getByLabelText('Enter current password');
  });

  it('shows validation feedback', async () => {
    renderWithLocalizationProvider(<Subject />);
    await inputNewPassword('password');
    expect(screen.getByTestId('change-password-common')).toContainElement(
      screen.getByTestId('icon-invalid')
    );
  });

  it('announces each rule state as text, not via the icon', async () => {
    const user = userEvent.setup();
    renderWithLocalizationProvider(<Subject />);
    expect(screen.queryByText(/, (not )?met$/)).not.toBeInTheDocument();
    await user.type(screen.getByLabelText('Enter new password'), 'password');
    expect(
      await screen.findByText('Not a commonly used password, not met')
    ).toBeInTheDocument();
    expect(screen.getByText('At least 8 characters, met')).toBeInTheDocument();
    expect(screen.getByTestId('icon-invalid')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('describes the new password field by the requirement list', async () => {
    const user = userEvent.setup();
    renderWithLocalizationProvider(<Subject />);
    const newPasswordField = screen.getByLabelText('Enter new password');
    expect(newPasswordField).toHaveAccessibleDescription(
      'Password requirements At least 8 characters Not your email address Not a commonly used password New password matches confirmation'
    );
    await user.type(newPasswordField, 'password');
    await screen.findByText('Not a commonly used password, not met');
    expect(newPasswordField).toHaveAccessibleDescription(
      /^Password requirements At least 8 characters, met Not your email address, met Not a commonly used password, not met/
    );
  });

  it('disables save until the form is valid', async () => {
    renderWithLocalizationProvider(<Subject />);
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
    await inputCurrentPassword('quuz');
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
    await inputNewPassword('testotesto');
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
    await inputVerifyPassword('testotesto');
    expect(screen.getByTestId('save-password-button')).toBeEnabled();
    await inputNewPassword('testotest0');
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
  });

  it('rejects a new password of spaces only', async () => {
    const spacesOnly = ' '.repeat(8);
    renderWithLocalizationProvider(<Subject />);
    await inputCurrentPassword('quuz');
    await inputNewPassword(spacesOnly);
    await inputVerifyPassword(spacesOnly);
    expect(screen.getByTestId('change-password-length')).toContainElement(
      screen.getByTestId('icon-invalid')
    );
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
  });

  it('accepts a new password padded with spaces', async () => {
    renderWithLocalizationProvider(<Subject />);
    await inputCurrentPassword('quuz');
    await inputNewPassword('    testo1    ');
    await inputVerifyPassword('    testo1    ');
    expect(screen.getByTestId('save-password-button')).toBeEnabled();
  });
});

describe('without current password field', () => {
  it('does not render current password field', () => {
    renderWithLocalizationProvider(<Subject includeCurrentPw={false} />);
    const currentPw = screen.queryByLabelText('Enter current password');
    expect(currentPw).not.toBeInTheDocument();
  });

  it('shows validation feedback', async () => {
    renderWithLocalizationProvider(<Subject includeCurrentPw={false} />);
    await inputNewPassword('password');
    expect(screen.getByTestId('change-password-common')).toContainElement(
      screen.getByTestId('icon-invalid')
    );
  });

  it('disables save until the form is valid', async () => {
    renderWithLocalizationProvider(<Subject includeCurrentPw={false} />);
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
    await inputNewPassword('testotesto');
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
    await inputVerifyPassword('testotesto');
    expect(screen.getByTestId('save-password-button')).toBeEnabled();
    await inputNewPassword('testotest0');
    expect(screen.getByTestId('save-password-button')).toBeDisabled();
  });
});

describe('onFirstFocus', () => {
  it('is called once, on the first focus only', async () => {
    const user = userEvent.setup();
    const onFirstFocus = jest.fn();
    renderWithLocalizationProvider(
      <Subject
        includeCurrentPw={false}
        onFocusMetricsEvent="create-password.engage"
        onFirstFocus={onFirstFocus}
      />
    );
    await user.click(screen.getByLabelText('Enter new password'));
    await user.click(screen.getByLabelText('Confirm new password'));
    await user.click(screen.getByLabelText('Enter new password'));
    expect(onFirstFocus).toHaveBeenCalledTimes(1);
  });

  it('is called without onFocusMetricsEvent', async () => {
    const user = userEvent.setup();
    const onFirstFocus = jest.fn();
    renderWithLocalizationProvider(
      <Subject includeCurrentPw={false} onFirstFocus={onFirstFocus} />
    );
    await user.click(screen.getByLabelText('Enter new password'));
    await user.click(screen.getByLabelText('Confirm new password'));
    expect(onFirstFocus).toHaveBeenCalledTimes(1);
  });
});
