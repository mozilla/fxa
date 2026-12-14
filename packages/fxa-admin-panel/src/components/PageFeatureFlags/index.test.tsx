/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { userEvent, UserEvent } from '@testing-library/user-event';
import type {
  FeatureFlagDto,
  FeatureFlagHistoryDto,
  FeatureFlagListDto,
} from 'fxa-admin-server/src/types';
import PageFeatureFlags from './index';
import { adminApi } from '../../lib/api';

jest.mock('../../lib/api', () => ({
  adminApi: {
    getFeatureFlags: jest.fn(),
    getFeatureFlagHistory: jest.fn(),
    upsertFeatureFlag: jest.fn(),
    deleteFeatureFlag: jest.fn(),
  },
}));

const api = jest.mocked(adminApi);

const ADMIN = 'admin@example.com';
const MOCK_NOW = 1_700_000_000_000;
const UID = 'f9416ce3703e4916a4cd6b1e665a3f1a';

function flag(overrides: Partial<FeatureFlagDto> = {}): FeatureFlagDto {
  return {
    name: 'new-checkout',
    enabled: false,
    description: 'New checkout flow',
    owner: 'payments',
    removeBy: null,
    isPublic: true,
    rolloutPercent: 100,
    allowlist: [],
    createdAt: MOCK_NOW,
    updatedAt: MOCK_NOW,
    updatedBy: ADMIN,
    issues: [],
    ...overrides,
  };
}

const { createdAt, updatedAt, updatedBy, issues, ...FIELDS } = flag();

function list(overrides: Partial<FeatureFlagListDto> = {}): FeatureFlagListDto {
  return { flags: [flag()], missing: [], ...overrides };
}

