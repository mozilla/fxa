/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import type { Config } from 'jest';
import { pathsToModuleNameMapper } from 'ts-jest';

import { compilerOptions } from '../../../tsconfig.base.json';

const config: Config = {
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { isolatedModules: true }],
  },
  globals: {
    'ts-jest': {
      useESM: true,
    },
  },
  roots: ['<rootDir>'],
  modulePaths: [compilerOptions.baseUrl],
  moduleNameMapper: {
    // jest 27 ignores the package "exports" field, so it cannot resolve this subpath on its own.
    '^@opentelemetry/otlp-exporter-base/node-http$':
      '<rootDir>/../../../node_modules/@opentelemetry/otlp-exporter-base/build/src/index-node-http.js',
    ...pathsToModuleNameMapper(compilerOptions.paths, {
      prefix: '<rootDir>/../../../',
    }),
  },
  coveragePathIgnorePatterns: ['<rootDir>'],
  coverageThreshold: {
    global: {
      branches: 0,
      functions: 0,
      lines: 0,
      statements: 0,
    },
  },
};

export default config;
