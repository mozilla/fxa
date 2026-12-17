/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { bufferEqualsConstantTime } from '@fxa/shared/crypto';
import { ConfigType } from '../../config';
import { AuthLogger, AuthRequest } from '../types';
import { Container } from 'typedi';
import { AppError } from '@fxa/accounts/errors';
import {
  cmsConfigQuerySchema,
  cmsConfigResponseSchema,
  cmsDefaultResponseSchema,
  cmsLegalTermsQuerySchema,
  cmsLegalTermsResponseSchema,
} from '@fxa/accounts/dto';
import { StatsD } from 'hot-shots';
import {
  RelyingPartyConfigurationManager,
  LegalTermsConfigurationManager,
  DefaultCmsConfigurationManager,
} from '@fxa/shared/cms';
import { CMSLocalization, StrapiWebhookPayload } from './utils/cms';
import { zodValidator } from './utils/zod';

export class CMSHandler {
  private readonly cmsManager: RelyingPartyConfigurationManager;
  private readonly legalTermsManager: LegalTermsConfigurationManager;
  private readonly defaultCmsManager: DefaultCmsConfigurationManager;
  private config: ConfigType;
  private statsd: StatsD;
  private localization: CMSLocalization;

  constructor(
    private log: AuthLogger,
    config: ConfigType,
    statsD: StatsD
  ) {
    this.cmsManager = Container.get(RelyingPartyConfigurationManager);
    this.legalTermsManager = Container.get(LegalTermsConfigurationManager);
    this.defaultCmsManager = Container.get(DefaultCmsConfigurationManager);
    this.config = config;
    this.statsd = statsD;
    this.log = log;
    this.localization = new CMSLocalization(
      log,
      config,
      this.cmsManager,
      this.statsd
    );
  }

  ensureCmsManager() {
    if (!this.cmsManager) {
      throw AppError.featureNotEnabled();
    }
  }

  async getConfig(request: AuthRequest) {
    this.log.begin('cms.getConfig', request);

    const clientId = request.query.clientId;
    const entrypoint = request.query.entrypoint;

    try {
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const result = await this.cmsManager!.fetchCMSData(clientId, entrypoint);

      const { relyingParties } = result;
      if (!relyingParties || relyingParties.length === 0) {
        this.statsd.increment('cms.getConfig.empty');
        this.log.info('cms.getConfig: No relying parties found', {
          clientId,
          entrypoint,
        });
        return {};
      }

      if (relyingParties.length > 1) {
        this.statsd.increment('cms.getConfig.multiple');
        this.log.info('cms.getConfig: Multiple relying parties found', {
          clientId,
          entrypoint,
        });
      }

      return relyingParties[0];
    } catch (error) {
      // We don't want failures to fetch a config to bubble up to the user.
      this.statsd.increment('cms.getConfig.error');
      this.log.error('cms.getConfig: Error getting relying party', {
        clientId,
        entrypoint,
        error,
      });
      return {};
    }
  }

  private async getBaseConfig(clientId: string, entrypoint: string) {
    if (!this.cmsManager) {
      throw AppError.featureNotEnabled();
    }

    const result = await this.cmsManager.fetchCMSData(clientId, entrypoint);
    const { relyingParties } = result;

    if (!relyingParties || relyingParties.length === 0) {
      return {};
    }

    const baseConfig = relyingParties[0];
    return baseConfig || {};
  }

