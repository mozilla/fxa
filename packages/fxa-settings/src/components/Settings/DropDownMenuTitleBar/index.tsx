/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import classNames from 'classnames';
import { ReactComponent as CloseIconLegacy } from '@fxa/shared/assets/images/close.svg';
import { ReactComponent as CloseIconNova } from '../../Icons/nova/close.min.svg';
import { withNova } from '../../../lib/nova';
import { useFtlMsgResolver } from '../../../models/hooks';

const CloseIcon = withNova(CloseIconLegacy, CloseIconNova);

type DropDownMenuTitleBarProps = {
  title: string;
  onClose: () => void;
  className?: string;
};

export const DropDownMenuTitleBar = ({
  title,
  onClose,
  className,
}: DropDownMenuTitleBarProps) => {
  const closeTitle = useFtlMsgResolver().getMsg('modal-close-title', 'Close');

  return (
    <div className={classNames('nova:w-full', className)}>
      {/* Clicking the toggle again closes the menu, so
          there is no need to display the close button for non-mobile
          devices, even for screen readers. */}
      <button
        onClick={onClose}
        title={closeTitle}
        className="absolute top-5 end-5 nova:top-3 nova:end-2 nova:p-2 mobileLandscape:hidden rounded-sm nova:rounded-full nova:hover:bg-button-hover nova:active:bg-button-active focus-visible-default outline-offset-2 nova:focus-visible:focus-ring"
      >
        <CloseIcon width="16" height="16" className="fill-current" />
      </button>
      <div className="mt-12 px-8 text-center mobileLandscape:mt-0 nova:flex nova:items-center nova:min-h-[2.5rem] nova:mt-0 nova:mb-2 nova:ps-2 nova:pe-10 nova:text-sm nova:leading-5 nova:text-start nova:font-semibold nova:mobileLandscape:justify-center nova:mobileLandscape:min-h-[2rem] nova:mobileLandscape:mb-0 nova:mobileLandscape:px-2 nova:mobileLandscape:text-center">
        <h2>{title}</h2>
      </div>
    </div>
  );
};

export default DropDownMenuTitleBar;
