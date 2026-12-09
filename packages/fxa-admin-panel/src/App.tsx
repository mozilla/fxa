/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useState } from 'react';
import { UserContext } from './hooks/UserContext';
import { GuardContext } from './hooks/GuardContext';
import { Route, Routes, BrowserRouter, Navigate } from 'react-router';
import AppLayout from './components/AppLayout';
import AccountSearch from './components/PageAccountSearch';
import PageAccountTimeline from './components/PageAccountTimeline';
import { PagePermissions } from './components/PagePermissions';
import { IClientConfig, IUserInfo } from '../interfaces';
import { AdminPanelFeature, AdminPanelGuard } from '@fxa/shared/guards';
import PageRelyingParties from './components/PageRelyingParties';
import PageAccountDelete from './components/PageAccountDelete';
import PageRateLimiting from './components/PageRateLimiting';
import PageRateLimitRules from './components/PageRateLimitRules';
import PageAccountReset from './components/PageAccountReset';
import PageAccountDisable from './components/PageAccountDisable';
import PageEmailBlocklist from './components/PageEmailBlocklist';
import PageWafTokens from './components/PageWafTokens';
import PageDomainBlocklist from './components/PageDomainBlocklist';
import PageOAuthScopes from './components/PageOAuthScopes';

const App = ({ config }: { config: IClientConfig }) => {
  const [guard, setGuard] = useState<AdminPanelGuard>(config.guard);
  const [user, setUser] = useState<IUserInfo>(config.user);
  return (
    <BrowserRouter>
      <GuardContext.Provider value={{ guard, setGuard }}>
        <UserContext.Provider value={{ user, setUser }}>
          <AppLayout>
            <Routes>
              {guard.allow(AdminPanelFeature.AccountSearch, user.group) && (
                <>
                  <Route path="/account-search" element={<AccountSearch />} />
                  <Route
                    path="/account-timeline"
                    element={<PageAccountTimeline />}
                  />
                  <Route path="/" element={<Navigate to="/account-search" />} />
                </>
              )}
              {guard.allow(AdminPanelFeature.RelyingParties, user.group) && (
                <Route
                  path="/relying-parties"
                  element={<PageRelyingParties />}
                />
              )}
              {guard.allow(AdminPanelFeature.AccountDelete, user.group) && (
                <Route path="/account-delete" element={<PageAccountDelete />} />
              )}
              {guard.allow(AdminPanelFeature.RateLimiting, user.group) && (
                <Route path="/rate-limiting" element={<PageRateLimiting />} />
              )}
              <Route
                path="/rate-limit-rules"
                element={<PageRateLimitRules />}
              />
              {guard.allow(AdminPanelFeature.AccountReset, user.group) && (
                <Route path="/account-reset" element={<PageAccountReset />} />
              )}
              {guard.allow(
                AdminPanelFeature.BulkDisableAccounts,
                user.group
              ) && (
                <Route
                  path="/account-disable"
                  element={<PageAccountDisable />}
                />
              )}
              {guard.allow(AdminPanelFeature.EmailBlocklist, user.group) && (
                <Route
                  path="/email-blocklist"
                  element={<PageEmailBlocklist />}
                />
              )}
              {guard.allow(AdminPanelFeature.ManageWafTokens, user.group) && (
                <Route path="/waf-tokens" element={<PageWafTokens />} />
              )}
              {guard.allow(AdminPanelFeature.DomainBlocklist, user.group) && (
                <Route
                  path="/domain-blocklist"
                  element={<PageDomainBlocklist />}
                />
              )}
              {guard.allow(AdminPanelFeature.OAuthScopes, user.group) && (
                <Route path="/oauth-scopes" element={<PageOAuthScopes />} />
              )}
              <Route path="/permissions" element={<PagePermissions />} />
            </Routes>
          </AppLayout>
        </UserContext.Provider>
      </GuardContext.Provider>
    </BrowserRouter>
  );
};

export default App;