  async getLocalizedConfig(request: AuthRequest) {
    this.log.begin('cms.getLocalizedConfig', request);

    const { clientId, entrypoint } = request.query;
    const locale = request.app.locale || 'en';

    try {
      // 1. Fetch base config using existing logic
      const baseConfig = await this.getConfig(request);

      // 2. If no base config found, return early
      if (!baseConfig || Object.keys(baseConfig).length === 0) {
        this.log.info('cms.getLocalizedConfig.noBaseConfig', {
          clientId,
          entrypoint,
          locale,
        });
        return {};
      }

      // 3. If locale is 'en' or localization disabled, return base config
      if (locale === 'en' || !this.config.cmsl10n.enabled) {
        this.log.info('cms.getLocalizedConfig.baseConfigOnly', {
          clientId,
          entrypoint,
          locale,
          reason: locale === 'en' ? 'default-locale' : 'localization-disabled',
        });
        return baseConfig;
      }

      // 4. Try to fetch localized FTL content with fallback logic
      const ftlContent =
        await this.localization.fetchLocalizedFtlWithFallback(locale);

      // 5. If no localized content, return base config
      if (!ftlContent) {
        this.log.info('cms.getLocalizedConfig.fallbackToBase', {
          clientId,
          entrypoint,
          locale,
        });
        this.statsd.increment('cms.getLocalizedConfig.fallback');
        return baseConfig;
      }

      // 6. Merge base config with localized data
      const localizedConfig = await this.localization.mergeConfigs(
        baseConfig,
        ftlContent,
        clientId,
        entrypoint
      );

      this.log.info('cms.getLocalizedConfig.success', {
        clientId,
        entrypoint,
        locale,
        ftlContentLength: ftlContent.length,
      });
      this.statsd.increment('cms.getLocalizedConfig.success');

      return localizedConfig;
    } catch (error) {
      // Fallback to base config on any error
      this.log.error('cms.getLocalizedConfig.error', {
        clientId,
        entrypoint,
        locale,
        error: error.message,
      });
      this.statsd.increment('cms.getLocalizedConfig.error');

      // Try to return base config as fallback, but if that fails too, return empty object
      try {
        return await this.getBaseConfig(clientId, entrypoint);
      } catch (fallbackError) {
        this.log.error('cms.getLocalizedConfig.fallbackError', {
          clientId,
          entrypoint,
          locale,
          error: fallbackError.message,
        });
        return {};
      }
    }
  }

  async getDefault(request: AuthRequest) {
    this.log.begin('cms.getDefault', request);

    try {
      const result = await this.defaultCmsManager.fetchDefault();
      // Strapi exposes the singleType at the singularName root field.
      const entry = (result as { default?: unknown }).default;
      if (!entry) {
        this.statsd.increment('cms.getDefault.empty');
        return {};
      }
      this.statsd.increment('cms.getDefault.success');
      return entry;
    } catch (error) {
      this.statsd.increment('cms.getDefault.error');
      this.log.error('cms.getDefault: Error getting default CMS content', {
        error,
      });
      return {};
    }
  }

  async getLegalTerms(request: AuthRequest) {
    this.log.begin('cms.getLegalTerms', request);

    const clientId = request.query.clientId;
    const service = request.query.service;
    const locale = request.app.locale || 'en';

    // Must provide either clientId or service, but not both
    if ((!clientId && !service) || (clientId && service)) {
      this.log.error('cms.getLegalTerms.invalidParams', {
        clientId,
        service,
      });
      throw AppError.invalidRequestParameter('clientId or service');
    }

    try {
      // 1. Fetch base legal terms from Strapi
      let result:
        | Awaited<
            ReturnType<typeof this.legalTermsManager.getLegalTermsByClientId>
          >
        | Awaited<
            ReturnType<typeof this.legalTermsManager.getLegalTermsByService>
          >;

      if (clientId) {
        result = await this.legalTermsManager.getLegalTermsByClientId(clientId);
      } else {
        result = await this.legalTermsManager.getLegalTermsByService(service);
      }

      const baseLegalTerms = result.getLegalTerms();

      // 2. If no base legal terms found, return null
      if (!baseLegalTerms) {
        this.statsd.increment('cms.getLegalTerms.empty');
        this.log.info('cms.getLegalTerms: No legal terms found', {
          clientId,
          service,
          locale,
        });
        return null;
      }

      // 3. If locale is 'en' or localization disabled, return base legal terms
      if (locale === 'en' || !this.config.cmsl10n.enabled) {
        this.log.info('cms.getLegalTerms.baseOnly', {
          clientId,
          service,
          locale,
          reason: locale === 'en' ? 'default-locale' : 'localization-disabled',
        });
        this.statsd.increment('cms.getLegalTerms.success');
        return baseLegalTerms;
      }

      // 4. Try to fetch localized FTL content with fallback logic
      const ftlContent =
        await this.localization.fetchLocalizedFtlWithFallback(locale);

      // 5. If no localized content, return base legal terms
      if (!ftlContent) {
        this.log.info('cms.getLegalTerms.fallbackToBase', {
          clientId,
          service,
          locale,
        });
        this.statsd.increment('cms.getLegalTerms.fallback');
        this.statsd.increment('cms.getLegalTerms.success');
        return baseLegalTerms;
      }

      // 6. Merge base legal terms with localized data
      const identifier = clientId || service;
      const localizedLegalTerms = (await this.localization.mergeConfigs(
        baseLegalTerms as unknown as Record<string, unknown>,
        ftlContent,
        identifier,
        'legal-terms'
      )) as unknown as typeof baseLegalTerms;

      this.log.info('cms.getLegalTerms.localized', {
        clientId,
        service,
        locale,
        ftlContentLength: ftlContent.length,
      });
      this.statsd.increment('cms.getLegalTerms.success');
      this.statsd.increment('cms.getLegalTerms.localized');

      return localizedLegalTerms;
    } catch (error) {
      // We don't want failures to fetch legal terms to bubble up to the user
      this.statsd.increment('cms.getLegalTerms.error');
      this.log.error('cms.getLegalTerms: Error getting legal terms', {
        clientId,
        service,
        locale,
        error,
      });
      return null;
    }
  }

