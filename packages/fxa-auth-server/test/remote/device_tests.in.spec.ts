/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import crypto from 'crypto';
import { getSharedTestServer, TestServerInstance } from '../support/helpers/test-server';

const Client = require('../client')();
const mocks = require('../mocks');
const tokens = require('../../lib/tokens')({ trace: function () {} });

let server: TestServerInstance;

beforeAll(async () => {
  server = await getSharedTestServer();
}, 120000);

afterAll(async () => {
  await server.stop();
});

const testVersions = [
  { version: '', tag: '' },
  { version: 'V2', tag: 'V2' },
];

describe.each(testVersions)(
  '#integration$tag - remote device',
  ({ version, tag }) => {
    const testOptions = { version };

    it('device registration after account creation', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device \ud83c\udf53\ud83d\udd25\u5728\ud834\udf06',
        type: 'mobile',
        availableCommands: { foo: 'bar' },
        pushCallback: '',
        pushPublicKey: '',
        pushAuthKey: '',
      };

      let devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.createdAt).toBeGreaterThan(0);
      expect(device.name).toBe(deviceInfo.name);
      expect(device.type).toBe(deviceInfo.type);
      expect(device.availableCommands).toEqual(deviceInfo.availableCommands);
      expect(device.pushCallback).toBe(deviceInfo.pushCallback);
      expect(device.pushPublicKey).toBe(deviceInfo.pushPublicKey);
      expect(device.pushAuthKey).toBe(deviceInfo.pushAuthKey);
      expect(device.pushEndpointExpired).toBe(false);

      devices = await client.devices();
      expect(devices.length).toBe(1);
      expect(devices[0].name).toBe(deviceInfo.name);
      expect(devices[0].type).toBe(deviceInfo.type);
      expect(devices[0].availableCommands).toEqual(deviceInfo.availableCommands);
      expect(devices[0].pushCallback).toBe('');
      expect(devices[0].pushPublicKey).toBe('');
      expect(devices[0].pushAuthKey).toBe('');
      expect(devices[0].pushEndpointExpired).toBeFalsy();
    });

    it('device registration without optional parameters', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device',
        type: 'mobile',
      };

      let devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.createdAt).toBeGreaterThan(0);
      expect(device.name).toBe(deviceInfo.name);
      expect(device.type).toBe(deviceInfo.type);
      expect(device.pushCallback == null).toBe(true);
      expect(device.pushPublicKey == null).toBe(true);
      expect(device.pushAuthKey == null).toBe(true);
      expect(device.pushEndpointExpired).toBe(false);

      devices = await client.devices();
      expect(devices.length).toBe(1);
      expect(devices[0].name).toBe(deviceInfo.name);
      expect(devices[0].type).toBe(deviceInfo.type);
      expect(devices[0].pushCallback == null).toBe(true);
      expect(devices[0].pushPublicKey == null).toBe(true);
      expect(devices[0].pushAuthKey == null).toBe(true);
      expect(devices[0].pushEndpointExpired).toBe(false);
    });

    it('device disconnect fails on an unconfirmed account', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const device = await client.updateDevice({ name: 'test device', type: 'mobile' });

      try {
        await client.destroyDevice(device.id);
        throw new Error('request should have failed');
      } catch (err: any) {
        expect(err.code).toBe(400);
        expect(err.errno).toBe(104);
      }
    });

    it('device registration with unicode characters in the name', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'Firefox \u5728 \u03b2 test\ufffd',
        type: 'desktop',
      };

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.createdAt).toBeGreaterThan(0);
      expect(device.name).toBe(deviceInfo.name);

      const devices = await client.devices();
      expect(devices.length).toBe(1);
      expect(devices[0].name).toBe(deviceInfo.name);
    });

    it('device registration without required name parameter', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const device = await client.updateDevice({ type: 'mobile' });
      expect(device.id).toBeTruthy();
      expect(device.createdAt).toBeGreaterThan(0);
      expect(device.name).toBe('');
      expect(device.type).toBe('mobile');
    });

    it('device registration without required type parameter', async () => {
      const email = server.uniqueEmail();
      const deviceName = 'test device';
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const device = await client.updateDevice({ name: 'test device' });
      expect(device.id).toBeTruthy();
      expect(device.createdAt).toBeGreaterThan(0);
      expect(device.name).toBe(deviceName);
    });

    it('update device fails with bad callbackUrl', async () => {
      const badPushCallback =
        'https://updates.push.services.mozilla.com.different-push-server.technology';
      const email = server.uniqueEmail();
      const password = 'test password';
      const deviceInfo = {
        id: crypto.randomBytes(16).toString('hex'),
        name: 'test device',
        type: 'desktop',
        availableCommands: {},
        pushCallback: badPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const client = await Client.create(server.publicUrl, email, password, testOptions);
      try {
        await client.updateDevice(deviceInfo);
        throw new Error('request should have failed');
      } catch (err: any) {
        expect(err.code).toBe(400);
        expect(err.errno).toBe(107);
        expect(err.validation.keys[0]).toBe('pushCallback');
      }
    });

    it('update device fails with non-normalized callbackUrl', async () => {
      const badPushCallback =
        'https://updates.push.services.mozilla.com/invalid/\u010D/char';
      const email = server.uniqueEmail();
      const password = 'test password';
      const deviceInfo = {
        id: crypto.randomBytes(16).toString('hex'),
        name: 'test device',
        type: 'desktop',
        availableCommands: {},
        pushCallback: badPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const client = await Client.create(server.publicUrl, email, password, testOptions);
      try {
        await client.updateDevice(deviceInfo);
        throw new Error('request should have failed');
      } catch (err: any) {
        expect(err.code).toBe(400);
        expect(err.errno).toBe(107);
        expect(err.validation.keys[0]).toBe('pushCallback');
      }
    });

    it('update device works with stage servers', async () => {
      const goodPushCallback = 'https://updates-autopush.stage.mozaws.net';
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device',
        type: 'mobile',
        availableCommands: {},
        pushCallback: goodPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.pushCallback).toBe(deviceInfo.pushCallback);
    });

    it('update device works with dev servers', async () => {
      const goodPushCallback = 'https://updates-autopush.dev.mozaws.net';
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device',
        type: 'mobile',
        pushCallback: goodPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.pushCallback).toBe(deviceInfo.pushCallback);
    });

    it('update device works with callback urls that :443 as a port', async () => {
      const goodPushCallback =
        'https://updates.push.services.mozilla.com:443/wpush/v1/gAAAAABbkq0Eafe6IANS4OV3pmoQ5Z8AhqFSGKtozz5FIvu0CfrTGmcv07CYziPaysTv_9dgisB0yr3UjEIlGEyoprRFX1WU5VA4nG-9tofPdA3FYREPf6xh3JL1qBhTa9mEFS2dSn--';
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device',
        type: 'mobile',
        pushCallback: goodPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.pushCallback).toBe(deviceInfo.pushCallback);
    });

    it('update device works with callback urls that :4430 as a port', async () => {
      const goodPushCallback = 'https://updates.push.services.mozilla.com:4430';
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device',
        type: 'mobile',
        pushCallback: goodPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.pushCallback).toBe(deviceInfo.pushCallback);
    });

    it('update device works with callback urls that a custom port', async () => {
      const goodPushCallback =
        'https://updates.push.services.mozilla.com:10332';
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'test device',
        type: 'mobile',
        pushCallback: goodPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const devices = await client.devices();
      expect(devices.length).toBe(0);

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.pushCallback).toBe(deviceInfo.pushCallback);
    });

    it('update device fails with bad dev callbackUrl', async () => {
      const badPushCallback = 'https://evil.mozaws.net';
      const email = server.uniqueEmail();
      const password = 'test password';
      const deviceInfo = {
        id: crypto.randomBytes(16).toString('hex'),
        name: 'test device',
        type: 'desktop',
        pushCallback: badPushCallback,
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const client = await Client.create(server.publicUrl, email, password, testOptions);
      try {
        await client.updateDevice(deviceInfo);
        throw new Error('request should have failed');
      } catch (err: any) {
        expect(err.code).toBe(400);
        expect(err.errno).toBe(107);
        expect(err.validation.keys[0]).toBe('pushCallback');
      }
    });

    it('device registration ignores deprecated "capabilities" field', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const client = await Client.create(server.publicUrl, email, password, testOptions);

      const deviceInfo = {
        name: 'a very capable device',
        type: 'desktop',
        capabilities: [],
      };

      const device = await client.updateDevice(deviceInfo);
      expect(device.id).toBeTruthy();
      expect(device.createdAt).toBeGreaterThan(0);
      expect(device.name).toBe(deviceInfo.name);
      expect(device.capabilities).toBeFalsy();
    });

    it('device registration from a different session', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const deviceInfo = [
        { name: 'first device', type: 'mobile' },
        { name: 'second device', type: 'desktop' },
      ];

      const client = await Client.createAndVerify(
        server.publicUrl, email, password, server.mailbox, testOptions
      );

      const secondClient = await Client.login(server.publicUrl, email, password, testOptions);
      await secondClient.updateDevice(deviceInfo[0]);

      let devices = await client.devices();
      expect(devices.length).toBe(1);
      expect(devices[0].isCurrentDevice).toBe(false);
      expect(devices[0].name).toBe(deviceInfo[0].name);
      expect(devices[0].type).toBe(deviceInfo[0].type);

      await client.updateDevice(deviceInfo[1]);
      devices = await client.devices();
      expect(devices.length).toBe(2);

      if (devices[0].name === deviceInfo[1].name) {
        const swap: any = {};
        Object.keys(devices[0]).forEach((key: string) => {
          swap[key] = devices[0][key];
          devices[0][key] = devices[1][key];
          devices[1][key] = swap[key];
        });
      }

      expect(devices[0].isCurrentDevice).toBe(false);
      expect(devices[0].name).toBe(deviceInfo[0].name);
      expect(devices[0].type).toBe(deviceInfo[0].type);
      expect(devices[1].isCurrentDevice).toBe(true);
      expect(devices[1].name).toBe(deviceInfo[1].name);
      expect(devices[1].type).toBe(deviceInfo[1].type);

      await Promise.all([
        client.destroyDevice(devices[0].id),
        client.destroyDevice(devices[1].id),
      ]);
    });

    it('ensures all device push fields appear together', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const deviceInfo = {
        name: 'test device',
        type: 'desktop',
        pushCallback: 'https://updates.push.services.mozilla.com/qux',
        pushPublicKey: mocks.MOCK_PUSH_KEY,
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const client = await Client.create(server.publicUrl, email, password, testOptions);
      await client.updateDevice(deviceInfo);

      const devices = await client.devices();
      expect(devices[0].pushCallback).toBe(deviceInfo.pushCallback);
      expect(devices[0].pushPublicKey).toBe(deviceInfo.pushPublicKey);
      expect(devices[0].pushAuthKey).toBe(deviceInfo.pushAuthKey);
      expect(devices[0].pushEndpointExpired).toBe(false);

      try {
        await client.updateDevice({
          id: client.device.id,
          pushCallback: 'https://updates.push.services.mozilla.com/foo',
        });
        throw new Error('request should have failed');
      } catch (err: any) {
        expect(err.errno).toBe(107);
        expect(err.message).toBe('Invalid parameter in request body');
      }
    });

    it('invalid public keys are cleanly rejected', async () => {
      const email = server.uniqueEmail();
      const password = 'test password';
      const invalidPublicKey = Buffer.alloc(65);
      invalidPublicKey.fill('\0');
      const deviceInfo = {
        name: 'test device',
        type: 'desktop',
        pushCallback: 'https://updates.push.services.mozilla.com/qux',
        pushPublicKey: invalidPublicKey.toString('base64url'),
        pushAuthKey: crypto.randomBytes(16).toString('base64url'),
      };

      const client = await Client.createAndVerify(
        server.publicUrl, email, password, server.mailbox, testOptions
      );

      try {
        await client.updateDevice(deviceInfo);
        throw new Error('request should have failed');
      } catch (err: any) {
        expect(err.code).toBe(400);
        expect(err.errno).toBe(107);
      }
    });
  }
);

