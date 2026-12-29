/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Link } from 'react-router';
import AccountSearch from '../PageAccountSearch';
import AccountTimeline from './AccountTimeline';

export const PageAccountTimeline = () => (
  <AccountSearch
    heading="Account Timeline (preview)"
    intro={
      <p className="mb-1">
        See what happened on an account and its emails in one list. This page is
        read-only. To change an account, use{' '}
        <Link to="/account-search" className="underline text-violet-900">
          Account Search
        </Link>
        .
      </p>
    }
    AccountView={AccountTimeline}
  />
);

export default PageAccountTimeline;
