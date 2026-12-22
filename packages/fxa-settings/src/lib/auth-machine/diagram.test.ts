/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { readFileSync } from 'fs';
import { join } from 'path';
import { AUTH_MACHINE_SLICES } from './slices';

type Outcome = { to: string | string[] };
type DiagramState = {
  routes: string[];
  events: { type: string; out: string | Outcome[] }[];
};
type Diagram = {
  ext: Record<string, unknown>;
  shared: Record<string, Outcome[]>;
  flows: Record<
    string,
    { keys: string[]; file: string; states: Record<string, DiagramState> }
  >;
};

const read = (file: string) => readFileSync(join(__dirname, file), 'utf8');

const diagram: Diagram = JSON.parse(
  read('diagram.html').match(
    /<script type="application\/json" id="machine">([\s\S]*?)<\/script>/
  )![1]
);

// Enough fields for each guard and router to run. The two sets differ where a guard needs it.
const FACTS = [true, false].map((isUnsupportedContext) => ({
  isUnsupportedContext,
  queryParams: '',
  status: { exists: true },
}));
const FIELDS = { to: '/', result: { ok: false }, email: 'user@example.com' };

// Fields that make every route guard in stateFromRoute pass.
const LOCATION_STATE = {
  email: 'user@example.com',
  metricsContext: {},
  code: 'code',
  token: 'token',
  accountResetToken: 'token',
  recoveryKeyId: 'id',
};

describe('diagram.html', () => {
  it('has a flow for each slice', () => {
    expect(
      Object.entries(diagram.flows).map(([name, { keys }]) => [name, keys])
    ).toEqual(
      expect.arrayContaining(
        AUTH_MACHINE_SLICES.map(({ name, flows }) => [name, flows])
      )
    );
    expect(Object.keys(diagram.flows)).toHaveLength(AUTH_MACHINE_SLICES.length);
  });

  it('sends each outcome to a place that exists', () => {
    const states = Object.values(diagram.flows).flatMap((flow) =>
      Object.entries(flow.states)
    );
    const places = [
      '@self',
      ...Object.keys(diagram.ext),
      ...states.map(([name]) => name),
    ];
    const targets = states.flatMap(([, { events }]) =>
      events.flatMap(({ out }) =>
        (typeof out === 'string' ? diagram.shared[out] : out).flatMap(
          ({ to }) => to
        )
      )
    );
    expect(targets.filter((to) => !places.includes(to))).toEqual([]);
  });

  describe.each(AUTH_MACHINE_SLICES)('$name', (slice) => {
    const { file, states } = diagram.flows[slice.name];
    const source = read(file);
    const stateNames = Array.from(
      source.match(/StateName =([^;]+);/)![1].matchAll(/'([^']+)'/g),
      ([, name]) => name
    );

    it('has the same states', () => {
      expect(Object.keys(states).sort()).toEqual([...stateNames].sort());
    });

    it('has the same events for each state', () => {
      const types = new Set(
        Array.from(source.matchAll(/[' ]([A-Z][A-Z0-9_]+)'/g), ([, t]) => t)
      );
      const handled = (name: string) =>
        Array.from(types).filter((type) =>
          FACTS.some((facts) =>
            slice.reduce({ name }, { type, ...FIELDS }, facts)
          )
        );
      for (const name of stateNames) {
        const drawn = states[name].events.map(({ type }) => type);
        expect([name, ...drawn.sort()]).toEqual([
          name,
          ...handled(name).sort(),
        ]);
      }
    });

    it('has the same routes', () => {
      const paths = Array.from(
        source.matchAll(/'(\/[a-z_/]*)'/g),
        ([, path]) => path
      );
      const actual: Record<string, string[]> = {};
      for (const path of Array.from(new Set(paths))) {
        const state = slice.stateFromRoute(path, LOCATION_STATE, slice.flows);
        if (state) (actual[state.name] ??= []).push(path);
      }
      const drawn = Object.fromEntries(
        Object.entries(states)
          .filter(([, { routes }]) => routes.length)
          .map(([name, { routes }]) => [name, [...routes].sort()])
      );
      for (const name in actual) actual[name].sort();
      expect(drawn).toEqual(actual);
    });
  });
});