describe('#integration - Firefox device contracts', () => {
  const password = 'test password';
  const testOptions = { version: '' };
  const HEX_ID = /^[0-9a-f]{32}$/;
  const COMMAND = 'https://identity.mozilla.com/cmd/open-uri';
  // An empty pushCallback keeps every push send local: no push service is called.
  const deviceInfo = {
    name: 'contract device',
    type: 'desktop',
    availableCommands: { [COMMAND]: 'command data' },
    pushCallback: '',
    pushPublicKey: '',
    pushAuthKey: '',
  };

  async function sessionRequest(
    client: any,
    method: string,
    path: string,
    payload?: object
  ) {
    const token = await tokens.SessionToken.fromHex(client.sessionToken);
    return client.api.doRequest(
      method,
      `${client.api.baseURL}${path}`,
      token,
      payload
    );
  }

  async function createTwoDevices() {
    const email = server.uniqueEmail();
    const target = await Client.create(server.publicUrl, email, password, testOptions);
    await target.updateDevice({ ...deviceInfo, name: 'target device' });
    const sender = await Client.login(server.publicUrl, email, password, testOptions);
    await sender.updateDevice({ ...deviceInfo, name: 'sender device' });
    return { target, sender };
  }

  it('contract: POST /account/device accepts an unknown key and returns the device fields', async () => {
    const client = await Client.create(
      server.publicUrl,
      server.uniqueEmail(),
      password,
      testOptions
    );

    const device = await client.updateDevice({
      ...deviceInfo,
      unknownFirefoxKey: 'ignored',
    });

    expect(Object.keys(device).sort()).toEqual([
      'availableCommands',
      'createdAt',
      'id',
      'name',
      'pushAuthKey',
      'pushCallback',
      'pushEndpointExpired',
      'pushPublicKey',
      'type',
    ]);
    expect(device.id).toMatch(HEX_ID);
    expect(typeof device.createdAt).toBe('number');
    expect(typeof device.name).toBe('string');
    expect(typeof device.type).toBe('string');
    expect(typeof device.pushCallback).toBe('string');
    expect(typeof device.pushPublicKey).toBe('string');
    expect(typeof device.pushAuthKey).toBe('string');
    expect(typeof device.pushEndpointExpired).toBe('boolean');
    expect(device.availableCommands).toEqual(deviceInfo.availableCommands);
  });

  it('contract: GET /account/devices returns location, pushEndpointExpired and isCurrentDevice on every device', async () => {
    const { target } = await createTwoDevices();

    const devices = await target.devices();

    expect(devices).toHaveLength(2);
    for (const device of devices) {
      expect(Object.keys(device).sort()).toEqual([
        'availableCommands',
        'id',
        'isCurrentDevice',
        'lastAccessTime',
        'lastAccessTimeFormatted',
        'location',
        'name',
        'pushAuthKey',
        'pushCallback',
        'pushEndpointExpired',
        'pushPublicKey',
        'type',
      ]);
      expect(device.id).toMatch(HEX_ID);
      expect(typeof device.isCurrentDevice).toBe('boolean');
      expect(typeof device.lastAccessTime).toBe('number');
      expect(typeof device.lastAccessTimeFormatted).toBe('string');
      expect(typeof device.location).toBe('object');
      expect(device.location).not.toBeNull();
      expect(typeof device.name).toBe('string');
      expect(typeof device.type).toBe('string');
      expect(typeof device.pushCallback).toBe('string');
      expect(typeof device.pushPublicKey).toBe('string');
      expect(typeof device.pushAuthKey).toBe('string');
      expect(typeof device.pushEndpointExpired).toBe('boolean');
      expect(typeof device.availableCommands).toBe('object');
      expect(device.availableCommands).not.toBeNull();
    }
    expect(devices.filter((d: any) => d.isCurrentDevice)).toHaveLength(1);
  });

  it('contract: POST /account/devices/invoke_command accepts an unknown key', async () => {
    const { target, sender } = await createTwoDevices();

    const response = await sessionRequest(
      sender,
      'POST',
      '/account/devices/invoke_command',
      {
        target: target.device.id,
        command: COMMAND,
        payload: { encrypted: 'opaque' },
        ttl: 60,
        unknownFirefoxKey: 'ignored',
      }
    );

    // The target has no push callback, so the server reports a notify error.
    expect(Object.keys(response).sort()).toEqual([
      'enqueued',
      'notified',
      'notifyError',
    ]);
    expect(response.enqueued).toBe(true);
    expect(response.notified).toBe(false);
    expect(typeof response.notifyError).toBe('string');
  });

  it('contract: GET /account/device/commands accepts index and limit as strings', async () => {
    const { target, sender } = await createTwoDevices();
    await sessionRequest(sender, 'POST', '/account/devices/invoke_command', {
      target: target.device.id,
      command: COMMAND,
      payload: { encrypted: 'opaque' },
    });

    const response = await sessionRequest(
      target,
      'GET',
      '/account/device/commands?index=0&limit=10'
    );

    expect(Object.keys(response).sort()).toEqual(['index', 'last', 'messages']);
    expect(typeof response.index).toBe('number');
    expect(typeof response.last).toBe('boolean');
    expect(response.messages).toHaveLength(1);
    const [message] = response.messages;
    expect(Object.keys(message).sort()).toEqual(['data', 'index']);
    expect(typeof message.index).toBe('number');
    expect(Object.keys(message.data).sort()).toEqual([
      'command',
      'payload',
      'sender',
    ]);
    expect(message.data.command).toBe(COMMAND);
    expect(message.data.payload).toEqual({ encrypted: 'opaque' });
    expect(message.data.sender).toBe(sender.device.id);
  });

  it('contract: POST /account/devices/notify accepts an unknown key', async () => {
    const { sender } = await createTwoDevices();

    const response = await sessionRequest(
      sender,
      'POST',
      '/account/devices/notify',
      {
        to: 'all',
        payload: {
          version: 1,
          command: 'sync:collection_changed',
          data: { collections: ['clients'] },
        },
        unknownFirefoxKey: 'ignored',
      }
    );

    expect(response).toEqual({});
  });

  it('contract: POST /account/device/destroy accepts an unknown key', async () => {
    const email = server.uniqueEmail();
    const client = await Client.createAndVerify(
      server.publicUrl,
      email,
      password,
      server.mailbox,
      testOptions
    );
    const device = await client.updateDevice(deviceInfo);

    const response = await sessionRequest(
      client,
      'POST',
      '/account/device/destroy',
      { id: device.id, unknownFirefoxKey: 'ignored' }
    );

    expect(response).toEqual({});
  });
});
