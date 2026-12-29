/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect } from 'react';
import { usePageViewEvent, logViewEvent } from '../../../lib/metrics';
import { ReactComponent as EmailBouncedLegacy } from './graphic_email_bounced.svg';
import { ReactComponent as EmailBouncedNova } from '../../../components/images/nova/email-bounced.min.svg';
import { withNova } from '../../../lib/nova';
import { FtlMsg } from 'fxa-react/lib/utils';
import { useFtlMsgResolver } from '../../../models/hooks';
import { useNavigateWithQuery } from '../../../lib/hooks';

import AppLayout from '../../../components/AppLayout';
import { REACT_ENTRYPOINT } from '../../../constants';
import CardHeader from '../../../components/CardHeader';
import GleanMetrics from '../../../lib/glean';
import { flushGlean } from '../../../lib/glean/flush';
import { useGleanView } from '../../../lib/glean/useGleanView';

const EmailBounced = withNova(EmailBouncedLegacy, EmailBouncedNova);

export type SigninBouncedProps = {
  email?: string;
  onBackButtonClick?: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
  canGoBack?: boolean;
};

export const viewName = 'signin-bounced';

const SigninBounced = ({
  email,
  canGoBack,
  onBackButtonClick,
}: SigninBouncedProps) => {
  usePageViewEvent(viewName, REACT_ENTRYPOINT);
  useGleanView(() => GleanMetrics.login.signinBouncedView());
  const ftlMessageResolver = useFtlMsgResolver();
  const backText = ftlMessageResolver.getMsg('back', 'Back');
  const localizedPageTitle = ftlMessageResolver.getMsg(
    'signin-bounced-page-title',
    'Account locked'
  );
  const navigateWithQuery = useNavigateWithQuery();

  const handleNavigationBack = (event: any) => {
    logViewEvent(viewName, 'link.back', REACT_ENTRYPOINT);
    GleanMetrics.login.signinBouncedBackClick();
    if (onBackButtonClick) {
      onBackButtonClick(event);
    } else {
      window.history.back();
    }
  };

  useEffect(() => {
    if (!email) {
      navigateWithQuery('/');
    }
  }, [email, navigateWithQuery]);

  const createAccountHandler = () => {
    logViewEvent(viewName, 'link.create-account', REACT_ENTRYPOINT);
    GleanMetrics.login.signinBouncedCreateAccountClick();
    localStorage.removeItem('__fxa_storage.accounts');
    sessionStorage.clear();
    navigateWithQuery('/signup');
  };

  const supportHandler = () => {
    logViewEvent(viewName, 'link.support', REACT_ENTRYPOINT);
    GleanMetrics.login.signinBouncedSupportClick();
    flushGlean().then(() =>
      window.location.replace('https://support.mozilla.org/')
    );
  };

  if (!email) {
    return <AppLayout loading />;
  }

  return (
    <AppLayout title={localizedPageTitle}>
      <CardHeader
        headingText="Sorry. We’ve locked your account."
        headingTextFtlId="signin-bounced-header"
      />
      <section>
        <div className="flex justify-center mx-auto">
          <EmailBounced className="w-3/5" aria-hidden />
        </div>
        <FtlMsg id="signin-bounced-message" vars={{ email }}>
          <p className="text-sm mb-6">
            The confirmation email we sent to {email} was returned and we’ve
            locked your account to protect your Firefox data.
          </p>
        </FtlMsg>

        <FtlMsg
          id="signin-bounced-help"
          elems={{
            linkExternal: (
              <button className="link-blue" onClick={supportHandler}>
                let us know
              </button>
            ),
          }}
        >
          <p className="text-sm mb-6 text-grey-400 nova:text-deemphasized">
            If this is a valid email address,{' '}
            <button className="link-blue" onClick={supportHandler}>
              let us know
            </button>{' '}
            and we can help unlock your account.
          </p>
        </FtlMsg>

        <div className="flex flex-col link-blue text-sm">
          <button
            data-testid="signin-bounced-create-account-btn"
            id="create-account"
            className="mb-2 opacity-0 animate-delayed-fade-in"
            onClick={createAccountHandler}
          >
            <FtlMsg id="signin-bounced-create-new-account">
              No longer own that email? Create a new account
            </FtlMsg>
          </button>
          {canGoBack && (
            <button
              className="opacity-0 animate-delayed-fade-in"
              onClick={handleNavigationBack}
              data-testid="signin-bounced-back-btn"
              title={backText}
            >
              <FtlMsg id="back">Back</FtlMsg>
            </button>
          )}
        </div>
      </section>
    </AppLayout>
  );
};

export default SigninBounced;
