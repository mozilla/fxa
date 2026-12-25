/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SQS, type Message } from '@aws-sdk/client-sqs';

import { inherits } from 'util';
import { EventEmitter } from 'events';

function Sink(this: any, region: string, url: string) {
  this.sqs = new SQS({
    region: region,
  });
  this.url = url;
  this.errTimer = null;
  this.onMessageReceived = messageReceived.bind(this);
  this.onMessageDeleted = messageDeleted.bind(this);
  EventEmitter.call(this);
}
inherits(Sink, EventEmitter);

function messageDeleted(this: any, err: Error | null) {
  if (err) {
    this.emit('error', err);
  }
}

function deleteMessage(this: any, message: Message) {
  this.sqs.deleteMessage(
    {
      QueueUrl: this.url,
      ReceiptHandle: message.ReceiptHandle,
    },
    this.onMessageDeleted
  );
}

function messageReceived(
  this: any,
  err: Error | null,
  data: { Messages?: any[] }
) {
  if (err) {
    return this.errorReceived(err);
  }
  data.Messages = data.Messages || [];
  for (let i = 0; i < data.Messages.length; i++) {
    const msg = data.Messages[i];
    const deleteFromQueue = deleteMessage.bind(this, msg);
    try {
      const body = JSON.parse(msg.Body);
      const message = JSON.parse(body.Message);
      message.del = deleteFromQueue;
      this.emit('data', message);
    } catch (e) {
      this.emit('error', e);
      deleteFromQueue();
    }
  }
  this.fetch();
}

Sink.prototype.errorReceived = function (err: Error) {
  clearTimeout(this.errTimer);
  this.errTimer = setTimeout(this.fetch.bind(this), 2000);
  this.emit('error', err);
};

Sink.prototype.fetch = function () {
  this.sqs.receiveMessage(
    {
      QueueUrl: this.url,
      AttributeNames: [],
      MaxNumberOfMessages: 10,
      WaitTimeSeconds: 20,
    },
    this.onMessageReceived
  );
};

export = Sink as typeof Sink & (new (region: string, url: string) => any);
