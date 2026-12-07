/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { isKnownCollection, KnownCollection } from './types';

const OTHER_PATHS = (
  <>
    <ellipse cx="8" cy="4" rx="5.25" ry="2.25" />
    <path d="M2.75 4v8c0 1.24 2.35 2.25 5.25 2.25s5.25-1 5.25-2.25V4" />
    <path d="M2.75 8c0 1.24 2.35 2.25 5.25 2.25S13.25 9.24 13.25 8" />
  </>
);

const PATHS: Record<KnownCollection, React.ReactNode> = {
  bookmarks: (
    <path d="m8 1.8 1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" />
  ),
  history: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 4.5V8l2.5 1.5" />
    </>
  ),
  tabs: (
    <>
      <rect x="1.75" y="3.75" width="12.5" height="9.5" rx="2" />
      <path d="M1.75 7.25h5v-3.5" />
    </>
  ),
  passwords: (
    <>
      <rect x="3" y="7" width="10" height="7.25" rx="2" />
      <path d="M5.25 7V4.75a2.75 2.75 0 0 1 5.5 0V7" />
    </>
  ),
  addresses: (
    <>
      <path d="M8 14.25s4.75-4.2 4.75-7.75a4.75 4.75 0 0 0-9.5 0c0 3.55 4.75 7.75 4.75 7.75z" />
      <circle cx="8" cy="6.5" r="1.75" />
    </>
  ),
  creditcards: (
    <>
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="2" />
      <path d="M1.75 6.5h12.5M4.5 10H7" />
    </>
  ),
  addons: (
    <path d="M6.25 2.75h3.5v2.5h3.5v3h-1.25a1.5 1.5 0 0 0 0 3h1.25v2h-10.5v-8h3.5z" />
  ),
  forms: (
    <>
      <rect x="1.75" y="4.75" width="12.5" height="6.5" rx="1.5" />
      <path d="M4.75 6.75v2.5" />
    </>
  ),
};

export const CollectionIcon = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...{ className }}
  >
    {isKnownCollection(name) ? PATHS[name] : OTHER_PATHS}
  </svg>
);

export default CollectionIcon;
