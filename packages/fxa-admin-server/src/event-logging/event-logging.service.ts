/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Injectable } from '@nestjs/common';
import { MozLoggerService } from '@fxa/shared/mozlog';

/** Known event names */
export enum EventNames {
  ClearBounces = 'clear-bounces',
  UnverifyEmail = 'unverify-email',
  DisableLogin = 'disable-login',
  AccountSearch = 'account-search',
  EditLocale = 'edit-locale',
  UnsubscribeFromMailingLists = 'unsubscribe-from-mailing-lists',
  Remove2FA = 'remove-2fa',
  DeleteRecoveryPhone = 'delete-recovery-phone',
  DeleteAccounts = 'delete-accounts',
  ResetAccounts = 'reset-accounts',
  DisableAccounts = 'disable-accounts',
  RemovePasskeys = 'remove-passkeys',
  RemovePasskeyWrap = 'remove-passkey-wrap',
  SetRiskBandOverride = 'set-risk-band-override',
  RemoveRiskBandOverride = 'remove-risk-band-override',
}

/**
 * Handles logging of pertinent events.
 */
@Injectable()
export class EventLoggingService {
  private readonly logType = 'admin-panel-events';

  /**
   * Creates new event logger
   * @param log
   */
  constructor(private readonly log: MozLoggerService) {}

  /**
   * Logs an event occurrence
   * @param eventName - A known event name
   */
  public onEvent(eventName: Exclude<EventNames, EventNames.AccountSearch>) {
    this.log.info(this.logType, {
      event: eventName,
    });
  }

  /**
   * Records an AccountSearch event and indicates if the query was the result of an autocompletion.
   * @param autocompleted
   */
  public onAccountSearch(
    searchType: 'email' | 'uid' | 'phoneNumber',
    autoCompleted: boolean
  ) {
    this.log.info(this.logType, {
      event: EventNames.AccountSearch,
      'search-type': searchType,
      'auto-completed': autoCompleted,
    });
  }
}
