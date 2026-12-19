/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Glean from '@mozilla/glean/web';
import * as GleanMetricsAPI from '@mozilla/glean/metrics';
import { testResetGlean } from '@mozilla/glean/testing';
import { InternalEventMetricType } from '@mozilla/glean/private/metrics/event';
import sinon, { SinonStub } from 'sinon';

import GleanMetrics, { GleanMetricsContext } from './index';
import * as reg from './web/reg';
import * as login from './web/login';
import * as accountPref from './web/accountPref';
import * as passkey from './web/passkey';
import * as passkeyEnterPassword from './web/passkeyEnterPassword';
import * as promoQrMobile from './web/promoQrMobile';
import * as accountBanner from './web/accountBanner';
import * as deleteAccount from './web/deleteAccount';
import * as thirdPartyAuth from './web/thirdPartyAuth';
import * as postVerifySetPassword from './web/postVerifySetPassword';
import * as forcePasswordChange from './web/forcePasswordChange';
import * as dtmDesktop from './web/dtmDesktop';
import * as dtmMobile from './web/dtmMobile';
import * as pairing from './web/pairing';
import * as recoveryKey from './web/recoveryKey';
import * as cadFirefox from './web/cadFirefox';
import * as cadMobilePairUseApp from './web/cadMobilePairUseApp';
import * as cadRedirectDesktop from './web/cadRedirectDesktop';
import * as cadRedirectMobile from './web/cadRedirectMobile';
import * as footer from './web/footer';
import { userIdSha256, userId } from './web/account';
import { oauthClientId, service } from './web/relyingParty';
import {
  deviceType,
  entrypoint,
  flowId,
  pairingChannelHash,
} from './web/session';
import * as utm from './web/utm';
import * as entrypointQuery from './web/entrypoint';
import { eventsMap } from './web/index';
import { Config } from '../config';
import { WebIntegration, useAccount, WebIntegrationData } from '../../models';
import { MetricsFlow } from '../metrics-flow';
import { currentAccount } from '../cache';
import {
  capturePairingChannelParams,
  resetPairingChannelParamsForTest,
} from '../pairing-channel-params';

jest.mock('../../lib/cache', () => ({
  currentAccount: jest.fn(),
}));

let mockLazyEventsGate: Promise<void> = Promise.resolve();
jest.mock('./load-lazy-events', () => ({
  loadLazyEvents: async () => {
    await mockLazyEventsGate;
    return jest.requireActual('./load-lazy-events').loadLazyEvents();
  },
}));

const sandbox = sinon.createSandbox();
const mockConfig: Config['glean'] = {
  enabled: false,
  applicationId: 'testo',
  uploadEnabled: true,
  appDisplayVersion: '9001',
  appChannel: 'test',
  serverEndpoint: 'https://metrics.example.io/',
  logPings: false,
  debugViewTag: '',
};
let mockMetricsFlow: MetricsFlow | null = null;
const mockAccount = {
  uid: 'testo',
  metricsEnabled: true,
  recoveryKey: { exists: true },
  totpActive: true,
  hasSecondaryVerifiedEmail: false,
} as unknown as ReturnType<typeof useAccount>;
let mockUserAgent = '';
const mockIntegration = { data: {} } as unknown as WebIntegration;
const mockMetricsContext: GleanMetricsContext = {
  metricsFlow: mockMetricsFlow,
  userAgent: mockUserAgent,
  integration: mockIntegration,
};

