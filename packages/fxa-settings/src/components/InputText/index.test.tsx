/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { screen, cleanup, fireEvent } from '@testing-library/react';
import { renderWithLocalizationProvider } from 'fxa-react/lib/test-utils/localizationProvider';
import InputText from '.';

const label = 'Eveything to Nothing';

describe('InputText', () => {
  it('renders as expected', () => {
    const { container } = renderWithLocalizationProvider(
      <InputText {...{ label }} />
    );
    expect(screen.getByTestId('input-container')).toBeInTheDocument();
    expect(screen.getByTestId('input-label')).toBeInTheDocument();
    expect(screen.getByTestId('input-field')).toBeInTheDocument();
    expect(screen.getByTestId('input-label')).toHaveTextContent(label);
    expect(container).toMatchSnapshot();
  });

  it('can be disabled', () => {
    renderWithLocalizationProvider(<InputText {...{ label }} disabled />);
    expect(screen.getByTestId('input-field')).toBeDisabled();
  });

  it('can have default text', () => {
    const defaultValue = 'Forest Whitaker';
    renderWithLocalizationProvider(<InputText {...{ label, defaultValue }} />);
    expect(screen.getByTestId('input-field')).toHaveValue(defaultValue);
  });

  it('accepts various input types', () => {
    ['text', 'email', 'tel', 'number', 'url', 'password'].forEach(
      (inputType) => {
        const type = inputType as
          | 'text'
          | 'email'
          | 'tel'
          | 'number'
          | 'url'
          | 'password';
        renderWithLocalizationProvider(<InputText {...{ label, type }} />);
        expect(screen.getByTestId('input-field')).toHaveAttribute('type', type);
        // Cleanup because we want to find this element again within the same test
        cleanup();
      }
    );
  });

  it('can render adjacent children', () => {
    renderWithLocalizationProvider(
      <InputText {...{ label }}>
        <p data-testid="input-children">Hey</p>
      </InputText>
    );
    expect(screen.getByTestId('input-children')).toBeInTheDocument();
  });

  it('can set the enterKeyHint attribute', () => {
    renderWithLocalizationProvider(
      <InputText {...{ label, enterKeyHint: 'next' }} />
    );
    expect(screen.getByTestId('input-field')).toHaveAttribute(
      'enterkeyhint',
      'next'
    );
  });

  it('calls onKeyDown when a key is pressed', () => {
    const onKeyDown = jest.fn();
    renderWithLocalizationProvider(<InputText {...{ label, onKeyDown }} />);
    fireEvent.keyDown(screen.getByTestId('input-field'), { key: 'Enter' });
    expect(onKeyDown).toHaveBeenCalled();
  });

  it('can set autoCapitalize attribute', () => {
    renderWithLocalizationProvider(
      <InputText {...{ label, autoCapitalize: 'off' }} />
    );
    expect(screen.getByTestId('input-field')).toHaveAttribute(
      'autocapitalize',
      'off'
    );
  });

  it('marks the input invalid without a tooltip when it has errorText', () => {
    renderWithLocalizationProvider(
      <InputText {...{ label, errorText: 'Incorrect password' }} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('Incorrect password')).not.toBeInTheDocument();
  });

  it('does not set aria-invalid without errors', () => {
    renderWithLocalizationProvider(<InputText {...{ label }} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });
});
