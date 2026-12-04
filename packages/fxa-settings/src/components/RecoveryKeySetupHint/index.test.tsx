/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { fireEvent, screen, waitFor } from '@testing-library/react';
import { logViewEvent } from '../../lib/metrics';
import RecoveryKeySetupHint, { MAX_HINT_LENGTH } from '.';
import { viewName } from '../Settings/PageRecoveryKeyCreate';
import { renderWithRouter } from '../../models/mocks';
import { AuthUiErrorNos } from '../../lib/auth-errors/auth-errors';
import userEvent from '@testing-library/user-event';
import GleanMetrics from '../../lib/glean';

const unexpectedError: any = AuthUiErrorNos[999];

const updateHintWithSuccess = jest.fn().mockResolvedValue(undefined);
const updateHintWithError = jest.fn().mockRejectedValue(unexpectedError);

const navigateForward = jest.fn();

jest.mock('../../lib/metrics', () => ({
  usePageViewEvent: jest.fn(),
  logViewEvent: jest.fn(),
}));

jest.mock('../../models/AlertBarInfo');

jest.mock('../../lib/glean', () => ({
  __esModule: true,
  default: { recoveryKey: { hintView: jest.fn() } },
}));

const renderWithContext = (updateRecoveryKeyHint: jest.Mock) => {
  renderWithRouter(
    <RecoveryKeySetupHint
      {...{
        updateRecoveryKeyHint,
        navigateForward,
        viewName,
        flow: 'settings',
      }}
    />
  );
};

describe('RecoveryKeySetupHint', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders as expected', async () => {
    renderWithContext(updateHintWithSuccess);

    screen.getByRole('heading', {
      level: 2,
      name: 'Add a hint to help find your key',
    });
    screen.getByText(
      'This hint should help you remember where you stored your account recovery key. We can show it to you during the password reset to recover your data.'
    );
    screen.getByRole('textbox', { name: 'Enter a hint (optional)' });
    screen.getByRole('button', { name: 'Finish' });
  });

  it('emits the expected metrics when the user lands on this step of the flow', () => {
    renderWithContext(updateHintWithSuccess);
    expect(logViewEvent).toHaveBeenCalledTimes(1);
    expect(logViewEvent).toHaveBeenCalledWith(
      `flow.${viewName}`,
      'create-hint.view'
    );
  });

  it('saves the hint on submit if the user has entered a valid hint in the text input', async () => {
    renderWithContext(updateHintWithSuccess);
    const hintValue = 'Ye Olde Hint';
    const textInput = screen.getByRole('textbox', {
      name: 'Enter a hint (optional)',
    });
    const submitButton = screen.getByText('Finish');
    fireEvent.input(textInput, {
      target: { value: hintValue },
    });
    await waitFor(() => {
      expect(textInput).toHaveValue(hintValue);
    });
    fireEvent.click(submitButton);
    await waitFor(() => {
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'create-hint.submit'
      );
      expect(updateHintWithSuccess).toHaveBeenCalledWith(hintValue);
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'create-hint.success'
      );
      expect(navigateForward).toHaveBeenCalledTimes(1);
    });
  });

  it('limits the input to a max length', async () => {
    const user = userEvent.setup();
    renderWithContext(updateHintWithSuccess);
    const hintValueTooLong = 'a'.repeat(MAX_HINT_LENGTH + 5);
    const textInput = screen.getByRole('textbox', {
      name: 'Enter a hint (optional)',
    });
    await user.type(textInput, hintValueTooLong);
    expect(textInput).toHaveValue('a'.repeat(MAX_HINT_LENGTH));
  });

  it('logs an error if saving a valid hint failed', async () => {
    renderWithContext(updateHintWithError);
    const hintValue = 'Ye Olde Hint';
    const textInput = screen.getByRole('textbox', {
      name: 'Enter a hint (optional)',
    });
    const submitButton = screen.getByText('Finish');
    fireEvent.input(textInput, {
      target: { value: hintValue },
    });
    await waitFor(() => {
      expect(textInput).toHaveValue(hintValue);
    });
    fireEvent.click(submitButton);
    await waitFor(() => {
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'create-hint.submit'
      );
      expect(updateHintWithError).toHaveBeenCalledWith(hintValue);
      // logs the error
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'create-hint.fail',
        unexpectedError
      );
      expect(navigateForward).not.toHaveBeenCalled();
      // displays an error banner
      screen.getByText('Unexpected error');
      expect(textInput).not.toHaveAttribute('aria-describedby');
    });
  });

  it('shows an invalid hint in the error banner and describes the input with it', async () => {
    const user = userEvent.setup();
    renderWithContext(updateHintWithSuccess);
    const textInput = screen.getByRole('textbox', {
      name: 'Enter a hint (optional)',
    });
    const hintWithControlChar = 'hint\u0007';
    await user.type(textInput, hintWithControlChar);
    await user.click(screen.getByRole('button', { name: 'Finish' }));
    const errorText = /cannot contain unsafe unicode characters/;
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(errorText);
    });
    expect(textInput).toHaveAccessibleDescription(errorText);
    expect(updateHintWithSuccess).not.toHaveBeenCalled();
  });

  it('navigates the user forward on submit without saving a hint, if the user has not entered one', async () => {
    renderWithContext(updateHintWithSuccess);
    const submitButton = screen.getByText('Finish');
    fireEvent.click(submitButton);
    await waitFor(() => {
      expect(updateHintWithSuccess).not.toHaveBeenCalled();
      expect(logViewEvent).toHaveBeenCalledWith(
        `flow.${viewName}`,
        'create-hint.skip'
      );
      expect(navigateForward).toHaveBeenCalledTimes(1);
    });
  });

  it('records the hint view once with the flow and tags the finish button', () => {
    renderWithContext(updateHintWithSuccess);
    expect(GleanMetrics.recoveryKey.hintView).toHaveBeenCalledTimes(1);
    expect(GleanMetrics.recoveryKey.hintView).toHaveBeenCalledWith({
      event: { flow: 'settings' },
    });
    expect(screen.getByRole('button', { name: 'Finish' })).toHaveAttribute(
      'data-glean-id',
      'recovery_key_hint_submit'
    );
  });
});
