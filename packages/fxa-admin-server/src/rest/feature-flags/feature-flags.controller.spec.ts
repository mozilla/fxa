/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { BadRequestException, Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { MozLoggerService } from '@fxa/shared/mozlog';
import { FeatureFlag } from '@fxa/shared/db/mysql/legacy/models/auth';
import { EventLoggingService } from '../../event-logging/event-logging.service';
import { AuditLogInterceptor } from '../../auth/audit-log.interceptor';
import { FeatureFlagsController } from './feature-flags.controller';

jest.mock('@fxa/shared/db/mysql/legacy/models/auth', () => ({
  FeatureFlag: {
    findAll: jest.fn(),
    upsert: jest.fn(),
    remove: jest.fn(),
  },
}));

const ADMIN = 'admin@example.com';
const MOCK_FLAG = {
  name: 'new-checkout',
  enabled: true,
  description: 'New checkout flow',
  updatedAt: 1_700_000_000_000,
  updatedBy: ADMIN,
};

describe('FeatureFlagsController', () => {
  let controller: FeatureFlagsController;
  let logger: { info: jest.Mock; error: jest.Mock; warn: jest.Mock };
  const model = jest.mocked(FeatureFlag);

  beforeEach(async () => {
    jest.clearAllMocks();
    logger = { info: jest.fn(), error: jest.fn(), warn: jest.fn() };

    const MockMozLoggerService: Provider = {
      provide: MozLoggerService,
      useValue: logger,
    };
    const MockConfig: Provider = {
      provide: ConfigService,
      useValue: { get: jest.fn().mockReturnValue({ authHeader: 'test' }) },
    };
    const MockMetricsFactory: Provider = {
      provide: 'METRICS',
      useFactory: () => undefined,
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeatureFlagsController,
        EventLoggingService,
        AuditLogInterceptor,
        MockMozLoggerService,
        MockConfig,
        MockMetricsFactory,
      ],
    }).compile();

    controller = module.get(FeatureFlagsController);
  });

  describe('list', () => {
    it('returns every flag from the model', async () => {
      model.findAll.mockResolvedValue([MOCK_FLAG]);
      await expect(controller.list()).resolves.toEqual([MOCK_FLAG]);
    });

    it('rejects when the database read fails', async () => {
      model.findAll.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(controller.list()).rejects.toThrow('ECONNREFUSED');
    });
  });

  describe('upsert', () => {
    beforeEach(() => {
      model.upsert.mockResolvedValue(undefined);
    });

    it('returns ok for a valid flag', async () => {
      await expect(
        controller.upsert('new-checkout', true, 'New checkout flow', ADMIN)
      ).resolves.toEqual({ ok: true });
    });

    it('stores the flag with the acting user', async () => {
      await controller.upsert('new-checkout', true, 'New checkout flow', ADMIN);
      expect(model.upsert).toHaveBeenCalledWith(
        {
          name: 'new-checkout',
          enabled: true,
          description: 'New checkout flow',
        },
        ADMIN
      );
    });

    it('trims and lowercases the name', async () => {
      await controller.upsert('  New-Checkout ', false, '', ADMIN);
      expect(model.upsert).toHaveBeenCalledWith(
        { name: 'new-checkout', enabled: false, description: '' },
        ADMIN
      );
    });

    it('stores an empty description when none is given', async () => {
      await controller.upsert('new-checkout', false, undefined as never, ADMIN);
      expect(model.upsert).toHaveBeenCalledWith(
        { name: 'new-checkout', enabled: false, description: '' },
        ADMIN
      );
    });

    it('logs the change', async () => {
      await controller.upsert('new-checkout', true, '', ADMIN);
      expect(logger.info).toHaveBeenCalledWith('featureFlags.upsert', {
        user: ADMIN,
        name: 'new-checkout',
        enabled: true,
      });
    });

    it.each([
      { label: 'a missing name', name: undefined },
      { label: 'a blank name', name: '   ' },
      { label: 'a name that is not a string', name: 42 },
      { label: 'a name longer than 64 characters', name: 'a'.repeat(65) },
      { label: 'a name with a space', name: 'new checkout' },
      { label: 'a name with an underscore', name: 'new_checkout' },
      { label: 'a name that starts with a separator', name: '-checkout' },
      { label: 'a name with two separators in a row', name: 'new..checkout' },
    ])('rejects $label', async ({ name }) => {
      await expect(
        controller.upsert(name as never, true, '', ADMIN)
      ).rejects.toThrow(BadRequestException);
    });

    it.each([
      { label: 'a missing enabled value', enabled: undefined },
      { label: 'an enabled value that is a string', enabled: 'true' },
      { label: 'an enabled value that is a number', enabled: 1 },
    ])('rejects $label', async ({ enabled }) => {
      await expect(
        controller.upsert('new-checkout', enabled as never, '', ADMIN)
      ).rejects.toThrow(BadRequestException);
    });

    it('rejects a description longer than 255 characters', async () => {
      await expect(
        controller.upsert('new-checkout', true, 'a'.repeat(256), ADMIN)
      ).rejects.toThrow(BadRequestException);
    });

    it('does not write when validation fails', async () => {
      await controller
        .upsert('new checkout', true, '', ADMIN)
        .catch(() => undefined);
      expect(model.upsert).not.toHaveBeenCalled();
    });

    it('rejects when the database write fails', async () => {
      model.upsert.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(
        controller.upsert('new-checkout', true, '', ADMIN)
      ).rejects.toThrow('ECONNREFUSED');
    });
  });

  describe('remove', () => {
    it('reports removed when the flag existed', async () => {
      model.remove.mockResolvedValue(true);
      await expect(controller.remove('new-checkout', ADMIN)).resolves.toEqual({
        removed: true,
      });
    });

    it('reports not removed when the flag did not exist', async () => {
      model.remove.mockResolvedValue(false);
      await expect(controller.remove('new-checkout', ADMIN)).resolves.toEqual({
        removed: false,
      });
    });

    it('trims and lowercases the name', async () => {
      model.remove.mockResolvedValue(true);
      await controller.remove(' New-Checkout ', ADMIN);
      expect(model.remove).toHaveBeenCalledWith('new-checkout');
    });

    it.each([
      { label: 'a missing name', name: undefined },
      { label: 'a blank name', name: '  ' },
    ])('rejects $label', async ({ name }) => {
      await expect(controller.remove(name as never, ADMIN)).rejects.toThrow(
        BadRequestException
      );
    });

    it('rejects when the database delete fails', async () => {
      model.remove.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(controller.remove('new-checkout', ADMIN)).rejects.toThrow(
        'ECONNREFUSED'
      );
    });
  });
});