describe('lib/glean', () => {
  let setDeviceTypeStub: SinonStub,
    setEntrypointStub: SinonStub,
    setEventNameStub: SinonStub,
    setEventReasonStub: SinonStub,
    setFlowIdStub: SinonStub,
    setOauthClientIdStub: SinonStub,
    setServiceStub: SinonStub,
    setUserIdStub: SinonStub,
    setUserIdSha256Stub: SinonStub,
    setUtmCampaignStub: SinonStub,
    setUtmContentStub: SinonStub,
    setUtmMediumStub: SinonStub,
    setUtmSourceStub: SinonStub,
    setUtmTermStub: SinonStub,
    setEntrypointExperimentStub: SinonStub,
    setEntrypointVariationStub: SinonStub,
    setPairingChannelHashStub: SinonStub,
    pageLoadStub: SinonStub,
    handleClickEvent: SinonStub;

  beforeEach(async () => {
    mockMetricsContext.metricsFlow = {
      flowId: '00ff',
      flowBeginTime: Date.now(),
    };
    mockMetricsContext.userAgent = 'ELinks/0.9.3 (textmode; SunOS)';

    mockIntegration.data = {
      clientId: 'abc',
      service: 'wibble',
      entrypoint: 'theweb',
      utmCampaign: 'greatest',
      utmContent: 'show',
      utmMedium: 'TV',
      utmSource: 'mystery',
      utmTerm: 'thunk',
      entrypointExperiment: 'on',
      entrypointVariation: 'earth',
    } as WebIntegrationData;

    setDeviceTypeStub = sandbox.stub(deviceType, 'set');
    setEntrypointStub = sandbox.stub(entrypoint, 'set');
    setEventNameStub = sandbox.stub();
    setEventReasonStub = sandbox.stub();
    setFlowIdStub = sandbox.stub(flowId, 'set');
    setOauthClientIdStub = sandbox.stub(oauthClientId, 'set');
    setServiceStub = sandbox.stub(service, 'set');
    setUserIdStub = sandbox.stub(userId, 'set');
    setUserIdSha256Stub = sandbox.stub(userIdSha256, 'set');
    setUtmCampaignStub = sandbox.stub(utm.campaign, 'set');
    setUtmContentStub = sandbox.stub(utm.content, 'set');
    setUtmMediumStub = sandbox.stub(utm.medium, 'set');
    setUtmSourceStub = sandbox.stub(utm.source, 'set');
    setUtmTermStub = sandbox.stub(utm.term, 'set');
    setEntrypointExperimentStub = sandbox.stub(
      entrypointQuery.experiment,
      'set'
    );
    setEntrypointVariationStub = sandbox.stub(entrypointQuery.variation, 'set');
    setPairingChannelHashStub = sandbox.stub(pairingChannelHash, 'set');
    // Every event metric delegates to the internal metric's `record`. The name
    // stub receives `<category>_<name>` of that metric, which is the event
    // name; the reason stub receives the `reason` extra when one is recorded.
    // Glean's own `glean.*` events (e.g. `glean.restarted`) are skipped.
    sandbox
      .stub(InternalEventMetricType.prototype, 'record')
      .callsFake(function (
        this: InternalEventMetricType,
        extra?: Record<string, unknown>
      ) {
        if (this.category === 'glean') {
          return;
        }
        setEventNameStub(`${this.category}_${this.name}`);
        if (extra?.reason !== undefined) {
          setEventReasonStub(extra.reason);
        }
      });
    pageLoadStub = sandbox.stub(GleanMetricsAPI.default, 'pageLoad');
    handleClickEvent = sandbox.stub(
      GleanMetricsAPI.default,
      'handleClickEvent'
    );

    await testResetGlean('glean-test');
  });

  afterEach(() => {
    sandbox.restore();
  });

  describe('disabled', () => {
    it('does not call Glean.initialize', () => {
      (currentAccount as jest.Mock).mockReturnValue(undefined);
      const initStub = sandbox.stub(Glean, 'initialize');
      sandbox.stub(Glean, 'setUploadEnabled');
      const setEnabledSpy = sandbox.spy(GleanMetrics, 'setEnabled');
      GleanMetrics.initialize(mockConfig, mockMetricsContext);
      sinon.assert.notCalled(initStub);
      sinon.assert.calledOnce(setEnabledSpy);
      sinon.assert.calledWith(setEnabledSpy, false);
    });

    it('does not submit a ping on an event', async () => {
      GleanMetrics.registration.view();
      await GleanMetrics.isDone();
      sinon.assert.notCalled(setEventNameStub);
    });

    it('does not set the metrics values', async () => {
      GleanMetrics.registration.view();
      await GleanMetrics.isDone();
      sinon.assert.notCalled(setOauthClientIdStub);
      sinon.assert.notCalled(setServiceStub);
      sinon.assert.notCalled(setDeviceTypeStub);
      sinon.assert.notCalled(setEntrypointStub);
      sinon.assert.notCalled(setFlowIdStub);
      sinon.assert.notCalled(setUtmCampaignStub);
      sinon.assert.notCalled(setUtmContentStub);
      sinon.assert.notCalled(setUtmMediumStub);
      sinon.assert.notCalled(setUtmSourceStub);
      sinon.assert.notCalled(setUtmTermStub);
      sinon.assert.notCalled(setEntrypointExperimentStub);
      sinon.assert.notCalled(setEntrypointVariationStub);
    });

    it('returns false for enabed in useGlean', () => {
      expect(GleanMetrics.useGlean().enabled).toBe(false);
    });
  });

  describe('initialization error', () => {
    it('disables Glean', async () => {
      const config = { ...mockConfig, enabled: true };
      const initStub = sandbox.stub(Glean, 'initialize').throws();
      GleanMetrics.initialize(config, mockMetricsContext);
      sinon.assert.calledOnce(initStub);
      expect(config.enabled).toBe(false);
      GleanMetrics.registration.view();
      await GleanMetrics.isDone();
      sinon.assert.notCalled(setUserIdStub);
      sinon.assert.notCalled(setUserIdSha256Stub);
    });
  });

  describe('enabled', () => {
    it('calls Glean.initialize when enabled', () => {
      const initStub = sandbox.stub(Glean, 'initialize');
      const setEnabledSpy = sandbox.spy(GleanMetrics, 'setEnabled');
      const logPingsStub = sandbox.stub(Glean, 'setLogPings');
      const debugViewTagStub = sandbox.stub(Glean, 'setDebugViewTag');
      GleanMetrics.initialize(
        { ...mockConfig, enabled: true },
        mockMetricsContext
      );
      sinon.assert.calledOnce(initStub);
      sinon.assert.calledWith(
        initStub,
        mockConfig.applicationId,
        mockConfig.uploadEnabled,
        {
          appDisplayVersion: mockConfig.appDisplayVersion,
          channel: mockConfig.appChannel,
          serverEndpoint: mockConfig.serverEndpoint,
          enableAutoElementClickEvents: true,
        }
      );
      sinon.assert.calledWith(logPingsStub, mockConfig.logPings);
      sinon.assert.notCalled(debugViewTagStub);
      sinon.assert.calledOnce(setEnabledSpy);
      sinon.assert.calledWith(setEnabledSpy, true);
    });

    it('returns true for enabed in useGlean', () => {
      expect(GleanMetrics.useGlean().enabled).toBe(true);
    });

    it('submits a ping on an event', async () => {
      GleanMetrics.registration.view();
      await GleanMetrics.isDone();
      sinon.assert.calledOnce(setEventNameStub);
    });

    it.each(
      (
        [
          'cad',
          'cadMobilePair',
          'cadMobilePairUseApp',
          'cadApproveDevice',
          'cadRedirectDesktop',
          'cadRedirectMobile',
          'cadFireFox',
          'accountPref',
          'accountBanner',
          'firefoxPromo',
          'deleteAccount',
          'deleteSyncData',
          'dtmDesktop',
          'dtmMobile',
          'recoveryKey',
        ] as const
      ).flatMap((namespace) =>
        Object.entries(eventsMap[namespace]).map(([key, name]) => ({
          namespace,
          key,
          name,
        }))
      )
    )('records the $name event once', async ({ namespace, key, name }) => {
      const events: Record<string, () => void> = GleanMetrics[namespace];
      events[key]();
      await GleanMetrics.isDone();
      sinon.assert.calledOnceWithExactly(setEventNameStub, name);
    });

    it('records a lazily loaded event and a later eager event in call order', async () => {
      // Stands in for the chunk fetch, which outlasts the next event's setup.
      mockLazyEventsGate = new Promise((resolve) => setTimeout(resolve, 20));
      GleanMetrics.accountPref.view();
      GleanMetrics.login.view();
      await GleanMetrics.isDone();
      mockLazyEventsGate = Promise.resolve();
      expect(setEventNameStub.args).toEqual([
        ['account_pref_view'],
        ['login_view'],
      ]);
    });

    // Callers navigate only once isDone() resolves, so a single failed ping
    // must not leave the queue locked.
    it('keeps submitting after a ping throws', async () => {
      setOauthClientIdStub.onFirstCall().throws(new Error('boom'));
      GleanMetrics.registration.view();
      GleanMetrics.registration.view();
      await GleanMetrics.isDone();
      sinon.assert.calledOnce(setEventNameStub);
    });

    it('sets empty strings as defaults', async () => {
      mockIntegration.data = {} as WebIntegrationData;

      mockMetricsContext.userAgent = '';
      mockMetricsContext.metricsFlow = null;
      GleanMetrics.initialize(
        { ...mockConfig, enabled: true },
        mockMetricsContext
      );
      GleanMetrics.registration.view();
      await GleanMetrics.isDone();

      sinon.assert.calledWith(setUserIdStub, '');
      sinon.assert.calledWith(setUserIdSha256Stub, '');
      sinon.assert.calledWith(setOauthClientIdStub, '');
      sinon.assert.calledWith(setServiceStub, '');
      sinon.assert.calledWith(setDeviceTypeStub, '');
      sinon.assert.calledWith(setEntrypointStub, '');
      sinon.assert.calledWith(setFlowIdStub, '');
      sinon.assert.calledWith(setUtmCampaignStub, '');
      sinon.assert.calledWith(setUtmContentStub, '');
      sinon.assert.calledWith(setUtmMediumStub, '');
      sinon.assert.calledWith(setUtmSourceStub, '');
      sinon.assert.calledWith(setUtmTermStub, '');
      sinon.assert.calledWith(setEntrypointExperimentStub, '');
      sinon.assert.calledWith(setEntrypointVariationStub, '');
      sinon.assert.calledWith(setPairingChannelHashStub, '');
    });

    it('sets the metrics values', async () => {
      GleanMetrics.initialize(
        { ...mockConfig, enabled: true },
        mockMetricsContext
      );

      GleanMetrics.registration.view();
      await GleanMetrics.isDone();

      sinon.assert.calledWith(
        setOauthClientIdStub,
        mockIntegration.data.clientId
      );
      sinon.assert.calledWith(setServiceStub, mockIntegration.data.service);
      sinon.assert.calledWith(setDeviceTypeStub, 'desktop');
      sinon.assert.calledWith(
        setEntrypointStub,
        mockIntegration.data.entrypoint
      );
      sinon.assert.calledWith(setFlowIdStub, '00ff');
      sinon.assert.calledWith(
        setUtmCampaignStub,
        mockIntegration.data.utmCampaign
      );
      sinon.assert.calledWith(
        setUtmContentStub,
        mockIntegration.data.utmContent
      );
      sinon.assert.calledWith(setUtmMediumStub, mockIntegration.data.utmMedium);
      sinon.assert.calledWith(setUtmSourceStub, mockIntegration.data.utmSource);
      sinon.assert.calledWith(setUtmTermStub, mockIntegration.data.utmTerm);
      sinon.assert.calledWith(
        setEntrypointVariationStub,
        mockIntegration.data.entrypointVariation
      );
      sinon.assert.calledWith(
        setEntrypointExperimentStub,
        mockIntegration.data.entrypointExperiment
      );
    });

    it('sets the metrics values from the integration passed to setIntegration', async () => {
      await GleanMetrics.initialize(
        { ...mockConfig, enabled: true },
        mockMetricsContext
      );
      GleanMetrics.setIntegration({
        ...mockIntegration,
        data: {
          ...mockIntegration.data,
          clientId: 'switched',
          service: 'sync',
        },
      } as any);

      GleanMetrics.registration.view();
      await GleanMetrics.isDone();

      sinon.assert.calledWith(setOauthClientIdStub, 'switched');
      sinon.assert.calledWith(setServiceStub, 'sync');
    });

    it('keeps the emit-time integration for an event queued before setIntegration', async () => {
      await GleanMetrics.initialize(
        { ...mockConfig, enabled: true },
        {
          ...mockMetricsContext,
          integration: {
            data: { clientId: 'first' },
          } as unknown as WebIntegration,
        }
      );
      // initialize sets the client ID too; count only the queued events
      setOauthClientIdStub.resetHistory();

      // the first event holds the queue, so the second one waits in it
      GleanMetrics.registration.view();
      GleanMetrics.registration.view();
      GleanMetrics.setIntegration({
        data: { clientId: 'switched' },
      } as unknown as WebIntegration);
      await GleanMetrics.isDone();

      sinon.assert.calledTwice(setOauthClientIdStub);
      sinon.assert.alwaysCalledWithExactly(setOauthClientIdStub, 'first');
    });

    it('submits the pings in order', async () => {
      // not await on these calls
      GleanMetrics.registration.view();
      GleanMetrics.registration.submit();
      GleanMetrics.registration.submitSuccess();

      // the ping submissions are await'd internally in GleanMetrics...
      await GleanMetrics.isDone();

      // the set name call is after the await of the ping ahead of it...
      expect(
        setDeviceTypeStub.getCall(0).calledBefore(setEventNameStub.getCall(1))
      ).toBeTruthy();

      expect(
        setDeviceTypeStub.getCall(1).calledBefore(setEventNameStub.getCall(2))
      ).toBeTruthy();
    });

    describe('hashed uid', () => {
      it('logs userId when session token exists', async () => {
        (currentAccount as jest.Mock).mockReturnValue(mockAccount);
        GleanMetrics.login.success();
        // the ping submissions are await'd internally in GleanMetrics...
        await GleanMetrics.isDone();

        // it sets a default of '' first
        sinon.assert.calledTwice(setUserIdStub);
        sinon.assert.calledWith(setUserIdStub, '');
        sinon.assert.calledWith(setUserIdStub, 'testo');

        sinon.assert.calledTwice(setUserIdSha256Stub);
        sinon.assert.calledWith(setUserIdSha256Stub, '');
        sinon.assert.calledWith(
          setUserIdSha256Stub,
          '7ca0172850c53065046beeac3cdec3fe921532dbfebdf7efeb5c33d019cd7798'
        );
      });
    });

    describe('email first', () => {
      it('submits a ping with the email_first_view event name', async () => {
        GleanMetrics.emailFirst.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'email_first_view');
      });

      it('submits a ping with the email_first_engage event name', async () => {
        GleanMetrics.emailFirst.engage();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'email_first_engage');
      });

      it('submits a ping with the email_first_submit_success event name', async () => {
        GleanMetrics.emailFirst.submitSuccess();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'email_first_submit_success');
      });

      it('submits a ping with the email_first_submit_fail event name', async () => {
        GleanMetrics.emailFirst.submitFail();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'email_first_submit_fail');
      });

      it('submits a ping with the email_first_google_oauth_start event name', async () => {
        GleanMetrics.emailFirst.googleOauthStart();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'email_first_google_oauth_start'
        );
      });

      it('submits a ping with the email_first_apple_oauth_start event name', async () => {
        GleanMetrics.emailFirst.appleOauthStart();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'email_first_apple_oauth_start'
        );
      });

      it('submits a ping with the email_first_passkey_submit event name', async () => {
        GleanMetrics.emailFirst.passkeySubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'email_first_passkey_submit');
      });

      it('submits a ping with the email_first_passkey_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.emailFirst.passkeySubmitFrontendError({
          event: { reason: 'not_allowed' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'email_first_passkey_submit_frontend_error'
        );
      });

      // The dispatcher case arm is the only thing deciding what reaches Glean
      // for this event, so both the populated and empty reason are pinned here
      // (FXA-14133).
      it('submits a ping with the cad_firefox_choice_view event name and a reason', async () => {
        GleanMetrics.cadFireFox.choiceView({
          event: { reason: 'otp_login' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'cad_firefox_choice_view');
        sinon.assert.calledWith(setEventReasonStub, 'otp_login');
      });

      it('submits a ping with the cad_firefox_choice_view event name and no reason', async () => {
        GleanMetrics.cadFireFox.choiceView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'cad_firefox_choice_view');
      });

      it('submits a ping with the email_first_passkey_submit_success event name', async () => {
        GleanMetrics.emailFirst.passkeySubmitSuccess();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'email_first_passkey_submit_success'
        );
      });
    });

    describe('registration', () => {
      it('submits a ping with the reg_view event name', async () => {
        GleanMetrics.registration.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'reg_view');
      });

      it('submits a ping with the reg_submit event name', async () => {
        GleanMetrics.registration.submit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'reg_submit');
      });

      it('submits a ping with the reg_submit_success event name', async () => {
        GleanMetrics.registration.submitSuccess();
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(setEventNameStub, 'reg_submit_success');
            resolve(undefined);
          }, 20)
        );
      });

      it('submits a ping with the reg_change_email_link_click event name', async () => {
        GleanMetrics.registration.changeEmail();
        const spy = sandbox.spy(reg.changeEmailLinkClick, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'reg_change_email_link_click'
        );
        sinon.assert.calledOnce(spy);
      });
    });

    describe('signup confirmation code', () => {
      it('submits a ping with the reg_signup_code_view event name', async () => {
        GleanMetrics.signupConfirmation.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'reg_signup_code_view');
      });

      it('submits a ping with the reg_signup_code_submit event name', async () => {
        GleanMetrics.signupConfirmation.submit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'reg_signup_code_submit');
      });
    });

    describe('loginConfirmation', () => {
      it('submits a ping with the login_email_confirmation_view event name', async () => {
        GleanMetrics.loginConfirmation.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_email_confirmation_view'
        );
      });

      it('submits a ping with the reg_submit event name', async () => {
        GleanMetrics.loginConfirmation.submit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_email_confirmation_submit'
        );
      });
    });

    describe('totpForm', () => {
      it('submits a ping with the login_totp_form_view event name', async () => {
        GleanMetrics.totpForm.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_totp_form_view');
      });

      it('submits a ping with the login_totp_code_submit event name', async () => {
        GleanMetrics.totpForm.submit();
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(setEventNameStub, 'login_totp_code_submit');
            resolve(undefined);
          }, 20)
        );
      });

      it('submits a ping with the login_totp_code_success_view event name', async () => {
        GleanMetrics.totpForm.success();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_totp_code_success_view'
        );
      });
    });

    describe('login', () => {
      it('submits a ping with the login_view event name', async () => {
        GleanMetrics.login.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_view');
      });

      it('submits a ping with the login_submit event name', async () => {
        GleanMetrics.login.submit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_submit');
      });

      it('submits a ping with the login_submit_success event name', async () => {
        GleanMetrics.login.success();
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(setEventNameStub, 'login_submit_success');
            resolve(undefined);
          }, 20)
        );
      });

      it('submits a ping with the login_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.login.error({ event: { reason: 'quux' } });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_submit_frontend_error'
        );
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the login_backup_choice_view event name', async () => {
        GleanMetrics.login.backupChoiceView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_backup_choice_view');
      });

      it('submits a ping with the login_backup_choice_submit event name', async () => {
        GleanMetrics.login.backupChoiceSubmit({ event: { reason: 'quux' } });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_backup_choice_submit');
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the login_signin_bounced_view event name', async () => {
        GleanMetrics.login.signinBouncedView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_signin_bounced_view');
      });

      it('submits a ping with the login_signin_bounced_back_click event name', async () => {
        GleanMetrics.login.signinBouncedBackClick();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_signin_bounced_back_click'
        );
      });

      it('submits a ping with the login_signin_bounced_create_account_click event name', async () => {
        GleanMetrics.login.signinBouncedCreateAccountClick();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_signin_bounced_create_account_click'
        );
      });

      it('submits a ping with the login_signin_bounced_support_click event name', async () => {
        GleanMetrics.login.signinBouncedSupportClick();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_signin_bounced_support_click'
        );
      });

      it('submits a ping with the login_report_signin_view event name', async () => {
        GleanMetrics.login.reportSigninView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_report_signin_view');
      });

      it('submits a ping with the login_signin_reported_view event name', async () => {
        GleanMetrics.login.signinReportedView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_signin_reported_view');
      });

      it('submits a ping with the login_recovery_phone_success_view event name', async () => {
        GleanMetrics.login.recoveryPhoneSuccessView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_recovery_phone_success_view'
        );
      });

      it('submits a ping with the login_locked_account_banner_view event name', async () => {
        GleanMetrics.login.lockedAccountBannerView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_locked_account_banner_view'
        );
      });

      it('submits a ping with the login_alternative_auth_view event name', async () => {
        const spy = sandbox.spy(login.alternativeAuthView, 'record');
        GleanMetrics.login.alternativeAuthView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_alternative_auth_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the login_alternative_auth_google_start event name', async () => {
        const spy = sandbox.spy(login.alternativeAuthGoogleStart, 'record');
        GleanMetrics.login.alternativeAuthGoogleStart();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_alternative_auth_google_start'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the login_alternative_auth_apple_start event name', async () => {
        const spy = sandbox.spy(login.alternativeAuthAppleStart, 'record');
        GleanMetrics.login.alternativeAuthAppleStart();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_alternative_auth_apple_start'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the login_passkey_submit event name', async () => {
        GleanMetrics.login.passkeySubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_passkey_submit');
      });

      it('submits a ping with the login_passkey_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.login.passkeySubmitFrontendError({
          event: { reason: 'timeout' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_passkey_submit_frontend_error'
        );
        sinon.assert.calledWith(setEventReasonStub, 'timeout');
      });

      it('submits a ping with the login_passkey_submit_success event name', async () => {
        GleanMetrics.login.passkeySubmitSuccess();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_passkey_submit_success'
        );
      });

      it('submits a ping with the login_alternative_auth_passkey_submit event name', async () => {
        GleanMetrics.login.alternativeAuthPasskeySubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_alternative_auth_passkey_submit'
        );
      });

      it('submits a ping with the login_alternative_auth_passkey_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.login.alternativeAuthPasskeySubmitFrontendError({
          event: { reason: 'not_allowed' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_alternative_auth_passkey_submit_frontend_error'
        );
        sinon.assert.calledWith(setEventReasonStub, 'not_allowed');
      });

      it('submits a ping with the login_alternative_auth_passkey_submit_success event name', async () => {
        GleanMetrics.login.alternativeAuthPasskeySubmitSuccess();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_alternative_auth_passkey_submit_success'
        );
      });

      it('submits a ping with the login_otp_passkey_submit event name', async () => {
        GleanMetrics.passwordlessLogin.passkeySubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'login_otp_passkey_submit');
      });

      it('submits a ping with the login_otp_passkey_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.passwordlessLogin.passkeySubmitFrontendError({
          event: { reason: 'security' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_otp_passkey_submit_frontend_error'
        );
        sinon.assert.calledWith(setEventReasonStub, 'security');
      });

      it('submits a ping with the login_otp_passkey_submit_success event name', async () => {
        GleanMetrics.passwordlessLogin.passkeySubmitSuccess();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'login_otp_passkey_submit_success'
        );
      });
    });

    describe('alertBar', () => {
      it('submits a ping with the alert_bar_view event name and a reason', async () => {
        GleanMetrics.alertBar.view({
          event: { reason: 'account_pref_passkey_unsupported' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'alert_bar_view');
        sinon.assert.calledWith(
          setEventReasonStub,
          'account_pref_passkey_unsupported'
        );
      });
    });

    describe('banner', () => {
      it('submits a ping with the banner_view event name and a reason', async () => {
        GleanMetrics.banner.view({
          event: { reason: 'passkey_signin_trouble' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'banner_view');
        sinon.assert.calledWith(setEventReasonStub, 'passkey_signin_trouble');
      });
    });

    describe('footer', () => {
      it('records footer_language_change with the page and locale', async () => {
        const spy = sandbox.spy(footer.languageChange, 'record');
        GleanMetrics.footer.languageChange({
          event: { page: 'settings', locale: 'fr' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventNameStub, 'footer_language_change');
        sinon.assert.calledOnceWithExactly(spy, {
          page: 'settings',
          locale: 'fr',
        });
      });

      it('records footer_theme_change with the page and theme', async () => {
        const spy = sandbox.spy(footer.themeChange, 'record');
        GleanMetrics.footer.themeChange({
          event: { page: 'auth', theme: 'dark' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventNameStub, 'footer_theme_change');
        sinon.assert.calledOnceWithExactly(spy, {
          page: 'auth',
          theme: 'dark',
        });
      });
    });

    describe('oauthPermissions', () => {
      it('submits a ping with the oauth_permissions_view event name', async () => {
        GleanMetrics.oauthPermissions.view();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'oauth_permissions_view');
      });
    });

    describe('passkeyEnterPassword', () => {
      it('submits a ping with the passkey_enter_password_view event name and a reason', async () => {
        GleanMetrics.passkeyEnterPassword.view({
          event: { reason: 'emailfirst' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_enter_password_view'
        );
        sinon.assert.calledWith(setEventReasonStub, 'emailfirst');
      });

      it('submits a ping with the passkey_enter_password_engage event name and a reason', async () => {
        GleanMetrics.passkeyEnterPassword.engage({
          event: { reason: 'signin' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_enter_password_engage'
        );
        sinon.assert.calledWith(setEventReasonStub, 'signin');
      });

      it('submits a ping with the passkey_enter_password_submit event name and a reason', async () => {
        GleanMetrics.passkeyEnterPassword.submit({
          event: { reason: 'emailfirst' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_enter_password_submit'
        );
      });

      it('submits a ping with the passkey_enter_password_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.passkeyEnterPassword.submitFrontendError({
          event: { reason: 'incorrect_password' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_enter_password_submit_frontend_error'
        );
        sinon.assert.calledWith(setEventReasonStub, 'incorrect_password');
      });

      it('submits a ping with the passkey_enter_password_success event name and a reason', async () => {
        GleanMetrics.passkeyEnterPassword.success({
          event: { reason: 'signin' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_enter_password_success'
        );
      });

      it('records passkey_enter_password_wrap_unusable_banner_view with the reason', async () => {
        const spy = sandbox.spy(
          passkeyEnterPassword.wrapUnusableBannerView,
          'record'
        );
        GleanMetrics.passkeyEnterPassword.wrapUnusableBannerView({
          event: { reason: 'unwrap_failed' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_enter_password_wrap_unusable_banner_view'
        );
        sinon.assert.calledOnceWithExactly(spy, { reason: 'unwrap_failed' });
      });
    });

    describe('passkey', () => {
      it.each(['emailfirst', 'signin', 'otplogin', 'alternative_auth'])(
        'submits passkey_button_view with reason=%s',
        async (reason) => {
          GleanMetrics.passkey.buttonView({ event: { reason } });
          await GleanMetrics.isDone();
          sinon.assert.calledOnce(setEventNameStub);
          sinon.assert.calledWith(setEventNameStub, 'passkey_button_view');
          sinon.assert.calledOnce(setEventReasonStub);
          sinon.assert.calledWith(setEventReasonStub, reason);
        }
      );

      it.each([
        'emailfirst_nopassword',
        'emailfirst_withpassword',
        'emailfirst_createdpassword',
        'signin_nopassword',
        'signin_withpassword',
        'signin_createdpassword',
        'otplogin_nopassword',
        'otplogin_createdpassword',
        'alternative_auth_nopassword',
        'alternative_auth_createdpassword',
      ])('submits passkey_auth_success with reason=%s', async (reason) => {
        GleanMetrics.passkey.authSuccess({ event: { reason } });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'passkey_auth_success');
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, reason);
      });

      it('submits passkey_signin_prf_support with the supported extra', async () => {
        const spy = sandbox.spy(passkey.signinPrfSupport, 'record');
        GleanMetrics.passkey.signinPrfSupport({
          event: { supported: 'present' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'passkey_signin_prf_support');
        sinon.assert.calledOnceWithExactly(spy, {
          supported: 'present',
        });
      });

      it('submits passkey_signin_retry_without_prf_request with reason and outcome', async () => {
        const spy = sandbox.spy(passkey.signinRetryWithoutPrfRequest, 'record');
        GleanMetrics.passkey.signinRetryWithoutPrfRequest({
          event: { reason: 'UnknownError', outcome: 'success' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'passkey_signin_retry_without_prf_request'
        );
        sinon.assert.calledOnceWithExactly(spy, {
          reason: 'UnknownError',
          outcome: 'success',
        });
      });
    });

    describe('promoQrMobile', () => {
      it('submits promo_qr_mobile_view with the enrolled branch', async () => {
        const spy = sandbox.spy(promoQrMobile.view, 'record');
        GleanMetrics.promoQrMobile.view({
          event: { branch: 'treatment-b', nimbusUserId: 'nimbus-id' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'promo_qr_mobile_view');
        sinon.assert.calledOnceWithExactly(spy, {
          branch: 'treatment-b',
          nimbus_user_id: 'nimbus-id',
        });
      });

      it('submits empty extras when the user is not enrolled', async () => {
        const spy = sandbox.spy(promoQrMobile.view, 'record');
        GleanMetrics.promoQrMobile.view({ event: {} });
        await GleanMetrics.isDone();
        sinon.assert.calledOnceWithExactly(spy, {
          branch: '',
          nimbus_user_id: '',
        });
      });
    });

    describe('pairing view browser_family', () => {
      it.each([
        [
          'cad_firefox_download_firefox_view',
          GleanMetrics.cadFireFox.downloadFirefoxView,
          cadFirefox.downloadFirefoxView,
        ],
        [
          'cad_mobile_pair_use_app_view',
          GleanMetrics.cadMobilePairUseApp.view,
          cadMobilePairUseApp.view,
        ],
        [
          'cad_redirect_desktop_view',
          GleanMetrics.cadRedirectDesktop.view,
          cadRedirectDesktop.view,
        ],
        [
          'cad_redirect_desktop_default_view',
          GleanMetrics.cadRedirectDesktop.defaultView,
          cadRedirectDesktop.defaultView,
        ],
        [
          'cad_redirect_mobile_view',
          GleanMetrics.cadRedirectMobile.view,
          cadRedirectMobile.view,
        ],
      ])('submits %s with browser_family', async (eventName, fn, metric) => {
        const spy = sandbox.spy(metric, 'record');
        fn({ event: { browser_family: 'safari' } });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventNameStub, eventName);
        sinon.assert.calledOnceWithExactly(spy, { browser_family: 'safari' });
      });
    });

    describe('pairing redirects', () => {
      it('submits cad_firefox_download_firefox_redirect with the reason and version', async () => {
        const spy = sandbox.spy(cadFirefox.downloadFirefoxRedirect, 'record');
        GleanMetrics.cadFireFox.downloadFirefoxRedirect({
          event: {
            reason: 'firefox_version_too_low',
            firefox_version: 'unknown',
          },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(
          setEventNameStub,
          'cad_firefox_download_firefox_redirect'
        );
        sinon.assert.calledOnceWithExactly(spy, {
          reason: 'firefox_version_too_low',
          firefox_version: 'unknown',
        });
      });

      it('submits cad_firefox_scan_qr_redirect with the pair reason', async () => {
        const spy = sandbox.spy(cadFirefox.scanQrRedirect, 'record');
        GleanMetrics.cadFireFox.scanQrRedirect({
          event: { reason: 'otp_login' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(
          setEventNameStub,
          'cad_firefox_scan_qr_redirect'
        );
        sinon.assert.calledOnceWithExactly(spy, { reason: 'otp_login' });
      });
    });

    describe('dtmDesktop', () => {
      it('submits a ping with the dtm_desktop_qr_skip name', async () => {
        const spy = sandbox.spy(dtmDesktop.qrSkip, 'record');
        GleanMetrics.dtmDesktop.qrSkip();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'dtm_desktop_qr_skip');
        sinon.assert.calledOnce(spy);
      });
    });

    describe('pairing', () => {
      it('submits a ping with the pairing_password_lock_failure name', async () => {
        const spy = sandbox.spy(pairing.passwordLockFailure, 'record');
        GleanMetrics.pairing.passwordLockFailure();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'pairing_password_lock_failure'
        );
        sinon.assert.calledOnce(spy);
      });
    });

    describe('loginTotpBackup', () => {
      it('submits a ping with the login_backup_code_view name', async () => {
        GleanMetrics.loginBackupCode.view();
        const spy = sandbox.spy(login.backupCodeView, 'record');
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(setEventNameStub, 'login_backup_code_view');
            sinon.assert.calledOnce(spy);
            resolve(undefined);
          }, 20)
        );
      });

      it('submits a ping with the login_backup_code_submit event name', async () => {
        GleanMetrics.loginBackupCode.submit();
        const spy = sandbox.spy(login.backupCodeSubmit, 'record');
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(
              setEventNameStub,
              'login_backup_code_submit'
            );
            sinon.assert.calledOnce(spy);
            resolve(undefined);
          }, 20)
        );
      });

      it('submits a ping with the login_backup_code_success_view event name', async () => {
        GleanMetrics.loginBackupCode.success();
        const spy = sandbox.spy(login.backupCodeSuccessView, 'record');
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(
              setEventNameStub,
              'login_backup_code_success_view'
            );
            sinon.assert.calledOnce(spy);
            resolve(undefined);
          }, 20)
        );
      });

      it('submits a ping with the login_submit_frontend_error event name and a reason', async () => {
        GleanMetrics.login.error({ event: { reason: 'quux' } });
        await new Promise((resolve) =>
          setTimeout(() => {
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(
              setEventNameStub,
              'login_submit_frontend_error'
            );
            sinon.assert.calledOnce(setEventReasonStub);
            sinon.assert.calledWith(setEventReasonStub, 'quux');
            resolve(undefined);
          }, 20)
        );
      });
    });

    describe('thirdPartyAuth', () => {
      it('submits a ping with the third_party_auth_google_reg_start event name', async () => {
        GleanMetrics.initialize(
          { ...mockConfig, enabled: true },
          mockMetricsContext
        );
        const spy = sandbox.spy(thirdPartyAuth.googleRegStart, 'record');
        GleanMetrics.thirdPartyAuth.startGoogleAuthFromReg();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'third_party_auth_google_reg_start'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the third_party_auth_google_login_start event name', async () => {
        const spy = sandbox.spy(thirdPartyAuth.googleLoginStart, 'record');
        GleanMetrics.thirdPartyAuth.startGoogleAuthFromLogin();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'third_party_auth_google_login_start'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the third_party_auth_apple_login_start event name', async () => {
        const spy = sandbox.spy(thirdPartyAuth.appleLoginStart, 'record');
        GleanMetrics.thirdPartyAuth.startAppleAuthFromLogin();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'third_party_auth_apple_login_start'
        );
        sinon.assert.calledOnce(spy);
      });
    });

    describe('postVerifySetPassword', () => {
      // Every event in this category carries a `reason` extra key identifying
      // which sign-in flow brought the user to the page: 'third_party_auth',
      // 'otp', or 'passkey'. All three values are asserted across all events
      // so the bridge between GleanMetrics and the generated event metric
      // stays in sync.
      const cases: Array<{
        method:
          | 'view'
          | 'engage'
          | 'submit'
          | 'submitFrontendError'
          | 'success';
        eventName: string;
      }> = [
        { method: 'view', eventName: 'post_verify_set_password_view' },
        { method: 'engage', eventName: 'post_verify_set_password_engage' },
        { method: 'submit', eventName: 'post_verify_set_password_submit' },
        {
          method: 'submitFrontendError',
          eventName: 'post_verify_set_password_submit_frontend_error',
        },
        { method: 'success', eventName: 'post_verify_set_password_success' },
      ];

      for (const { method, eventName } of cases) {
        for (const reason of ['otp', 'third_party_auth', 'passkey'] as const) {
          // The stubs are read at test time, after beforeEach sets them.
          // eslint-disable-next-line no-loop-func
          it(`submits ${eventName} with reason='${reason}'`, async () => {
            const spy = sandbox.spy(postVerifySetPassword[method], 'record');
            GleanMetrics.postVerifySetPassword[method]({
              event: { reason },
            });
            await GleanMetrics.isDone();
            sinon.assert.calledOnce(setEventNameStub);
            sinon.assert.calledWith(setEventNameStub, eventName);
            sinon.assert.calledOnce(setEventReasonStub);
            sinon.assert.calledWith(setEventReasonStub, reason);
            sinon.assert.calledWith(spy, { reason });
          });
        }
      }
    });

    describe('forcePasswordChange', () => {
      it.each([
        { method: 'view', eventName: 'force_password_change_view' },
        { method: 'submit', eventName: 'force_password_change_submit' },
      ] as const)('submits $eventName', async ({ method, eventName }) => {
        const spy = sandbox.spy(forcePasswordChange[method], 'record');
        GleanMetrics.forcePasswordChange[method]();
        await GleanMetrics.isDone();
        sinon.assert.calledOnceWithExactly(setEventNameStub, eventName);
        sinon.assert.calledOnce(spy);
      });
    });

    describe('accountPref', () => {
      it('submits a ping with the account_pref_view event name', async () => {
        GleanMetrics.accountPref.view();
        const spy = sandbox.spy(accountPref.view, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_view');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_recovery_key_submit event name', async () => {
        GleanMetrics.accountPref.recoveryKeySubmit();
        const spy = sandbox.spy(accountPref.recoveryKeySubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_recovery_key_submit'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_display_name_submit event name', async () => {
        const spy = sandbox.spy(accountPref.displayNameSubmit, 'record');
        GleanMetrics.accountPref.displayNameSubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_display_name_submit'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_secondary_email_submit event name', async () => {
        const spy = sandbox.spy(accountPref.secondaryEmailSubmit, 'record');
        GleanMetrics.accountPref.secondaryEmailSubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_secondary_email_submit'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_secondary_email_add_view event name', async () => {
        const spy = sandbox.spy(accountPref.secondaryEmailAddView, 'record');
        GleanMetrics.accountPref.secondaryEmailAddView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_secondary_email_add_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_secondary_email_add_submit event name', async () => {
        const spy = sandbox.spy(accountPref.secondaryEmailAddSubmit, 'record');
        GleanMetrics.accountPref.secondaryEmailAddSubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_secondary_email_add_submit'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_secondary_email_verify_submit event name', async () => {
        const spy = sandbox.spy(
          accountPref.secondaryEmailVerifySubmit,
          'record'
        );
        GleanMetrics.accountPref.secondaryEmailVerifySubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_secondary_email_verify_submit'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_secondary_email_added_success event name', async () => {
        const spy = sandbox.spy(
          accountPref.secondaryEmailAddedSuccess,
          'record'
        );
        GleanMetrics.accountPref.secondaryEmailAddedSuccess();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_secondary_email_added_success'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_secondary_email_verify_error event name', async () => {
        const spy = sandbox.spy(
          accountPref.secondaryEmailVerifyError,
          'record'
        );
        GleanMetrics.accountPref.secondaryEmailVerifyError();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_secondary_email_verify_error'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_two_step_auth_submit event name', async () => {
        const spy = sandbox.spy(accountPref.twoStepAuthSubmit, 'record');
        GleanMetrics.accountPref.twoStepAuthSubmit();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_submit'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_google_unlink_submit event name', async () => {
        GleanMetrics.accountPref.googleUnlinkSubmit();
        const spy = sandbox.spy(accountPref.googleUnlinkSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_google_unlink_submit'
        );
        sinon.assert.called(spy);
      });
      it('submits a ping with the account_pref_apple_unlink_submit event name', async () => {
        GleanMetrics.accountPref.appleUnlinkSubmit();
        const spy = sandbox.spy(accountPref.appleUnlinkSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_apple_unlink_submit'
        );
        sinon.assert.called(spy);
      });
      it('submits a ping with the account_pref_google_unlink_submit_confirm event name', async () => {
        GleanMetrics.accountPref.googleUnlinkSubmitConfirm();
        const spy = sandbox.spy(
          accountPref.googleUnlinkSubmitConfirm,
          'record'
        );
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_google_unlink_submit_confirm'
        );
        sinon.assert.called(spy);
      });
      it('submits a ping with the account_pref_apple_unlink_submit_confirm event name', async () => {
        GleanMetrics.accountPref.appleUnlinkSubmitConfirm();
        const spy = sandbox.spy(accountPref.appleUnlinkSubmitConfirm, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_apple_unlink_submit_confirm'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_change_password_submit event name and forwards reason', async () => {
        const spy = sandbox.spy(accountPref.changePasswordSubmit, 'record');
        GleanMetrics.accountPref.changePasswordSubmit({
          event: { reason: 'change' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_change_password_submit'
        );
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'change');
        sinon.assert.calledWith(spy, { reason: 'change' });
      });

      it('forwards reason="create" to account_pref_change_password_submit', async () => {
        const spy = sandbox.spy(accountPref.changePasswordSubmit, 'record');
        GleanMetrics.accountPref.changePasswordSubmit({
          event: { reason: 'create' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventReasonStub, 'create');
        sinon.assert.calledWith(spy, { reason: 'create' });
      });

      it.each([
        ['changePasswordView', 'account_pref_change_password_view'],
        ['changePasswordSuccess', 'account_pref_change_password_success'],
        ['changePasswordEngage', 'account_pref_change_password_engage'],
        [
          'changePasswordFormSubmit',
          'account_pref_change_password_form_submit',
        ],
        ['changePasswordError', 'account_pref_change_password_error'],
        ['createPasswordView', 'account_pref_create_password_view'],
        ['createPasswordEngage', 'account_pref_create_password_engage'],
        ['createPasswordSubmit', 'account_pref_create_password_submit'],
        ['createPasswordSuccess', 'account_pref_create_password_success'],
        ['createPasswordError', 'account_pref_create_password_error'],
      ] as const)(
        'submits a ping with the %s event name',
        async (method, eventName) => {
          const spy = sandbox.spy(accountPref[method], 'record');
          GleanMetrics.accountPref[method]();
          await GleanMetrics.isDone();
          sinon.assert.calledOnce(setEventNameStub);
          sinon.assert.calledWith(setEventNameStub, eventName);
          sinon.assert.calledOnce(spy);
        }
      );

      it('submits a ping with the account_pref_device_signout event name', async () => {
        GleanMetrics.accountPref.deviceSignout({
          event: { reason: 'something' },
        });
        const spy = sandbox.spy(accountPref.deviceSignout, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_device_signout'
        );
        sinon.assert.called(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'something');
      });

      it('submits a ping with the account_pref_avatar_view event name', async () => {
        GleanMetrics.accountPref.avatarView();
        const spy = sandbox.spy(accountPref.avatarView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_avatar_view');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_avatar_upload_success event name', async () => {
        GleanMetrics.accountPref.avatarUploadSuccess();
        const spy = sandbox.spy(accountPref.avatarUploadSuccess, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_avatar_upload_success'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_signout_success event name', async () => {
        GleanMetrics.accountPref.signoutSuccess();
        const spy = sandbox.spy(accountPref.signoutSuccess, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_signout_success'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_google_play_submit event name', async () => {
        GleanMetrics.accountPref.googlePlaySubmit();
        const spy = sandbox.spy(accountPref.googlePlaySubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_google_play_submit'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_apple_submit event name', async () => {
        GleanMetrics.accountPref.appleSubmit();
        const spy = sandbox.spy(accountPref.appleSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_apple_submit');
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_promo_monitor_view event name', async () => {
        GleanMetrics.accountPref.promoMonitorView();
        const spy = sandbox.spy(accountPref.promoMonitorView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_promo_monitor_view'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_promo_monitor_submit event name', async () => {
        GleanMetrics.accountPref.promoMonitorSubmit();
        const spy = sandbox.spy(accountPref.promoMonitorSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_promo_monitor_submit'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_promo_vpn_view event name', async () => {
        GleanMetrics.accountPref.promoVpnView();
        const spy = sandbox.spy(accountPref.promoVpnView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_promo_vpn_view'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_promo_vpn_submit event name', async () => {
        GleanMetrics.accountPref.promoVpnSubmit();
        const spy = sandbox.spy(accountPref.promoVpnSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_promo_vpn_submit'
        );
        sinon.assert.called(spy);
      });

      it('submits a ping with the account_pref_bento_view event name', async () => {
        GleanMetrics.accountPref.bentoView();
        const spy = sandbox.spy(accountPref.bentoView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_bento_view');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_bento_firefox_desktop event name', async () => {
        GleanMetrics.accountPref.bentoFirefoxDesktop();
        const spy = sandbox.spy(accountPref.bentoFirefoxDesktop, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_bento_firefox_desktop'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_bento_firefox_mobile event name', async () => {
        GleanMetrics.accountPref.bentoFirefoxMobile();
        const spy = sandbox.spy(accountPref.bentoFirefoxMobile, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_bento_firefox_mobile'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_bento_monitor event name', async () => {
        GleanMetrics.accountPref.bentoMonitor();
        const spy = sandbox.spy(accountPref.bentoMonitor, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_bento_monitor');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_bento_relay event name', async () => {
        GleanMetrics.accountPref.bentoRelay();
        const spy = sandbox.spy(accountPref.bentoRelay, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_bento_relay');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_bento_vpn event name', async () => {
        GleanMetrics.accountPref.bentoVpn();
        const spy = sandbox.spy(accountPref.bentoVpn, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'account_pref_bento_vpn');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_two_step_auth_qr_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthQrView({
          event: { reason: 'quux' },
        });
        const spy = sandbox.spy(accountPref.twoStepAuthQrView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_qr_view'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the account_pref_two_step_auth_manual_code_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthManualCodeView({
          event: { reason: 'quux' },
        });
        const spy = sandbox.spy(
          accountPref.twoStepAuthManualCodeView,
          'record'
        );
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_manual_code_view'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the account_pref_two_step_auth_phone_submit_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthPhoneSubmitView({
          event: { reason: 'quux' },
        });
        const spy = sandbox.spy(
          accountPref.twoStepAuthPhoneSubmitView,
          'record'
        );
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_phone_submit_view'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the account_pref_two_step_auth_phone_verify_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthPhoneVerifyView({
          event: { reason: 'quux' },
        });
        const spy = sandbox.spy(
          accountPref.twoStepAuthPhoneVerifyView,
          'record'
        );
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_phone_verify_view'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the account_pref_two_step_auth_phone_remove_success_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthPhoneRemoveSuccessView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_phone_remove_success_view'
        );
      });

      it('submits a ping with the account_pref_two_step_auth_enter_code_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthEnterCodeView({
          event: { reason: 'quux' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_enter_code_view'
        );
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the account_pref_two_step_auth_enter_code_success_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthEnterCodeSuccessView({
          event: { reason: 'quux' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_enter_code_success_view'
        );
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'quux');
      });

      it('submits a ping with the account_pref_two_step_auth_disable_modal_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthDisableModalView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_disable_modal_view'
        );
      });

      it('submits a ping with the account_pref_two_step_auth_disable_success_view event name', async () => {
        GleanMetrics.accountPref.twoStepAuthDisableSuccessView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_two_step_auth_disable_success_view'
        );
      });

      it('submits a ping with the account_pref_passkey_create_view event name', async () => {
        const spy = sandbox.spy(accountPref.passkeyCreateView, 'record');
        GleanMetrics.accountPref.passkeyCreateView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_create_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_passkey_create_submit_frontend_error event name and a reason', async () => {
        const spy = sandbox.spy(
          accountPref.passkeyCreateSubmitFrontendError,
          'record'
        );
        GleanMetrics.accountPref.passkeyCreateSubmitFrontendError({
          event: { reason: 'not_allowed' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_create_submit_frontend_error'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'not_allowed');
      });

      it('submits a ping with the account_pref_passkey_create_success_view event name', async () => {
        const spy = sandbox.spy(accountPref.passkeyCreateSuccessView, 'record');
        GleanMetrics.accountPref.passkeyCreateSuccessView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_create_success_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_passkey_create_retry_without_prf_request event name, reason, and outcome', async () => {
        const spy = sandbox.spy(
          accountPref.passkeyCreateRetryWithoutPrfRequest,
          'record'
        );
        GleanMetrics.accountPref.passkeyCreateRetryWithoutPrfRequest({
          event: { reason: 'UnknownError', outcome: 'success' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_create_retry_without_prf_request'
        );
        sinon.assert.calledOnceWithExactly(spy, {
          reason: 'UnknownError',
          outcome: 'success',
        });
      });

      it('submits a ping with the account_pref_passkey_delete_view event name', async () => {
        const spy = sandbox.spy(accountPref.passkeyDeleteView, 'record');
        GleanMetrics.accountPref.passkeyDeleteView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_delete_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_passkey_delete_submit_frontend_error event name and a reason', async () => {
        const spy = sandbox.spy(
          accountPref.passkeyDeleteSubmitFrontendError,
          'record'
        );
        GleanMetrics.accountPref.passkeyDeleteSubmitFrontendError({
          event: { reason: 'server_error' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_delete_submit_frontend_error'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'server_error');
      });

      it('submits a ping with the account_pref_passkey_delete_success_view event name', async () => {
        const spy = sandbox.spy(accountPref.passkeyDeleteSuccessView, 'record');
        GleanMetrics.accountPref.passkeyDeleteSuccessView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_delete_success_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_passkey_rename_view event name', async () => {
        const spy = sandbox.spy(accountPref.passkeyRenameView, 'record');
        GleanMetrics.accountPref.passkeyRenameView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_rename_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_pref_passkey_rename_submit_frontend_error event name and a reason', async () => {
        const spy = sandbox.spy(
          accountPref.passkeyRenameSubmitFrontendError,
          'record'
        );
        GleanMetrics.accountPref.passkeyRenameSubmitFrontendError({
          event: { reason: 'server_error' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_rename_submit_frontend_error'
        );
        sinon.assert.calledOnce(spy);
        sinon.assert.calledOnce(setEventReasonStub);
        sinon.assert.calledWith(setEventReasonStub, 'server_error');
      });

      it('submits a ping with the account_pref_passkey_rename_success_view event name', async () => {
        const spy = sandbox.spy(accountPref.passkeyRenameSuccessView, 'record');
        GleanMetrics.accountPref.passkeyRenameSuccessView();
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_pref_passkey_rename_success_view'
        );
        sinon.assert.calledOnce(spy);
      });
    });

    describe('accountBanner', () => {
      it('submits a ping with the account_banner_create_recovery_key_view event name', async () => {
        GleanMetrics.accountBanner.createRecoveryKeyView();
        const spy = sandbox.spy(accountBanner.createRecoveryKeyView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_banner_create_recovery_key_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the account_banner_add_recovery_phone_view event name', async () => {
        GleanMetrics.accountBanner.addRecoveryPhoneView();
        const spy = sandbox.spy(accountBanner.addRecoveryPhoneView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'account_banner_add_recovery_phone_view'
        );
        sinon.assert.calledOnce(spy);
      });
    });

    describe('deleteSyncData', () => {
      it('submits the error reason', async () => {
        GleanMetrics.deleteSyncData.error({
          event: { reason: 'sign_out_failed' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventNameStub, 'delete_sync_data_error');
        sinon.assert.calledWith(setEventReasonStub, 'sign_out_failed');
      });
    });

    describe('deleteAccount', () => {
      it('submits a ping with the delete_account_settings_submit event name', async () => {
        GleanMetrics.deleteAccount.settingsSubmit();
        const spy = sandbox.spy(deleteAccount.settingsSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'delete_account_settings_submit'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the delete_account_view event name', async () => {
        GleanMetrics.deleteAccount.view();
        const spy = sandbox.spy(deleteAccount.view, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'delete_account_view');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the delete_account_engage event name', async () => {
        GleanMetrics.deleteAccount.engage();
        const spy = sandbox.spy(deleteAccount.engage, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'delete_account_engage');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the delete_account_submit event name', async () => {
        GleanMetrics.deleteAccount.submit();
        const spy = sandbox.spy(deleteAccount.submit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'delete_account_submit');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the delete_account_password_view event name', async () => {
        GleanMetrics.deleteAccount.passwordView();
        const spy = sandbox.spy(deleteAccount.passwordView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'delete_account_password_view'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the delete_account_password_password_submit event name', async () => {
        GleanMetrics.deleteAccount.passwordSubmit();
        const spy = sandbox.spy(deleteAccount.passwordSubmit, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'delete_account_password_submit'
        );
        sinon.assert.calledOnce(spy);
      });
    });

    describe('recoveryKey', () => {
      it('records the error event with its flow and reason', async () => {
        const spy = sandbox.spy(recoveryKey.error, 'record');
        GleanMetrics.recoveryKey.error({
          event: { flow: 'settings', reason: 'incorrect_password' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledOnceWithExactly(spy, {
          flow: 'settings',
          reason: 'incorrect_password',
        });
      });
    });

    // The join key across the two devices. The digest is pinned to a literal
    // rather than a shape, because the whole point is that both devices derive
    // the same value from the same channel id.
    describe('pairing channel hash', () => {
      afterEach(() => {
        resetPairingChannelParamsForTest();
        window.history.replaceState(null, '', '/');
      });

      it('sets a hash when a channel id is present', async () => {
        window.history.replaceState(null, '', '/pair?channel_id=chan-abc');
        capturePairingChannelParams();

        GleanMetrics.initialize(
          { ...mockConfig, enabled: true },
          mockMetricsContext
        );
        GleanMetrics.registration.view();
        await GleanMetrics.isDone();

        sinon.assert.calledWith(
          setPairingChannelHashStub,
          'f5448b29ac04cb6cdd6f41ebd66bbbea79a6fd1150eb13e7c28d7f25eff8bb01'
        );
      });

      it('sets an empty string outside a pairing flow', async () => {
        capturePairingChannelParams();

        GleanMetrics.initialize(
          { ...mockConfig, enabled: true },
          mockMetricsContext
        );
        GleanMetrics.registration.view();
        await GleanMetrics.isDone();

        sinon.assert.calledWith(setPairingChannelHashStub, '');
      });
    });

    // Both pairing interrupted screens share a route with their other state, so
    // `reason` is the only thing distinguishing them. The dispatcher arm is what
    // decides whether it reaches Glean, which is why it is pinned per reason.
    describe('pair2', () => {
      it('submits a ping with the dtm_desktop_timeout_view event name and a timeout reason', async () => {
        GleanMetrics.dtmDesktop.timeoutView({ event: { reason: 'timeout' } });
        const spy = sandbox.spy(dtmDesktop.timeoutView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'dtm_desktop_timeout_view');
        sinon.assert.calledWith(setEventReasonStub, 'timeout');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the dtm_desktop_timeout_view event name and a canceled reason', async () => {
        GleanMetrics.dtmDesktop.timeoutView({ event: { reason: 'canceled' } });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventNameStub, 'dtm_desktop_timeout_view');
        sinon.assert.calledWith(setEventReasonStub, 'canceled');
      });

      it('submits a ping with the dtm_mobile_timeout_view event name and a timeout reason', async () => {
        GleanMetrics.dtmMobile.timeoutView({ event: { reason: 'timeout' } });
        const spy = sandbox.spy(dtmMobile.timeoutView, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(setEventNameStub, 'dtm_mobile_timeout_view');
        sinon.assert.calledWith(setEventReasonStub, 'timeout');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the dtm_mobile_timeout_view event name and a canceled reason', async () => {
        GleanMetrics.dtmMobile.timeoutView({ event: { reason: 'canceled' } });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(setEventNameStub, 'dtm_mobile_timeout_view');
        sinon.assert.calledWith(setEventReasonStub, 'canceled');
      });

      it('submits dtm_mobile_connect_hint_view with the reason and version', async () => {
        const spy = sandbox.spy(dtmMobile.connectHintView, 'record');
        GleanMetrics.dtmMobile.connectHintView({
          event: { reason: 'firefox_version_too_low', firefox_version: '147' },
        });
        await GleanMetrics.isDone();
        sinon.assert.calledWith(
          setEventNameStub,
          'dtm_mobile_connect_hint_view'
        );
        sinon.assert.calledOnceWithExactly(spy, {
          reason: 'firefox_version_too_low',
          firefox_version: '147',
        });
      });

      it('submits a ping with the dtm_mobile_deeplink_attempt event name and a platform reason', async () => {
        GleanMetrics.dtmMobile.deeplinkAttempt({ event: { reason: 'ios' } });
        const spy = sandbox.spy(dtmMobile.deeplinkAttempt, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'dtm_mobile_deeplink_attempt'
        );
        sinon.assert.calledWith(setEventReasonStub, 'ios');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the dtm_mobile_deeplink_store_redirect event name and a reason', async () => {
        GleanMetrics.dtmMobile.deeplinkStoreRedirect({
          event: { reason: 'focus_grace' },
        });
        const spy = sandbox.spy(dtmMobile.deeplinkStoreRedirect, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'dtm_mobile_deeplink_store_redirect'
        );
        sinon.assert.calledWith(setEventReasonStub, 'focus_grace');
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the dtm_mobile_deeplink_firefox_detected event name', async () => {
        GleanMetrics.dtmMobile.deeplinkFirefoxDetected();
        const spy = sandbox.spy(dtmMobile.deeplinkFirefoxDetected, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'dtm_mobile_deeplink_firefox_detected'
        );
        sinon.assert.calledOnce(spy);
      });

      it('submits a ping with the dtm_mobile_deeplink_webview_fallback event name', async () => {
        GleanMetrics.dtmMobile.deeplinkWebviewFallback();
        const spy = sandbox.spy(dtmMobile.deeplinkWebviewFallback, 'record');
        await GleanMetrics.isDone();
        sinon.assert.calledOnce(setEventNameStub);
        sinon.assert.calledWith(
          setEventNameStub,
          'dtm_mobile_deeplink_webview_fallback'
        );
        sinon.assert.calledOnce(spy);
      });
    });
  });

  describe('toggle enabled state', () => {
    let setEnabledStub: SinonStub;

    beforeEach(() => {
      setEnabledStub = sandbox.stub(Glean, 'setUploadEnabled');
    });

    it('set enabled to true', async () => {
      await GleanMetrics.setEnabled(true);
      sinon.assert.calledOnce(setEnabledStub);
      sinon.assert.calledWith(setEnabledStub, true);
    });

    it('set enabled to false', async () => {
      await GleanMetrics.setEnabled(false);
      sinon.assert.calledOnce(setEnabledStub);
      sinon.assert.calledWith(setEnabledStub, false);
    });
  });

  describe('isDone', () => {
    it('resolves', async () => {
      GleanMetrics.registration.view();
      GleanMetrics.registration.submit();
      GleanMetrics.registration.submitSuccess();
      GleanMetrics.login.view();
      GleanMetrics.login.submit();
      GleanMetrics.login.success();
      await GleanMetrics.isDone();
      expect(true).toBeTruthy();
    });
  });

  describe('pageLoad', () => {
    it('resolves', async () => {
      GleanMetrics.pageLoad();
      sinon.assert.calledOnce(pageLoadStub);
    });
  });
  describe('handleClickEvent', () => {
    it('resolves', async () => {
      const fakeEvent = new Event('click');
      GleanMetrics.handleClickEvent(fakeEvent);
      sinon.assert.calledOnce(handleClickEvent);
      sinon.assert.calledWith(handleClickEvent, fakeEvent);
    });
  });
});
