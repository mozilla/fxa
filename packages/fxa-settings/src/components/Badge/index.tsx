/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { ReactNode } from 'react';
import classNames from 'classnames';
import { FtlMsg } from 'fxa-react/lib/utils';
import { ReactComponent as WarningFill } from '../Icons/nova/warning-fill.min.svg';

export type BadgeType = 'default' | 'beta' | 'new' | 'warning';

export type BadgeProps = {
  type?: BadgeType;
  // Ignored for beta and new, which have fixed labels.
  label?: ReactNode;
  // Ignored for warning, which always shows the warning icon.
  icon?: ReactNode;
  dataTestId?: string;
};

// Colors are tokens from libs/shared/design-tokens/badge.css.
const outlined =
  'border-[color:var(--fxa-badge-border-color)] text-[color:var(--fxa-badge-text-color)]';
const typeClasses: Record<BadgeType, string> = {
  default: outlined,
  beta: outlined,
  new: 'border-transparent bg-[color:var(--fxa-badge-background-color-new)] text-[color:var(--fxa-badge-text-color-new)]',
  warning:
    'border-transparent bg-[color:var(--fxa-badge-background-color-warning)] text-[color:var(--fxa-badge-text-color-warning)]',
};

const Badge = ({ type = 'default', label, icon, dataTestId }: BadgeProps) => {
  const leadingIcon =
    type === 'warning' ? <WarningFill className="w-3 h-3" /> : icon;

  let content: ReactNode = label;
  if (type === 'beta') {
    content = <FtlMsg id="badge-beta">Beta</FtlMsg>;
  } else if (type === 'new') {
    content = <FtlMsg id="badge-new">New</FtlMsg>;
  }

  return (
    <span
      className={classNames(
        'inline-flex w-fit items-center gap-1 rounded-full border px-1.5 py-px text-[13px] leading-4 font-semibold',
        !!leadingIcon && 'ps-1',
        typeClasses[type]
      )}
      data-testid={dataTestId}
    >
      {leadingIcon && (
        <span className="flex shrink-0" aria-hidden>
          {leadingIcon}
        </span>
      )}
      {content}
    </span>
  );
};

export default Badge;