describe('PageFeatureFlags', () => {
  let user: UserEvent;
  let confirmSpy: jest.SpyInstance;
  let alertSpy: jest.SpyInstance;

  beforeEach(() => {
    user = userEvent.setup();
    confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
    alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => undefined);
    api.getFeatureFlags.mockResolvedValue(list());
    api.getFeatureFlagHistory.mockResolvedValue([]);
    api.upsertFeatureFlag.mockResolvedValue({ ok: true });
    api.deleteFeatureFlag.mockResolvedValue({ removed: true });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  describe('list', () => {
    it('shows a message when there are no flags', async () => {
      api.getFeatureFlags.mockResolvedValue(list({ flags: [] }));
      render(<PageFeatureFlags />);
      expect(
        await screen.findByText('No feature flags defined.')
      ).toBeInTheDocument();
    });

    it('shows an error when the flags fail to load', async () => {
      api.getFeatureFlags.mockRejectedValue(new Error('500'));
      render(<PageFeatureFlags />);
      expect(
        await screen.findByText('Failed to load feature flags.')
      ).toBeInTheDocument();
    });

    it('shows the state of a flag on its toggle', async () => {
      render(<PageFeatureFlags />);
      expect(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      ).toHaveTextContent('OFF');
    });

    it('shows the audience of a flag in rollout', async () => {
      api.getFeatureFlags.mockResolvedValue(
        list({ flags: [flag({ rolloutPercent: 25, allowlist: [UID] })] })
      );
      render(<PageFeatureFlags />);
      expect(
        await screen.findByText('25% of users + 1 allowlisted')
      ).toBeInTheDocument();
    });

    it('marks a server-only flag', async () => {
      api.getFeatureFlags.mockResolvedValue(
        list({ flags: [flag({ isPublic: false })] })
      );
      render(<PageFeatureFlags />);
      expect(await screen.findByText('Server-only')).toBeInTheDocument();
    });

    it.each([
      { issue: 'expired' as const, label: 'Past remove-by date' },
      { issue: 'unregistered' as const, label: 'Not in code' },
      { issue: 'stale' as const, label: 'No change in 90 days' },
    ])('marks a flag with the $issue issue', async ({ issue, label }) => {
      api.getFeatureFlags.mockResolvedValue(
        list({ flags: [flag({ issues: [issue] })] })
      );
      render(<PageFeatureFlags />);
      expect(await screen.findByText(label)).toBeInTheDocument();
    });
  });

  describe('search', () => {
    beforeEach(() => {
      api.getFeatureFlags.mockResolvedValue(
        list({
          flags: [flag(), flag({ name: 'passkeys', description: 'Passkeys' })],
        })
      );
    });

    it('hides flags that do not match', async () => {
      render(<PageFeatureFlags />);
      await user.type(await screen.findByLabelText('Search flags'), 'pass');
      expect(
        screen.queryByRole('button', { name: 'Toggle new-checkout' })
      ).not.toBeInTheDocument();
    });

    it('keeps flags that match', async () => {
      render(<PageFeatureFlags />);
      await user.type(await screen.findByLabelText('Search flags'), 'pass');
      expect(
        screen.getByRole('button', { name: 'Toggle passkeys' })
      ).toBeInTheDocument();
    });

    it('shows a message when nothing matches', async () => {
      render(<PageFeatureFlags />);
      await user.type(await screen.findByLabelText('Search flags'), 'zzz');
      expect(
        screen.getByText('No flags match the search.')
      ).toBeInTheDocument();
    });
  });

  describe('create', () => {
    it('creates a flag that is off, public and at 100%', async () => {
      render(<PageFeatureFlags />);
      await user.type(await screen.findByLabelText('Flag name'), ' Passkeys ');
      await user.type(screen.getByLabelText('Flag description'), 'Passkey UI');
      await user.type(screen.getByLabelText('Flag owner'), 'identity');
      await user.click(screen.getByRole('button', { name: 'Create (off)' }));
      expect(api.upsertFeatureFlag).toHaveBeenCalledWith({
        name: 'passkeys',
        enabled: false,
        description: 'Passkey UI',
        owner: 'identity',
        removeBy: null,
        isPublic: true,
        rolloutPercent: 100,
        allowlist: [],
      });
    });

    it('disables the create button while the name is empty', async () => {
      render(<PageFeatureFlags />);
      expect(
        await screen.findByRole('button', { name: 'Create (off)' })
      ).toBeDisabled();
    });

    it('shows the server error when the create fails', async () => {
      api.upsertFeatureFlag.mockRejectedValue(new Error('name must be'));
      render(<PageFeatureFlags />);
      await user.type(await screen.findByLabelText('Flag name'), 'a b');
      await user.click(screen.getByRole('button', { name: 'Create (off)' }));
      expect(alertSpy).toHaveBeenCalledWith('Error: name must be');
    });

    it('keeps the typed name when the create fails', async () => {
      api.upsertFeatureFlag.mockRejectedValue(new Error('name must be'));
      render(<PageFeatureFlags />);
      await user.type(await screen.findByLabelText('Flag name'), 'a b');
      await user.click(screen.getByRole('button', { name: 'Create (off)' }));
      expect(screen.getByLabelText('Flag name')).toHaveValue('a b');
    });
  });

  describe('flags in code that are not created', () => {
    const missing = {
      name: 'legacy-nav',
      description: 'Old navigation',
      owner: 'settings',
      default: true,
    };

    beforeEach(() => {
      api.getFeatureFlags.mockResolvedValue(list({ missing: [missing] }));
    });

    it('lists the flag with its default', async () => {
      render(<PageFeatureFlags />);
      const section = await screen.findByRole('region', {
        name: 'Flags not created',
      });
      expect(within(section).getByRole('listitem')).toHaveTextContent(
        'legacy-nav (default ON, owner settings)'
      );
    });

    it('creates the flag from its code definition', async () => {
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Create legacy-nav' })
      );
      expect(api.upsertFeatureFlag).toHaveBeenCalledWith({
        name: 'legacy-nav',
        enabled: false,
        description: 'Old navigation',
        owner: 'settings',
        removeBy: null,
        isPublic: true,
        rolloutPercent: 100,
        allowlist: [],
      });
    });
  });

  describe('toggle', () => {
    it('asks for confirmation with the audience before it turns a flag on', async () => {
      api.getFeatureFlags.mockResolvedValue(
        list({ flags: [flag({ rolloutPercent: 25 })] })
      );
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      );
      expect(confirmSpy).toHaveBeenCalledWith(
        'Turn "new-checkout" ON? It will reach: 25% of users.'
      );
    });

    it('asks for confirmation before it turns a flag off', async () => {
      api.getFeatureFlags.mockResolvedValue(
        list({ flags: [flag({ enabled: true })] })
      );
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      );
      expect(confirmSpy).toHaveBeenCalledWith(
        'Turn "new-checkout" OFF for every user?'
      );
    });

    it('saves the flag with only its state changed', async () => {
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      );
      expect(api.upsertFeatureFlag).toHaveBeenCalledWith({
        ...FIELDS,
        enabled: true,
      });
    });

    it('does not save when the confirmation is declined', async () => {
      confirmSpy.mockReturnValue(false);
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      );
      expect(api.upsertFeatureFlag).not.toHaveBeenCalled();
    });

    it('shows the new state after the save', async () => {
      api.getFeatureFlags
        .mockResolvedValueOnce(list())
        .mockResolvedValueOnce(list({ flags: [flag({ enabled: true })] }));
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      );
      expect(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      ).toHaveTextContent('ON');
    });

    it('shows an error when the save fails', async () => {
      api.upsertFeatureFlag.mockRejectedValue(new Error('500'));
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Toggle new-checkout' })
      );
      expect(alertSpy).toHaveBeenCalledWith('Error: 500');
    });
  });

  describe('edit', () => {
    async function openEditor() {
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Edit new-checkout' })
      );
      return within(screen.getByRole('form', { name: 'Edit new-checkout' }));
    }

    it('fills the form with the stored values', async () => {
      api.getFeatureFlags.mockResolvedValue(
        list({ flags: [flag({ rolloutPercent: 25 })] })
      );
      const form = await openEditor();
      expect(form.getByLabelText(/Rollout percentage/)).toHaveValue(25);
    });

    it('saves every edited field', async () => {
      const form = await openEditor();
      await user.clear(form.getByLabelText('Owner'));
      await user.type(form.getByLabelText('Owner'), 'identity');
      await user.type(form.getByLabelText('Remove by'), '2027-01-01');
      await user.clear(form.getByLabelText(/Rollout percentage/));
      await user.type(form.getByLabelText(/Rollout percentage/), '25');
      await user.type(form.getByLabelText(/Allowlist/), UID.toUpperCase());
      await user.click(form.getByLabelText(/Server-only/));
      await user.click(form.getByRole('button', { name: 'Save' }));
      expect(api.upsertFeatureFlag).toHaveBeenCalledWith({
        ...FIELDS,
        owner: 'identity',
        removeBy: Date.UTC(2027, 0, 1),
        isPublic: false,
        rolloutPercent: 25,
        allowlist: [UID],
      });
    });

    it('closes the form after a save', async () => {
      const form = await openEditor();
      await user.click(form.getByRole('button', { name: 'Save' }));
      expect(
        screen.queryByRole('form', { name: 'Edit new-checkout' })
      ).not.toBeInTheDocument();
    });

    it('keeps the form open when the save fails', async () => {
      api.upsertFeatureFlag.mockRejectedValue(new Error('allowlist entry'));
      const form = await openEditor();
      await user.click(form.getByRole('button', { name: 'Save' }));
      expect(
        screen.getByRole('form', { name: 'Edit new-checkout' })
      ).toBeInTheDocument();
    });

    it('closes the form without a save on cancel', async () => {
      const form = await openEditor();
      await user.click(form.getByRole('button', { name: 'Cancel' }));
      expect(api.upsertFeatureFlag).not.toHaveBeenCalled();
    });
  });

  describe('history', () => {
    const entry = (
      overrides: Partial<FeatureFlagHistoryDto>
    ): FeatureFlagHistoryDto => ({
      id: 1,
      name: 'new-checkout',
      action: 'update',
      before: FIELDS,
      after: { ...FIELDS, enabled: true },
      changedAt: MOCK_NOW,
      changedBy: ADMIN,
      ...overrides,
    });

    async function openHistory() {
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'History of new-checkout' })
      );
    }

    async function historyItem() {
      const history = await screen.findByRole('list', {
        name: 'History of new-checkout',
      });
      return within(history).getByRole('listitem');
    }

    it('requests the history of the flag', async () => {
      await openHistory();
      expect(api.getFeatureFlagHistory).toHaveBeenCalledWith('new-checkout');
    });

    it('shows who changed which field', async () => {
      api.getFeatureFlagHistory.mockResolvedValue([entry({})]);
      await openHistory();
      expect(await historyItem()).toHaveTextContent(
        `${ADMIN}: State: OFF → ON`
      );
    });

    it.each([
      { action: 'create' as const, before: null, text: 'Created' },
      { action: 'delete' as const, after: null, text: 'Deleted' },
    ])('shows a $action entry as "$text"', async ({ text, ...fields }) => {
      api.getFeatureFlagHistory.mockResolvedValue([entry(fields)]);
      await openHistory();
      expect(await historyItem()).toHaveTextContent(`${ADMIN}: ${text}`);
    });

    it('shows a message when there are no changes', async () => {
      await openHistory();
      expect(
        await screen.findByText('No recorded changes.')
      ).toBeInTheDocument();
    });

    it('shows an error when the history fails to load', async () => {
      api.getFeatureFlagHistory.mockRejectedValue(new Error('500'));
      await openHistory();
      expect(
        await screen.findByText('Failed to load the history.')
      ).toBeInTheDocument();
    });
  });

  describe('delete', () => {
    it('deletes the flag after confirmation', async () => {
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Delete new-checkout' })
      );
      expect(api.deleteFeatureFlag).toHaveBeenCalledWith('new-checkout');
    });

    it('does not delete when the confirmation is declined', async () => {
      confirmSpy.mockReturnValue(false);
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Delete new-checkout' })
      );
      expect(api.deleteFeatureFlag).not.toHaveBeenCalled();
    });

    it('shows an error when the delete fails', async () => {
      api.deleteFeatureFlag.mockRejectedValue(new Error('500'));
      render(<PageFeatureFlags />);
      await user.click(
        await screen.findByRole('button', { name: 'Delete new-checkout' })
      );
      expect(alertSpy).toHaveBeenCalledWith('Failed to delete "new-checkout".');
    });
  });
});
