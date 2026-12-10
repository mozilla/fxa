/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import Container from 'typedi';
import { createMock } from '@golevelup/ts-jest';
import { AccountEventsManager } from '../../account-events';
import { AuthLogger } from '../../types';

const emailHelpers = require('./helpers');

describe('email utils helpers', () => {
  describe('getHeaderValue', () => {
    it('works with message.mail.headers', () => {
      const message = {
        mail: {
          headers: [
            {
              name: 'content-language',
              value: 'en-US',
            },
          ],
        },
      };

      const value = emailHelpers.getHeaderValue('Content-Language', message);
      expect(value).toBe(message.mail.headers[0].value);
    });

    it('works with message.headers', () => {
      const message = {
        headers: [
          {
            name: 'content-language',
            value: 'ru',
          },
        ],
      };

      const value = emailHelpers.getHeaderValue('Content-Language', message);
      expect(value).toBe(message.headers[0].value);
    });
  });

  describe('logEmailEventSent', () => {
    it('should check headers case-insensitively', () => {
      const log = createMock<AuthLogger>();
      const message = {
        email: 'user@example.domain',
        template: 'verifyEmail',
        headers: {
          'cOnTeNt-LaNgUaGe': 'ru',
        },
      };
      emailHelpers.logEmailEventSent(log, message);
      expect(log.info).toHaveBeenCalledTimes(1);
      expect(log.info).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ locale: 'ru' })
      );
    });

    it('should log an event per CC email', () => {
      const log = createMock<AuthLogger>();
      const message = {
        email: 'user@example.domain',
        ccEmails: ['noreply@gmail.com', 'noreply@yahoo.com'],
        template: 'verifyEmail',
      };
      emailHelpers.logEmailEventSent(log, message);
      expect(log.info).toHaveBeenCalledTimes(3);
      expect(log.info).toHaveBeenNthCalledWith(
        1,
        expect.anything(),
        expect.objectContaining({ domain: 'other' })
      );
      expect(log.info).toHaveBeenNthCalledWith(
        2,
        expect.anything(),
        expect.objectContaining({ domain: 'gmail.com' })
      );
      expect(log.info).toHaveBeenNthCalledWith(
        3,
        expect.anything(),
        expect.objectContaining({ domain: 'yahoo.com' })
      );
    });
  });

  describe('logErrorIfHeadersAreWeirdOrMissing', () => {
    let log: any;

    beforeEach(() => {
      log = createMock<AuthLogger>();
    });

    it('logs an error if message.mail is missing', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(log, {}, 'wibble');
      expect(log.error).toHaveBeenCalledTimes(1);
      expect(log.error).toHaveBeenCalledWith('emailHeaders.missing', {
        origin: 'wibble',
      });
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('logs an error if message.mail.headers is missing', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(
        log,
        { mail: {} },
        'blee'
      );
      expect(log.error).toHaveBeenCalledTimes(1);
      expect(log.error).toHaveBeenCalledWith('emailHeaders.missing', {
        origin: 'blee',
      });
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('does not log an error/warning if message.mail.headers is object and deviceId is set', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(log, {
        mail: {
          headers: {
            'X-Device-Id': 'foo',
          },
        },
      });
      expect(log.error).toHaveBeenCalledTimes(0);
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('does not log an error/warning if message.mail.headers is object and deviceId is set (lowercase)', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(log, {
        mail: {
          headers: {
            'x-device-id': 'bar',
          },
        },
      });
      expect(log.error).toHaveBeenCalledTimes(0);
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('does not log an error/warning if message.mail.headers is object and uid is set', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(log, {
        mail: {
          headers: {
            'X-Uid': 'foo',
          },
        },
      });
      expect(log.error).toHaveBeenCalledTimes(0);
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('does not log an error/warning if message.mail.headers is object and uid is set (lowercase)', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(log, {
        mail: {
          headers: {
            'x-uid': 'bar',
          },
        },
      });
      expect(log.error).toHaveBeenCalledTimes(0);
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('logs a warning if message.mail.headers is object and deviceId and uid are missing', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(
        log,
        {
          mail: {
            headers: {
              'X-Template-Name': 'foo',
              'X-Xxx': 'bar',
              'X-Yyy': 'baz',
              'X-Zzz': 'qux',
            },
          },
        },
        'wibble'
      );
      expect(log.error).toHaveBeenCalledTimes(0);
      expect(log.warn).toHaveBeenCalledTimes(1);
      expect(log.warn).toHaveBeenCalledWith('emailHeaders.keys', {
        keys: 'X-Template-Name,X-Xxx,X-Yyy,X-Zzz',
        template: 'foo',
        origin: 'wibble',
      });
    });

    it('logs a warning if message.headers is object and deviceId and uid are missing', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(
        log,
        {
          headers: {
            'x-template-name': 'wibble',
          },
        },
        'blee'
      );
      expect(log.error).toHaveBeenCalledTimes(0);
      expect(log.warn).toHaveBeenCalledTimes(1);
      expect(log.warn).toHaveBeenCalledWith('emailHeaders.keys', {
        keys: 'x-template-name',
        template: 'wibble',
        origin: 'blee',
      });
    });

    it('logs an error if message.mail.headers is non-object', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(
        log,
        { mail: { headers: 'foo' } },
        'wibble'
      );
      expect(log.error).toHaveBeenCalledTimes(1);
      expect(log.error).toHaveBeenCalledWith('emailHeaders.weird', {
        type: 'string',
        origin: 'wibble',
      });
      expect(log.warn).toHaveBeenCalledTimes(0);
    });

    it('logs an error if message.headers is non-object', () => {
      emailHelpers.logErrorIfHeadersAreWeirdOrMissing(
        log,
        { mail: {}, headers: 42 },
        'wibble'
      );
      expect(log.error).toHaveBeenCalledTimes(1);
      expect(log.error).toHaveBeenCalledWith('emailHeaders.weird', {
        type: 'number',
        origin: 'wibble',
      });
      expect(log.warn).toHaveBeenCalledTimes(0);
    });
  });

  describe('logAccountEventFromMessage', () => {
    let mockAccountEventsManager: any;
    beforeEach(() => {
      mockAccountEventsManager = {
        recordEmailEvent: jest.fn(),
        recordSecurityEvent: jest.fn().mockResolvedValue({}),
      };
      Container.set(AccountEventsManager, mockAccountEventsManager);
    });

    afterEach(() => {
      Container.reset();
    });

    it('should call account events manager from valid message', () => {
      emailHelpers.logAccountEventFromMessage(
        {
          headers: [
            { name: 'X-Template-Name', value: 'recovery' },
            { name: 'X-Flow-Id', value: 'flowId' },
            { name: 'X-Uid', value: 'uid' },
            { name: 'X-Service-Id', value: 'service' },
          ],
        },
        'emailBounced'
      );
      expect(mockAccountEventsManager.recordEmailEvent).toHaveBeenCalledTimes(
        1
      );
      expect(mockAccountEventsManager.recordEmailEvent).toHaveBeenCalledWith(
        'uid',
        {
          template: 'recovery',
          flowId: 'flowId',
          service: 'service',
        },
        'emailBounced'
      );
    });

    it('ignores if no uid', () => {
      emailHelpers.logAccountEventFromMessage(
        {
          headers: [
            { name: 'X-Template-Name', value: 'recovery' },
            { name: 'X-Flow-Id', value: 'flowId' },
            { name: 'X-Service-Id', value: 'service' },
          ],
        },
        'emailBounced'
      );
      expect(mockAccountEventsManager.recordEmailEvent).not.toHaveBeenCalled();
    });

    it('not called if firestore disable', () => {
      Container.remove(AccountEventsManager);
      emailHelpers.logAccountEventFromMessage(
        {
          headers: [
            { name: 'X-Template-Name', value: 'recovery' },
            { name: 'X-Flow-Id', value: 'flowId' },
            { name: 'X-Uid', value: 'uid' },
            { name: 'X-Service-Id', value: 'service' },
          ],
        },
        'emailBounced'
      );
      expect(mockAccountEventsManager.recordEmailEvent).not.toHaveBeenCalled();
    });
  });
});
