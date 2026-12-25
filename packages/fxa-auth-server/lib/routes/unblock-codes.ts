/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import UNBLOCK_CODES_DOCS from '../../docs/swagger/unblock-codes-api';

import validators = require('./validators');
import { zodValidator } from './utils/zod';
import {
  rejectUnblockCodeRequestSchema,
  sendUnblockCodeRequestSchema,
  unblockCode,
  unblockCodeResponseSchema,
} from '@fxa/accounts/dto';
import { Container } from 'typedi';
import { FxaMailer } from '../senders/fxa-mailer';
import { FxaMailerFormat } from '../senders/fxa-mailer-format';

export = (log, db, mailer, config, customs) => {
  const unblockCodeLen = (config && config.codeLength) || 0;
  const fxaMailer = Container.get(FxaMailer);
  const unblockResponse = zodValidator(unblockCodeResponseSchema);

  return [
    {
      method: 'POST',
      path: '/account/login/send_unblock_code',
      options: {
        ...UNBLOCK_CODES_DOCS.ACCOUNT_LOGIN_SEND_UNBLOCK_CODE_POST,
        validate: {
          payload: zodValidator(
            sendUnblockCodeRequestSchema.extend({ email: validators.zodEmail })
          ),
        },
        response: {
          schema: unblockResponse,
        },
      },
      handler: async function (request) {
        log.begin('Account.SendUnblockCode', request);

        const { email } = request.payload;

        request.validateMetricsContext();

        await customs.check(request, email, 'sendUnblockCode');

        const emailRecord = await db.accountRecord(email);
        const { uid } = emailRecord;

        const unblockCode = await db.createUnblockCode(uid);

        await fxaMailer.sendUnblockCodeEmail({
          ...FxaMailerFormat.account(emailRecord),
          ...(await FxaMailerFormat.metricsContext(request)),
          ...FxaMailerFormat.localTime(request),
          ...FxaMailerFormat.location(request),
          ...FxaMailerFormat.device(request),
          ...FxaMailerFormat.sync(false),
          unblockCode,
        });

        await request.emitMetricsEvent('account.login.sentUnblockCode');

        return {};
      },
    },
    {
      method: 'POST',
      path: '/account/login/reject_unblock_code',
      options: {
        ...UNBLOCK_CODES_DOCS.ACCOUNT_LOGIN_REJECT_UNBLOCK_CODE_POST,
        validate: {
          payload: zodValidator(
            rejectUnblockCodeRequestSchema.extend({
              unblockCode: unblockCode.length(unblockCodeLen),
            })
          ),
        },
        response: {
          schema: unblockResponse,
        },
      },
      handler: async function (request) {
        log.begin('Account.RejectUnblockCode', request);

        const uid = request.payload.uid;
        const code = request.payload.unblockCode.toUpperCase();

        await db.consumeUnblockCode(uid, code);
        log.info('account.login.rejectedUnblockCode', {
          uid,
          unblockCode: code,
        });
        return {};
      },
    },
  ];
};
