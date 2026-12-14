/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  FLAGS,
  FlagRegistry,
  flagHealth,
  parseFlagInput,
  parseFlagName,
} from '@fxa/shared/feature-flags';
import { AdminPanelFeature } from '@fxa/shared/guards';
import { MozLoggerService } from '@fxa/shared/mozlog';
import { FeatureFlag } from '@fxa/shared/db/mysql/legacy/models/auth';
import { AuthHeaderGuard } from '../../auth/auth-header.guard';
import { AuditLog } from '../../auth/audit-log.decorator';
import { Features } from '../../auth/user-group-header.decorator';
import { CurrentUser } from '../../auth/auth-header.decorator';
import type { FeatureFlagHistoryDto, FeatureFlagListDto } from '../../types';

const REGISTRY: FlagRegistry = FLAGS;

@UseGuards(AuthHeaderGuard)
@Controller('/api/feature-flags')
export class FeatureFlagsController {
  constructor(private log: MozLoggerService) {}

  @Get()
  @Features(AdminPanelFeature.ManageFeatureFlags)
  public async list(): Promise<FeatureFlagListDto> {
    const rows = await FeatureFlag.findAll();
    const now = Date.now();
    const stored = new Set(rows.map((row) => row.name));
    return {
      flags: rows.map((row) => ({
        ...row,
        issues: flagHealth(row, REGISTRY, now),
      })),
      missing: Object.entries(REGISTRY)
        .filter(([name]) => !stored.has(name))
        .map(([name, definition]) => ({ name, ...definition })),
    };
  }

  @Get('history')
  @Features(AdminPanelFeature.ManageFeatureFlags)
  public async history(
    @Query('name') name?: string,
    @Query('limit') limit?: string
  ): Promise<FeatureFlagHistoryDto[]> {
    const opts: { name?: string; limit?: number } = {};
    if (name !== undefined && name !== '') {
      const parsed = parseFlagName(name);
      if ('error' in parsed) {
        throw new BadRequestException(parsed.error);
      }
      opts.name = parsed.name;
    }
    if (limit !== undefined && limit !== '') {
      const parsedLimit = Number(limit);
      if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
        throw new BadRequestException('limit must be a positive integer');
      }
      opts.limit = parsedLimit;
    }
    return FeatureFlag.findHistory(opts);
  }

  @Put()
  @Features(AdminPanelFeature.ManageFeatureFlags)
  @AuditLog()
  public async upsert(
    @Body() body: unknown,
    @CurrentUser() user: string
  ): Promise<{ ok: boolean }> {
    const parsed = parseFlagInput(body);
    if (!parsed.ok) {
      throw new BadRequestException(parsed.error);
    }
    const flag = parsed.value;

    await FeatureFlag.upsert(flag, user);

    this.log.info('featureFlags.upsert', {
      user,
      name: flag.name,
      enabled: flag.enabled,
      isPublic: flag.isPublic,
      rolloutPercent: flag.rolloutPercent,
      allowlistSize: flag.allowlist.length,
    });

    return { ok: true };
  }

  @Delete()
  @Features(AdminPanelFeature.ManageFeatureFlags)
  @AuditLog()
  public async remove(
    @Body('name') name: string,
    @CurrentUser() user: string
  ): Promise<{ removed: boolean }> {
    const parsed = parseFlagName(name);
    if ('error' in parsed) {
      throw new BadRequestException(parsed.error);
    }

    const removed = await FeatureFlag.remove(parsed.name, user);

    this.log.info('featureFlags.remove', { user, name: parsed.name, removed });

    return { removed };
  }
}
