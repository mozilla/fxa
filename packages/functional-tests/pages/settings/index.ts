/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { expect, Page } from '@playwright/test';
import {
  AvatarRow,
  ConnectedServicesRow,
  DataCollectionRow,
  DisplayNameRow,
  PasskeyRow,
  PasswordRow,
  PrimaryEmailRow,
  RecoveryKeyRow,
  SecondaryEmailRow,
  TotpRow,
  UnitRow,
} from './components/unitRow';
import { SettingsLayout } from './layout';

export class SettingsPage extends SettingsLayout {
  readonly path = 'settings';
  private rows = new Map<string, UnitRow>();

  private lazyRow<T extends UnitRow>(
    id: string,
    RowType: { new (page: Page, id: string): T }
  ): T {
    if (!this.rows.has(id)) {
      this.rows.set(id, new RowType(this.page, id));
    }
    return this.rows.get(id) as T;
  }

  get avatar() {
    return this.lazyRow('avatar', AvatarRow);
  }

  get displayName() {
    return this.lazyRow('display-name', DisplayNameRow);
  }

  get password() {
    return this.lazyRow('password', PasswordRow);
  }

  get primaryEmail() {
    return this.lazyRow('primary-email', PrimaryEmailRow);
  }

  get errorLoadingApp() {
    return this.page.getByTestId('error-loading-app');
  }

  get paidSubscriptionsLink() {
    return this.page.getByRole('link', { name: /^Paid Subscriptions/ });
  }

  // Connected Services "Connect a device" CTA; the promo CTA shares its name.
  get connectDeviceButton() {
    return this.page.locator(
      '[data-glean-id="account_pref_connect_device_submit"]'
    );
  }

  get secondaryEmail() {
    return this.lazyRow('secondary-email', SecondaryEmailRow);
  }

  get recoveryKey() {
    return this.lazyRow('recovery-key', RecoveryKeyRow);
  }

  get totp() {
    return this.lazyRow('two-step', TotpRow);
  }

  get passkey() {
    return this.lazyRow('passkey', PasskeyRow);
  }

  get connectedServiceName() {
    return this.page.getByTestId('service-name');
  }

  get connectedServices() {
    return this.lazyRow('connected-services', ConnectedServicesRow);
  }

  get dataCollection() {
    return this.lazyRow('data-collection', DataCollectionRow);
  }

  get linkedAccounts() {
    return this.page.getByTestId('settings-linked-accounts');
  }

  unlinkButton(providerId: number) {
    return this.page.getByTestId(`linked-account-unlink-${providerId}`);
  }

  get unlinkModalHeading() {
    return this.page.getByTestId('linked-account-modal-header');
  }

  get deleteAccountButton() {
    return this.page.getByTestId('settings-delete-account');
  }

  get deleteSyncDataButton() {
    return this.page.getByTestId('synced-data-unit-row-route');
  }

  async disconnectSync(creds: { uid: string }) {
    await this.goto();
    const services = await this.connectedServices.services();
    const sync = services.find((s) => s.name.includes(' on '));

    await sync?.signout();
    await this.page
      .locator('text=Rather not say >> input[name="reason"]')
      .click();
    await this.modalConfirmButton.click();

    await this.page.evaluate((uid) => {
      window.dispatchEvent(
        new CustomEvent('WebChannelMessageToChrome', {
          detail: JSON.stringify({
            id: 'account_updates',
            message: {
              command: 'fxaccounts:logout',
              data: { uid },
            },
          }),
        })
      );
    }, creds.uid);
  }

  /**
   * Removes 2FA from the account by clicking the 'disable' button on the 2FA row.
   * If omitted, the credentials must be passed to 2FA setup so that accountDestroy
   * has access to the secret.
   */
  async disconnectTotp() {
    await this.totp.disableButton.click();

    // Obtain the MFA JWT if necessary
    if (await this.isMfaGuardVisible()) {
      const email = await this.primaryEmail.status.textContent();
      if (!email) {
        throw new Error('Could not determine primary email!');
      }
      await this.confirmMfaGuard(email);
    }

    await this.modalConfirmButton.click();

    await expect(this.settingsHeading).toBeVisible();
    await expect(this.alertBar).toHaveText('Two-step authentication disabled');
    await expect(this.totp.status).toHaveText('Disabled');
  }

  /**
   * Drives the passkey-deletion flow: clicks the delete icon, satisfies the
   * MFA guard if it is presented (the JWT cache may already cover the
   * `passkey` scope from a prior add/delete in the same session), and
   * confirms the deletion modal. Callers are responsible for asserting the
   * resulting state (alert bar, row status, etc.) in their test steps.
   */
  async deletePasskey(email: string) {
    await this.passkey.deleteButton.click();
    await this.confirmMfaGuardIfVisible(email);

    await expect(this.passkey.deleteModalHeading).toBeVisible();
    await this.passkey.confirmDeleteButton.click();
  }

  /**
   * The MFA guard modal's heading. Use to assert the protected modal is (or is
   * not) displayed; the locator auto-waits when passed to `expect`.
   */
  get mfaGuardHeading() {
    return this.page.getByRole('heading', { name: 'Enter confirmation code' });
  }

  /**
   * Indicates that the MFA guard's modal dialog is currently displayed.
   * @returns true if the MFA modal is open
   */
  async isMfaGuardVisible() {
    return await this.mfaGuardHeading.isVisible();
  }

  /**
   * Confirms the MFA modal (MfaGuard) by retrieving the code from the inbox
   * and submitting it. Use when an action triggers the protected modal.
   *
   * @param email - The account email address to fetch the MFA code for.
   */
  async confirmMfaGuard(email: string) {
    const code =
      await this.target.emailClient.getVerifyAccountChangeCode(email);
    await this.mfaGuardHeading.waitFor();
    await this.page
      .getByRole('textbox', { name: 'Enter 6-digit code' })
      .fill(code);
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }

  /**
   * Confirms the MFA guard only if the modal is currently displayed. Safe to
   * call when the cached JWT already satisfies the guard and no modal appears.
   */
  async confirmMfaGuardIfVisible(email: string) {
    // The modal only mounts once its OTP request resolves, so a bare
    // isVisible() can read false while the guard is still on its way and skip
    // it. Wait briefly; still absent means the cached JWT covered the scope.
    const gated = await this.mfaGuardHeading
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);
    if (gated) {
      await this.confirmMfaGuard(email);
    }
  }
}
