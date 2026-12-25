/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SQS } from '@aws-sdk/client-sqs';

import { inherits } from 'util';
import { EventEmitter } from 'events';

function Sink(this: any, region, url) {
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

function messageDeleted(this: any, err) {
  if (err) {
    this.emit('error', err);
  }
}

function deleteMessage(this: any, message) {
  this.sqs.deleteMessage(
    {
      QueueUrl: this.url,
      ReceiptHandle: message.ReceiptHandle,
    },
    this.onMessageDeleted
  );
}

function messageReceived(this: any, err, data) {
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

Sink.prototype.errorReceived = function (err) {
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

export = Sink;
