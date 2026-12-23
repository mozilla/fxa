/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import convict from 'convict';
// Importing the app config registers relay-subscription-capabilities on the
// shared convict instance.
import './index';

const schema = (defaultValue: unknown) =>
  convict({
    capabilities: {
      default: defaultValue as Record<string, string[]>,
      format: 'relay-subscription-capabilities',
      doc: 'test subject',
    },
  });

describe('relay-subscription-capabilities format', () => {
  it('accepts an object holding all three capability arrays', () => {
    expect(() =>
      schema({ unlimited: ['premium-relay'], phone: [], vpn: [] }).validate()
    ).not.toThrow();
  });

  it('names every missing key', () => {
    expect(() => schema({}).validate()).toThrow(
      'needs an array of strings for: unlimited, phone, vpn'
    );
  });

  it('names only the key that is missing', () => {
    expect(() =>
      schema({ unlimited: ['premium-relay'], vpn: [] }).validate()
    ).toThrow('needs an array of strings for: phone');
  });

  it('rejects a key holding a bare string rather than an array', () => {
    expect(() =>
      schema({ unlimited: 'premium-relay', phone: [], vpn: [] }).validate()
    ).toThrow('needs an array of strings for: unlimited');
  });

  it('rejects an array holding anything but strings', () => {
    expect(() =>
      schema({
        unlimited: [{ name: 'premium-relay' }],
        phone: [],
        vpn: [],
      }).validate()
    ).toThrow('needs an array of strings for: unlimited');
  });

  it('parses the JSON string an env var supplies', () => {
    const capabilities = { unlimited: ['premium-relay'], phone: [], vpn: [] };
    const conf = schema({});
    conf.load({ capabilities: JSON.stringify(capabilities) });

    expect(() => conf.validate()).not.toThrow();
    expect(conf.get('capabilities')).toEqual(capabilities);
  });
});
