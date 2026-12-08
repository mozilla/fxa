/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { ReactComponent as BackArrowLegacy } from './back-arrow.svg';
import { useFtlMsgResolver } from '../../models';
import { ReactComponent as Back } from '../Icons/nova/back.min.svg';
import { withNova } from '../../lib/nova';

const BackArrow = withNova(BackArrowLegacy, Back);

interface ButtonBackProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  dataTestId?: string;
  localizedAriaLabel?: string;
  localizedTitle?: string;
}

// This component assumes a parent flex row with the title after it.
const ButtonBack = ({
  onClick = () => window.history.back(),
  dataTestId,
  localizedAriaLabel,
  localizedTitle,
}: ButtonBackProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const localizedButtonTitle =
    localizedTitle || ftlMsgResolver.getMsg('button-back-title', 'Back');
  const localizedButtonAriaLabel =
    localizedAriaLabel ||
    ftlMsgResolver.getMsg('button-back-aria-label', 'Back');

  // Nova: -ms-2 puts the start padding outside the content edge and keeps the hover circle centered.
  return (
    <button
      {...{ onClick }}
      data-testid={dataTestId}
      title={localizedButtonTitle}
      aria-label={localizedButtonAriaLabel}
      className="me-4 p-2 nova:-ms-2 rounded nova:rounded-full focus-visible-default text-deemphasized hover:bg-hover-tint"
    >
      <BackArrow className="w-6 h-auto rtl:transform rtl:-scale-x-100" />
    </button>
  );
};

export default ButtonBack;
