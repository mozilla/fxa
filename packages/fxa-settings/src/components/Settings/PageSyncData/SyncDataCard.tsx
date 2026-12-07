/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useContext, useEffect, useRef } from 'react';
import Head from 'fxa-react/components/Head';
import { AppLayoutContext } from '../../AppLayout';
import ButtonBack from '../../ButtonBack';

export type SyncDataCardProps = {
  localizedTitle: string;
  localizedBackButtonTitle: string;
  /** The element that takes the focus when the view shows. The heading takes it when the element is absent. */
  initialFocusId?: string;
  onBack: () => void;
  children: React.ReactNode;
};

export const SYNC_DATA_HEADING_ID = 'sync-data-heading';
/** A view gives this id to the control that takes focus when a delete removes the control that had it. */
export const SYNC_DATA_FOCUS_FALLBACK_ID = 'sync-data-focus-fallback';

/** The page card of the Sync data views: a wider FlowContainer that moves the focus when the view changes, to its h1 by default. */
export const SyncDataCard = ({
  localizedTitle,
  localizedBackButtonTitle,
  initialFocusId,
  onBack,
  children,
}: SyncDataCardProps) => {
  const inAppLayout = useContext(AppLayoutContext);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(
    () =>
      (
        (initialFocusId && document.getElementById(initialFocusId)) ||
        headingRef.current
      )?.focus(),
    [localizedTitle, initialFocusId]
  );

  return (
    <>
      {/* Room for the alert bar, which shows over the top of the page after a delete. A box with a height also stops the margin of the card from moving the bar down with it. */}
      <div className="h-8 tablet:h-px" aria-hidden />
      {/* The transparent border shows as the card outline in Windows high contrast mode. */}
      <div className="max-w-2xl mx-auto mt-6 p-6 mobileLandscape:p-10 nova:p-4 nova:mobileLandscape:p-10 tablet:my-10 flex flex-col bg-box text-default shadow tablet:rounded-xl nova:rounded-2xl nova:mx-4 nova:[@media(min-width:44rem)]:mx-auto border border-transparent">
        {!inAppLayout && <Head title={localizedTitle} />}
        <div className="flex items-center mb-4">
          <ButtonBack
            onClick={onBack}
            localizedTitle={localizedBackButtonTitle}
            localizedAriaLabel={localizedBackButtonTitle}
          />
          <h1
            ref={headingRef}
            tabIndex={-1}
            id={SYNC_DATA_HEADING_ID}
            className="font-header font-heading text-xl min-w-0 break-words focus:outline-none"
          >
            {localizedTitle}
          </h1>
        </div>
        {children}
      </div>
    </>
  );
};

export default SyncDataCard;