  async handleStrapil10nWebhook(
    request: AuthRequest
  ): Promise<{ success: boolean }> {
    this.log.begin('cms.strapiWebhook.handle', request);

    if (!this.config.cmsl10n.strapiWebhook.enabled) {
      this.log.info('cms.strapiWebhook.disabled', {});
      return {
        success: true,
      };
    }

    // Validate webhook authorization
    const authorization = request.headers.authorization as string;
    if (!authorization) {
      this.log.error('cms.strapiWebhook.missingAuthorization', {});
      throw new Error('Missing authorization header');
    }

    const authHeader = request.headers.authorization;
    if (
      !bufferEqualsConstantTime(
        authHeader,
        this.config.cmsl10n.strapiWebhook.secret
      )
    ) {
      this.log.error('cms.strapiWebhook.invalidAuthorization', {});
      throw new Error('Invalid authorization header');
    }

    try {
      // Parse webhook payload to get an event type
      const webhookPayload = request.payload as StrapiWebhookPayload;
      const eventType = webhookPayload?.event;

      this.log.info('cms.strapiWebhook.received', {
        eventType,
        model: webhookPayload?.model,
        entryId: webhookPayload?.entry?.id,
      });

      // Only process specific events to avoid duplicate PRs
      // Handle relying-party and legal terms models on entry.publish event
      // Only create PRs when entries are actually published
      // "model" here corresponds to the content type in Strapi
      const allowedEvents = ['entry.publish'];
      const allowedModels = ['relying-party', 'legal-notice', 'default'];

      if (
        !eventType ||
        !allowedEvents.includes(eventType) ||
        !allowedModels.includes(webhookPayload.model)
      ) {
        this.log.info('cms.strapiWebhook.skipped', {
          eventType,
          model: webhookPayload.model,
          reason: 'Event not in allowed list or model not supported',
        });
        return { success: true };
      }

      // Create a unique identifier for this webhook
      const webhookId = `${eventType}-${webhookPayload?.entry?.id}-${webhookPayload?.entry?.updatedAt}`;

      this.log.info('cms.strapiWebhook.processing', {
        webhookId,
        eventType,
      });

      // Query Strapi for all relying party entries
      const allEntries = await this.localization.fetchAllStrapiEntries();

      if (allEntries.length === 0) {
        this.log.info('cms.strapiWebhook.noEntries', {});
        return { success: true };
      }

      // Validate GitHub configuration before processing
      await this.localization.validateGitHubConfig();

      // Generate FTL content for all entries
      const ftlContent =
        this.localization.generateFtlContentFromEntries(allEntries);

      // Check for existing PR
      const existingPr = await this.localization.findExistingPR(
        this.config.cmsl10n.github.owner,
        this.config.cmsl10n.github.repo
      );

      if (existingPr) {
        await this.localization.updateExistingPR(
          existingPr.number,
          ftlContent,
          {
            eventType,
            entryId: webhookPayload?.entry?.id,
            model: webhookPayload?.model,
            entriesCount: allEntries.length,
          }
        );
      } else {
        await this.localization.createGitHubPR(ftlContent, 'all-entries', {
          eventType,
          entryId: webhookPayload?.entry?.id,
          model: webhookPayload?.model,
          entriesCount: allEntries.length,
        });
      }

      this.log.info('cms.strapiWebhook.success', {
        webhookId,
        eventType,
        entriesCount: allEntries.length,
        ftlContentLength: ftlContent.length,
      });

      this.statsd.increment('cms.strapiWebhook.processed');
      return { success: true };
    } catch (error) {
      this.log.error('cms.strapiWebhook.error', {
        error: error.message,
      });
      this.statsd.increment('cms.strapiWebhook.error');
      throw error;
    }
  }

