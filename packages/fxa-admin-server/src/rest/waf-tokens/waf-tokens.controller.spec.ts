/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { NotFoundException, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { MozLoggerService } from '@fxa/shared/mozlog';
import { EventLoggingService } from '../../event-logging/event-logging.service';
import { AuditLogInterceptor } from '../../auth/audit-log.interceptor';
import { DatabaseService } from '../../database/database.service';
import { WafTokensController } from './waf-tokens.controller';

const NOW = 1702000000000;
const EXISTING = {
  id: 'tok-1',
  name: 'Example RP token',
  token: 'old-token',
  clientId: null,
  createdAt: 1700000000000,
  updatedAt: 1701000000000,
};

describe('WafTokensController', () => {
  let controller: WafTokensController;
  let query: {
    select: jest.Mock;
    insert: jest.Mock;
    where: jest.Mock;
    first: jest.Mock;
    patch: jest.Mock;
  };

  beforeEach(async () => {
    query = {
      select: jest.fn(),
      insert: jest.fn().mockResolvedValue(undefined),
      where: jest.fn().mockReturnThis(),
      first: jest.fn(),
      patch: jest.fn().mockReturnThis(),
    };
    const db = { wafBypassTokens: { query: jest.fn(() => query) } };

    const MockConfig: Provider = {
      provide: ConfigService,
      useValue: { get: jest.fn().mockReturnValue({ authHeader: 'test' }) },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WafTokensController,
        EventLoggingService,
        AuditLogInterceptor,
        { provide: DatabaseService, useValue: db },
        {
          provide: MozLoggerService,
          useValue: { debug: jest.fn(), error: jest.fn(), info: jest.fn() },
        },
        MockConfig,
        { provide: 'METRICS', useFactory: () => undefined },
      ],
    }).compile();

    controller = module.get<WafTokensController>(WafTokensController);
    jest.useFakeTimers({ now: NOW });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('lists updatedAt for each token', async () => {
    query.select.mockResolvedValue([EXISTING]);

    const result = await controller.listWafTokens();

    expect(query.select).toHaveBeenCalledWith(
      'id',
      'name',
      'token',
      'clientId',
      'createdAt',
      'updatedAt'
    );
    expect(result).toEqual([EXISTING]);
  });

  it('lists createdAt as updatedAt for a row that has no updatedAt', async () => {
    query.select.mockResolvedValue([{ ...EXISTING, updatedAt: 0 }]);

    const [token] = await controller.listWafTokens();

    expect(token.updatedAt).toBe(EXISTING.createdAt);
  });

  it('sets updatedAt to the creation time on create', async () => {
    const result = await controller.createWafToken({ name: 'New token' });

    expect(query.insert).toHaveBeenCalledWith(
      expect.objectContaining({ createdAt: NOW, updatedAt: NOW })
    );
    expect(result).toMatchObject({ createdAt: NOW, updatedAt: NOW });
  });

  it('sets updatedAt to the rotate time and keeps createdAt on rotate', async () => {
    query.first.mockResolvedValue(EXISTING);
    query.where.mockReturnValueOnce(query).mockResolvedValueOnce(1);

    const result = await controller.rotateWafToken(EXISTING.id);

    expect(query.patch).toHaveBeenCalledWith({
      token: result.token,
      updatedAt: NOW,
    });
    expect(result).toMatchObject({
      id: EXISTING.id,
      createdAt: EXISTING.createdAt,
      updatedAt: NOW,
    });
    expect(result.token).not.toBe(EXISTING.token);
  });

  it('throws NotFoundException when rotating an unknown token', async () => {
    query.first.mockResolvedValue(undefined);

    await expect(controller.rotateWafToken('missing')).rejects.toThrow(
      NotFoundException
    );
    expect(query.patch).not.toHaveBeenCalled();
  });
});
