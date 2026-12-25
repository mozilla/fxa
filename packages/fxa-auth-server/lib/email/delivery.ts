/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import utils = require('./utils/helpers');
import { requestForGlean } from '../inactive-accounts';

export = function (log, glean) {
  return function start(deliveryQueue) {
    async function handleDelivery(message) {
      utils.logErrorIfHeadersAreWeirdOrMissing(log, message, 'delivery');

      let recipients: string[] = [];
      if (message.delivery && message.notificationType === 'Delivery') {
        recipients = message.delivery.recipients;
      }

      // SES can now send custom headers if enabled on topic.
      // Headers are stored as an array of name/value pairs.
      // Log the `X-Template-Name` header to help track the email template that delivered.
      // Ref: http://docs.aws.amazon.com/ses/latest/DeveloperGuide/notification-contents.html
      const templateName = utils.getHeaderValue('X-Template-Name', message);

      const uid = utils.getHeaderValue('X-Uid', message);

      for (const recipient of recipients) {
        const email = recipient;
        const emailDomain = utils.getAnonymizedEmailDomain(email);
        const logData: Record<string, any> = {
          email: email,
          domain: emailDomain,
          processingTimeMillis: message.delivery.processingTimeMillis,
        };

        // Template name corresponds directly with the email template that was used
        if (templateName) {
          logData.template = templateName;
        }

        // Log the delivery flowEvent and emailEvent metrics if available
        utils.logFlowEventFromMessage(log, message, 'delivered');
        utils.logEmailEventFromMessage(log, message, 'delivered', emailDomain);
        utils.logAccountEventFromMessage(message, 'emailDelivered');
        glean.emailDelivery.success(requestForGlean, {
          uid,
          reason: templateName,
        });

        log.info('handleDelivery', logData);
      }
      // We always delete the message, even if handling some addrs failed.
      message.del();
    }

    deliveryQueue.on('data', handleDelivery);
    deliveryQueue.start();

    return {
      deliveryQueue: deliveryQueue,
      handleDelivery: handleDelivery,
    };
  };
};