  async handleCacheInvalidationWebhook(
    request: AuthRequest
  ): Promise<{ success: boolean }> {
    if (
      !this.config.cms.enabled ||
      !this.config.cms.webhookCacheInvalidation.enabled
    ) {
      throw AppError.featureNotEnabled();
    }

    this.log.begin('cms.cacheReset.handle', request);
    const webhookPayload = request.payload as StrapiWebhookPayload;

    const authHeader = request.headers.authorization;
    if (
      !bufferEqualsConstantTime(
        authHeader,
        this.config.cms.webhookCacheInvalidation.secret
      )
    ) {
      // Unauthenticated endpoint: guard the attacker-controlled payload so a missing body can't 500.
      const entry =
        webhookPayload?.entry ?? ({} as StrapiWebhookPayload['entry']);
      this.log.error(
        'cms.cacheReset.error.auth',
        Object.fromEntries(
          Object.entries(entry).filter(([k, _]) =>
            ['clientId', 'documentId', 'entrypoint', 'name'].includes(k)
          )
        )
      );
      // Unauthenticated path: don't tag with attacker-controlled `entry` fields.
      this.statsd.increment('cms.cacheReset.error.auth');
      throw new Error('Invalid authorization header');
    }

    if (
      webhookPayload.model === 'default' &&
      ['entry.delete', 'entry.publish', 'entry.unpublish'].includes(
        webhookPayload.event
      )
    ) {
      try {
        await this.defaultCmsManager.invalidateCache();
        this.log.info('cms.cacheReset.default.success', {});
        this.statsd.increment('cms.cacheReset.default.success');
      } catch (err) {
        this.log.error('cms.cacheReset.default.error', {
          error: err.message,
        });
        this.statsd.increment('cms.cacheReset.default.error');
        throw err;
      }
      return { success: true };
    }

    if (
      webhookPayload.model === 'relying-party' &&
      ['entry.delete', 'entry.publish', 'entry.unpublish'].includes(
        webhookPayload.event
      )
    ) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        await this.cmsManager!.invalidateCache(
          webhookPayload.entry.clientId,
          webhookPayload.entry.entrypoint
        );
        this.log.info('cms.cacheReset.success', {
          clientId: webhookPayload.entry.clientId,
          entrypoint: webhookPayload.entry.entrypoint,
        });
        this.statsd.increment('cms.cacheReset.success', {
          clientId: webhookPayload.entry.clientId,
          entrypoint: webhookPayload.entry.entrypoint,
        });
      } catch (err) {
        this.log.error('cms.cacheReset.error.invalidation', {
          error: err.message,
        });
        this.statsd.increment('cms.cacheReset.error.invalidation', {
          clientId: webhookPayload.entry.clientId,
          entrypoint: webhookPayload.entry.entrypoint,
        });
        throw err;
      }
    }

    return { success: true };
  }
}

export const cmsRoutes = (
  log: AuthLogger,
  config: ConfigType,
  statsd: StatsD
) => {
  const cmsHandler = new CMSHandler(log, config, statsd);
  const featureEnabledCheck = () => {
    cmsHandler.ensureCmsManager();
    return true;
  };
  return [
    {
      method: 'GET',
      path: '/cms/config',
      options: {
        pre: [{ method: featureEnabledCheck }],
        validate: {
          query: zodValidator(cmsConfigQuerySchema),
        },
        response: {
          schema: zodValidator(cmsConfigResponseSchema),
        },
      },
      handler: (request: AuthRequest) => cmsHandler.getLocalizedConfig(request),
    },
    {
      method: 'GET',
      path: '/cms/default',
      options: {
        pre: [{ method: featureEnabledCheck }],
        response: {
          schema: zodValidator(cmsDefaultResponseSchema),
        },
      },
      handler: (request: AuthRequest) => cmsHandler.getDefault(request),
    },
    {
      method: 'GET',
      path: '/cms/legal-terms',
      options: {
        pre: [{ method: featureEnabledCheck }],
        validate: {
          query: zodValidator(cmsLegalTermsQuerySchema),
        },
        response: {
          schema: zodValidator(cmsLegalTermsResponseSchema),
        },
      },
      handler: (request: AuthRequest) => cmsHandler.getLegalTerms(request),
    },
    {
      method: 'POST',
      path: '/cms/webhook/strapil10n',
      handler: (request: AuthRequest) =>
        cmsHandler.handleStrapil10nWebhook(request),
    },
    {
      method: 'POST',
      path: '/cms/webhook/cache/reset',
      options: {
        pre: [{ method: featureEnabledCheck }],
      },
      handler: async (request: AuthRequest) =>
        cmsHandler.handleCacheInvalidationWebhook(request),
    },
  ];
};

export default cmsRoutes;
