/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SQS } from '@aws-sdk/client-sqs';

export = function (logger: Pick<Console, 'error'>) {
  function SQSSender(this: any, region: string, queueURL: string) {
    if (region === '' || queueURL === '') {
      logger.error(
        'SQSSender.send',
        'No SQS region or queueURL provided, SQS features will be disabled'
      );
      return;
    }
    this.sqs = new SQS({
      region: region,
    });
    this.queueUrl = queueURL;
  }

  SQSSender.prototype.send = function (body: unknown) {
    if (!this.sqs) {
      return;
    }
    return new Promise(
      function (
        this: any,
        resolve: (data: unknown) => void,
        reject: (err: Error) => void
      ) {
        var params = {
          MessageBody: JSON.stringify({ Message: JSON.stringify(body) }),
          QueueUrl: this.queueUrl,
        };
        this.sqs.sendMessage(
          params,
          function (err: Error | null, data: unknown) {
            err ? reject(err) : resolve(data);
          }
        );
      }.bind(this)
    ).catch(function (err) {
      logger.error('SQSSender.send', { op: 'send', body: body, err: err });
    });
  };

  return SQSSender as typeof SQSSender &
    (new (region: string, queueURL: string) => any);
};
