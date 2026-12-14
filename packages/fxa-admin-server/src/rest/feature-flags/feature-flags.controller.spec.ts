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
    findHistory: jest.fn(),
    upsert: jest.fn(),
    remove: jest.fn(),
  },
}));

jest.mock('@fxa/shared/feature-flags', () => ({
  ...jest.requireActual('@fxa/shared/feature-flags'),
  FLAGS: {
    'new-checkout': {
      description: 'New checkout flow',
      owner: 'payments',
      default: false,
    },
    'legacy-nav': {
      description: 'Old navigation',
      owner: 'settings',
      default: true,
    },
  },
}));

const ADMIN = 'admin@example.com';
const MOCK_NOW = 1_700_000_000_000;
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';
const MOCK_FIELDS = {
  name: 'new-checkout',
  enabled: true,
  description: 'New checkout flow',
  owner: 'payments',
  removeBy: null,
  isPublic: true,
  rolloutPercent: 50,
  allowlist: [UID],
};
const MOCK_FLAG = {
  ...MOCK_FIELDS,
  createdAt: MOCK_NOW,
  updatedAt: MOCK_NOW,
  updatedBy: ADMIN,
};
const MOCK_HISTORY = [
  {
    id: 1,
    name: 'new-checkout',
    action: 'create' as const,
    before: null,
    after: MOCK_FIELDS,
    changedAt: MOCK_NOW,
    changedBy: ADMIN,
  },
];

describe('FeatureFlagsController', () => {
  let controller: FeatureFlagsController;
  let logger: { info: jest.Mock; error: jest.Mock; warn: jest.Mock };
  const model = jest.mocked(FeatureFlag);

  beforeEach(async () => {
    jest.clearAllMocks();
    jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
    jest.setSystemTime(MOCK_NOW);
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

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('list', () => {
    it('returns every stored flag with its issues', async () => {
      model.findAll.mockResolvedValue([MOCK_FLAG]);
      const { flags } = await controller.list();
      expect(flags).toEqual([{ ...MOCK_FLAG, issues: [] }]);
    });

    it('marks a stored flag that no code declares', async () => {
      model.findAll.mockResolvedValue([{ ...MOCK_FLAG, name: 'orphan' }]);
      const { flags } = await controller.list();
      expect(flags[0].issues).toEqual(['unregistered']);
    });

    it('marks a flag that is past its remove-by date', async () => {
      model.findAll.mockResolvedValue([
        { ...MOCK_FLAG, removeBy: MOCK_NOW - 1 },
      ]);
      const { flags } = await controller.list();
      expect(flags[0].issues).toEqual(['expired']);
    });

    it('returns declared flags that have no stored row', async () => {
      model.findAll.mockResolvedValue([MOCK_FLAG]);
      const { missing } = await controller.list();
      expect(missing).toEqual([
        {
          name: 'legacy-nav',
          description: 'Old navigation',
          owner: 'settings',
          default: true,
        },
      ]);
    });

    it('rejects when the database read fails', async () => {
      model.findAll.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(controller.list()).rejects.toThrow('ECONNREFUSED');
    });
  });

  describe('history', () => {
    beforeEach(() => {
      model.findHistory.mockResolvedValue(MOCK_HISTORY);
    });

    it('returns the changes from the model', async () => {
      await expect(controller.history()).resolves.toEqual(MOCK_HISTORY);
    });

    it('asks for every flag when no name is given', async () => {
      await controller.history();
      expect(model.findHistory).toHaveBeenCalledWith({});
    });

    it('asks for the normalized name and the limit', async () => {
      await controller.history(' New-Checkout ', '10');
      expect(model.findHistory).toHaveBeenCalledWith({
        name: 'new-checkout',
        limit: 10,
      });
    });

    it.each([
      { label: 'an invalid name', name: 'new checkout', limit: undefined },
      { label: 'a limit of 0', name: undefined, limit: '0' },
      { label: 'a fractional limit', name: undefined, limit: '1.5' },
      { label: 'a limit that is not a number', name: undefined, limit: 'all' },
    ])('rejects $label', async ({ name, limit }) => {
      await expect(controller.history(name, limit)).rejects.toThrow(
        BadRequestException
      );
    });

    it('rejects when the database read fails', async () => {
      model.findHistory.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(controller.history()).rejects.toThrow('ECONNREFUSED');
    });
  });

  describe('upsert', () => {
    beforeEach(() => {
      model.upsert.mockResolvedValue(undefined);
    });

    it('returns ok for a valid flag', async () => {
      await expect(controller.upsert(MOCK_FIELDS, ADMIN)).resolves.toEqual({
        ok: true,
      });
    });

    it('stores the flag with the acting user', async () => {
      await controller.upsert(MOCK_FIELDS, ADMIN);
      expect(model.upsert).toHaveBeenCalledWith(MOCK_FIELDS, ADMIN);
    });

    it('stores the normalized input with defaults filled', async () => {
      await controller.upsert(
        { name: '  New-Checkout ', enabled: false },
        ADMIN
      );
      expect(model.upsert).toHaveBeenCalledWith(
        {
          name: 'new-checkout',
          enabled: false,
          description: '',
          owner: '',
          removeBy: null,
          isPublic: true,
          rolloutPercent: 100,
          allowlist: [],
        },
        ADMIN
      );
    });

    it('logs the change without the allowlisted uids', async () => {
      await controller.upsert(MOCK_FIELDS, ADMIN);
      expect(logger.info).toHaveBeenCalledWith('featureFlags.upsert', {
        user: ADMIN,
        name: 'new-checkout',
        enabled: true,
        isPublic: true,
        rolloutPercent: 50,
        allowlistSize: 1,
      });
    });

    it('rejects input that fails validation', async () => {
      await expect(
        controller.upsert({ ...MOCK_FIELDS, rolloutPercent: 101 }, ADMIN)
      ).rejects.toThrow(
        new BadRequestException(
          'rolloutPercent must be an integer from 0 to 100'
        )
      );
    });

    it('does not write when validation fails', async () => {
      await controller
        .upsert({ ...MOCK_FIELDS, name: 'new checkout' }, ADMIN)
        .catch(() => undefined);
      expect(model.upsert).not.toHaveBeenCalled();
    });

    it('rejects when the database write fails', async () => {
      model.upsert.mockRejectedValue(new Error('ECONNREFUSED'));
      await expect(controller.upsert(MOCK_FIELDS, ADMIN)).rejects.toThrow(
        'ECONNREFUSED'
      );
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

    it('removes the normalized name as the acting user', async () => {
      model.remove.mockResolvedValue(true);
      await controller.remove(' New-Checkout ', ADMIN);
      expect(model.remove).toHaveBeenCalledWith('new-checkout', ADMIN);
    });

    it.each([
      { label: 'a missing name', name: undefined },
      { label: 'a blank name', name: '  ' },
      { label: 'an invalid name', name: 'new checkout' },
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
