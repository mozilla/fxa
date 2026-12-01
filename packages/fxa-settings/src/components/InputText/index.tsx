/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, {
  ChangeEvent,
  useState,
  useCallback,
  ReactElement,
  Ref,
  useRef,
} from 'react';
import classNames from 'classnames';
import { Tooltip } from '../Tooltip';
import { UseFormRegisterReturn } from 'react-hook-form';

export type InputTextProps = {
  value?: string;
  defaultValue?: string | number;
  disabled?: boolean;
  children?: ReactElement;
  label: string;
  placeholder?: string;
  hasErrors?: boolean;
  errorText?: string;
  className?: string;
  inputOnlyClassName?: string;
  inputRef?: Ref<HTMLInputElement>;
  inputRefDOM?: Ref<HTMLInputElement>;
  /** react-hook-form v7 register() return value. When provided, ref/onChange/onBlur/name
   *  are taken from this object (merged with any explicit onChange/onBlurCb/inputRefDOM). */
  registration?: UseFormRegisterReturn;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onFocusCb?: () => void;
  onBlurCb?: () => void;
  onPaste?: (event: React.ClipboardEvent<HTMLInputElement>) => void;
  type?: 'text' | 'email' | 'tel' | 'number' | 'url' | 'password';
  id?: string;
  name?: string;
  prefixDataTestId?: string;
  autoFocus?: boolean;
  maxLength?: number;
  pattern?: string;
  anchorPosition?: 'start' | 'middle' | 'end';
  spellCheck?: boolean;
  // https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofilling-form-controls:-the-autocomplete-attribute
  autoComplete?:
    | 'off'
    | 'username'
    | 'current-password'
    | 'new-password'
    | 'one-time-code'
    | 'email';
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  enterKeyHint?: React.InputHTMLAttributes<HTMLInputElement>['enterKeyHint'];
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  required?: boolean;
  tooltipPosition?: 'top' | 'bottom';
  isPasswordInput?: boolean;
  ariaDescribedBy?: string;
  autoCapitalize?: 'off' | 'sentences' | 'words' | 'characters';
};

