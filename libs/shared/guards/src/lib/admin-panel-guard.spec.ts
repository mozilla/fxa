/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import {
  AdminPanelFeature,
  AdminPanelGroup,
  AdminPanelGuard,
  getGroupsByEnv,
  PermissionLevel,
} from './admin-panel-guard';
import { expect } from 'chai';
import { GuardEnv } from './guard';

describe('support agents', () => {
  describe('Admin Panel Guard', () => {
    const guard = new AdminPanelGuard();
    const stageGuard = new AdminPanelGuard(GuardEnv.Stage);
    const prodGuard = new AdminPanelGuard(GuardEnv.Prod);

    type GuardCase = [
      keyof typeof AdminPanelFeature,
      keyof typeof AdminPanelGroup,
    ];

    describe('any env', () => {
      it('allows DisableAccount for AdminProd', () => {
        expect(
          guard.allow(
            AdminPanelFeature.DisableAccount,
            AdminPanelGroup.AdminProd
          )
        ).true;
      });

      it.each<GuardCase>([
        ['DisableAccount', 'SupportAgentStage'],
        ['DeleteRecoveryPhone', 'SupportAgentStage'],
        ['RemovePasskeys', 'SupportAgentStage'],
        ['RemovePasskeyWrap', 'SupportAgentStage'],
      ])('denies %s for %s', (feature, group) => {
        expect(guard.allow(AdminPanelFeature[feature], AdminPanelGroup[group]))
          .false;
      });
    });

    describe('stage', () => {
      it.each<GuardCase>([
        ['DisableAccount', 'AdminStage'],
        ['RelyingParties', 'SupportAgentStage'],
        ['UpdateRelyingParty', 'AdminStage'],
        ['CreateRelyingParty', 'AdminStage'],
        ['DeleteRelyingParty', 'AdminStage'],
        ['DeleteAccount', 'DsarStage'],
        ['AccountDelete', 'DsarStage'],
        ['AccountSearch', 'DsarStage'],
        ['AccountSearch', 'ReadOnlyStage'],
        ['DeleteRecoveryPhone', 'AdminStage'],
        ['Remove2FA', 'SupportAgentStage'],
        ['RemovePasskeys', 'AdminStage'],
      ])('allows %s for %s', (feature, group) => {
        expect(
          stageGuard.allow(AdminPanelFeature[feature], AdminPanelGroup[group])
        ).true;
      });
    });

    describe('prod', () => {
      it.each<GuardCase>([
        ['DisableAccount', 'AdminProd'],
        ['RelyingParties', 'SupportAgentProd'],
        ['BulkDisableAccounts', 'AdminProd'],
        ['CreateRelyingParty', 'AdminProd'],
        ['UpdateRelyingParty', 'AdminProd'],
        ['DeleteRelyingParty', 'AdminProd'],
        ['DeleteAccount', 'DsarProd'],
        ['AccountDelete', 'DsarProd'],
        ['AccountSearch', 'DsarProd'],
        ['AccountSearch', 'ReadOnlyProd'],
        ['Remove2FA', 'SupportAgentProd'],
        ['RemovePasskeys', 'AdminProd'],
        ['RemovePasskeyWrap', 'AdminProd'],
        ['ViewRiskBand', 'SupportAgentProd'],
        ['OverrideRiskBand', 'SupportAgentProd'],
      ])('allows %s for %s', (feature, group) => {
        expect(
          prodGuard.allow(AdminPanelFeature[feature], AdminPanelGroup[group])
        ).true;
      });

      it.each<GuardCase>([
        ['BulkDisableAccounts', 'SupportAgentProd'],
        ['ViewRiskBand', 'ReadOnlyProd'],
        ['OverrideRiskBand', 'ReadOnlyProd'],
      ])('denies %s for %s', (feature, group) => {
        expect(
          prodGuard.allow(AdminPanelFeature[feature], AdminPanelGroup[group])
        ).false;
      });
    });

    it('looks up group', () => {
      expect(guard.getGroup(AdminPanelGroup.AdminProd)).deep.equal({
        name: 'Admin',
        header: 'vpn_fxa_admin_panel_prod',
        level: PermissionLevel.Admin,
        env: GuardEnv.Prod,
      });
      expect(guard.getGroup(AdminPanelGroup.AdminStage)).deep.equal({
        name: 'Admin',
        header: 'vpn_fxa_admin_panel_stage',
        level: PermissionLevel.Admin,
        env: GuardEnv.Stage,
      });
      expect(guard.getGroup(AdminPanelGroup.SupportAgentProd)).deep.equal({
        name: 'Support',
        header: 'vpn_fxa_supportagent_prod',
        level: PermissionLevel.Support,
        env: GuardEnv.Prod,
      });
      expect(guard.getGroup(AdminPanelGroup.SupportAgentStage)).deep.equal({
        name: 'Support',
        header: 'vpn_fxa_supportagent_stage',
        level: PermissionLevel.Support,
        env: GuardEnv.Stage,
      });
    });

    it('looks up best group', () => {
      expect(
        guard.getBestGroup(
          `${AdminPanelGroup.AdminProd},${AdminPanelGroup.AdminStage},${AdminPanelGroup.SupportAgentProd},${AdminPanelGroup.None}`
        )
      ).deep.equal(
        guard.getGroup(AdminPanelGroup.AdminProd),
        'production group should take precedence'
      );

      expect(
        guard.getBestGroup(
          `${AdminPanelGroup.AdminStage},${AdminPanelGroup.SupportAgentProd},${AdminPanelGroup.AdminProd},${AdminPanelGroup.None}`
        )
      ).deep.equal(
        guard.getGroup(AdminPanelGroup.AdminProd),
        'production group should take precedence, order should not matter'
      );

      expect(
        stageGuard.getBestGroup(
          `${AdminPanelGroup.AdminProd},${AdminPanelGroup.SupportAgentStage}`
        )
      ).deep.equal(
        guard.getGroup(AdminPanelGroup.SupportAgentStage),
        'only stage groups should be considered'
      );

      expect(
        stageGuard.getBestGroup(
          `${AdminPanelGroup.AdminStage},${AdminPanelGroup.AdminProd}`
        )
      ).deep.equal(
        guard.getGroup(AdminPanelGroup.AdminStage),
        'only stage groups should be considered'
      );

      expect(
        prodGuard.getBestGroup(
          `${AdminPanelGroup.AdminStage},${AdminPanelGroup.AdminProd}`
        )
      ).deep.equal(
        guard.getGroup(AdminPanelGroup.AdminProd),
        'only production groups should be considered'
      );

      expect(
        guard.getBestGroup(
          `test1, ${AdminPanelGroup.SupportAgentProd}, test2 , ${AdminPanelGroup.AdminProd}, test3`
        )
      ).deep.equal(
        guard.getGroup(AdminPanelGroup.AdminProd),
        'irrelevant and whitespace groups should have no effect'
      );
    });

    it('gets feature', () => {
      expect(guard.getFeature(AdminPanelFeature.AccountSearch)).deep.equal({
        name: 'Lookup Account By Email/UID',
        level: PermissionLevel.ReadOnly,
      });
    });

    it('gets groups', () => {
      const groups = getGroupsByEnv();
      expect(groups[AdminPanelGroup.AdminProd]).to.exist;
      expect(groups[AdminPanelGroup.SupportAgentProd]).to.exist;
      expect(groups[AdminPanelGroup.AdminStage]).to.exist;
      expect(groups[AdminPanelGroup.SupportAgentStage]).to.exist;
      expect(groups[AdminPanelGroup.DsarProd]).to.exist;
      expect(groups[AdminPanelGroup.DsarStage]).to.exist;
      expect(groups[AdminPanelGroup.ReadOnlyProd]).to.exist;
      expect(groups[AdminPanelGroup.ReadOnlyStage]).to.exist;
      expect(groups[AdminPanelGroup.None]).to.exist;
    });

    it('throws on invalid group', () => {
      expect(() => stageGuard.getGroup(AdminPanelGroup.AdminProd)).throws(
        `Unknown group ${AdminPanelGroup.AdminProd}`
      );
      expect(() =>
        stageGuard.allow(
          AdminPanelFeature.DisableAccount,
          AdminPanelGroup.AdminProd
        )
      ).throws(`Unknown group ${AdminPanelGroup.AdminProd}`);
      expect(() => prodGuard.getGroup(AdminPanelGroup.AdminStage)).throws(
        `Unknown group ${AdminPanelGroup.AdminStage}`
      );
      expect(() =>
        prodGuard.allow(
          AdminPanelFeature.DisableAccount,
          AdminPanelGroup.AdminStage
        )
      ).throws(`Unknown group ${AdminPanelGroup.AdminStage}`);
    });

    it('allows read-only groups to view Relay account details', () => {
      expect(
        prodGuard.allow(
          AdminPanelFeature.RelayAccountDetails,
          AdminPanelGroup.ReadOnlyProd
        )
      ).true;
    });

    it('denies unknown groups Relay account details', () => {
      expect(
        prodGuard.allow(
          AdminPanelFeature.RelayAccountDetails,
          AdminPanelGroup.None
        )
      ).false;
    });
  });
});