export const InputText = ({
  value,
  defaultValue,
  disabled,
  children,
  label,
  placeholder,
  onChange,
  onFocusCb,
  onBlurCb,
  onPaste,
  hasErrors,
  errorText,
  className = '',
  inputOnlyClassName = '',
  inputRef,
  inputRefDOM,
  registration,
  type = 'text',
  id,
  name,
  prefixDataTestId = '',
  autoFocus,
  maxLength,
  pattern,
  anchorPosition,
  spellCheck,
  autoComplete,
  inputMode,
  enterKeyHint,
  onKeyDown,
  required,
  tooltipPosition,
  isPasswordInput = false,
  ariaDescribedBy,
  autoCapitalize,
}: InputTextProps) => {
  const [focused, setFocused] = useState<boolean>(false);
  const [hasContent, setHasContent] = useState<boolean>(defaultValue != null);

  const onFocus = useCallback(() => {
    setFocused(true);
    if (onFocusCb) {
      onFocusCb();
    }
  }, [onFocusCb]);

  const checkHasContent = (event: ChangeEvent<HTMLInputElement>) =>
    setHasContent(event.target.value.length > 0);

  const onBlur = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      checkHasContent(event);
      setFocused(false);
      if (onBlurCb) {
        onBlurCb();
      }
    },
    [onBlurCb]
  );

  const textFieldChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (value !== undefined) {
        onChange && onChange(event);
      } else {
        checkHasContent(event);
        onChange && onChange(event);
      }
    },
    [onChange, value]
  );

  function formatDataTestId(id: string) {
    return prefixDataTestId ? `${prefixDataTestId}-${id}` : id;
  }

  // Store registration ref in a mutable ref to avoid combinedRef recreation
  // on every render (register() returns a new object each call in v7).
  const registrationRefLatest = useRef(registration?.ref);
  registrationRefLatest.current = registration?.ref;

  const combinedRef = useCallback(
    (element: HTMLInputElement | null) => {
      if (inputRefDOM) {
        (inputRefDOM as React.RefObject<HTMLInputElement | null>).current =
          element;
      }
      const refToCall = registrationRefLatest.current || inputRef;
      if (typeof refToCall === 'function') {
        refToCall(element);
      }
    },
    [inputRef, inputRefDOM]
  );

  // When registration is provided, use its name
  const effectiveName = registration ? registration.name : name;

  return (
    <label
      className={classNames(
        'flex text-start rounded transition-all duration-100 ease-in-out border relative outline-none',
        hasErrors || errorText
          ? 'border-red-700 shadow-input-red-focus'
          : focused
            ? 'border-blue-400 shadow-input-blue-focus'
            : 'border-grey-200 dark:border-grey-600',
        disabled
          ? 'border-grey-100 bg-grey-10 dark:border-grey-700 dark:bg-grey-800'
          : 'bg-box',
        'nova:rounded-xl nova:shadow-none nova:outline-offset-[var(--focus-outline-inset)]',
        disabled
          ? 'nova:bg-transparent nova:border-input-disabled nova:opacity-input-disabled'
          : hasErrors || errorText
            ? 'nova:border-error nova:focus-ring nova:outline-error'
            : focused
              ? 'nova:border-accent-primary nova:focus-ring'
              : 'nova:border-interactive',
        className
      )}
      data-testid={formatDataTestId('input-container')}
    >
      <span className="block flex-auto">
        <span
          className={classNames(
            'px-3 w-full cursor-text absolute ltr:origin-top-left rtl:origin-top-right text-sm transition-all duration-100 ease-in-out truncate font-body',
            disabled
              ? 'text-disabled nova:text-default'
              : 'text-grey-900 dark:text-grey-100',
            !disabled &&
              (placeholder || hasContent || focused
                ? 'nova:text-deemphasized'
                : 'nova:text-default'),
            placeholder || hasContent || focused
              ? 'transform scale-80 mt-1 ltr:ml-1 rtl:mr-1 ltr:-left-px rtl:-right-px'
              : 'mt-3 pt-px'
          )}
          data-testid={formatDataTestId('input-label')}
        >
          {label}
        </span>
        <input
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          className={classNames(
            inputOnlyClassName,
            'pb-1 pt-5 px-3 font-body rounded text-start bg-transparent dark:text-grey-10 nova:text-input nova:rounded-xl',
            // password specific width is to accomodate password manager icons
            // that are otherwise hidden and inaccessible under the visibility icon
            // nova: 3.375rem is the eye button plus a 15px gap, so the gaps on each side of the icon match
            isPasswordInput ? 'w-[90%] nova:w-[calc(100%-3.375rem)]' : 'w-full',
            focused
              ? 'outline-none border-none placeholder-grey-500 dark:placeholder-grey-400'
              : '',
            disabled
              ? 'bg-grey-10 dark:bg-grey-800 nova:bg-transparent placeholder-transparent cursor-default'
              : ''
          )}
          data-testid={formatDataTestId('input-field')}
          onChange={(e) => {
            // registration.onChange must fire first to update form state
            // before any trigger() calls in the component's onChange
            registration?.onChange(e);
            textFieldChange(e);
          }}
          ref={combinedRef}
          aria-describedby={ariaDescribedBy}
          onBlur={(e) => {
            registration?.onBlur(e);
            onBlur(e);
          }}
          {...{
            id,
            name: effectiveName,
            disabled,
            onFocus,
            onPaste,
            placeholder,
            type,
            autoFocus,
            maxLength,
            pattern,
            spellCheck,
            autoComplete,
            inputMode,
            enterKeyHint,
            onKeyDown,
            required,
            autoCapitalize,
          }}
        />
      </span>
      {errorText && (
        <Tooltip
          type="error"
          anchorPosition={anchorPosition || 'start'}
          position={tooltipPosition}
          className="-mb-px"
          message={errorText}
        />
      )}
      {children}
    </label>
  );
};

export default InputText;
