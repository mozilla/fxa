import { Config } from 'jest';

/* eslint-disable */
const config: Config = {
  displayName: 'risk-band',
  preset: '../../../jest.preset.js',
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../../coverage/libs/accounts/risk-band',
  ...(process.env['CI']
    ? {
        reporters: [
          'default',
          [
            'jest-junit',
            {
              outputDirectory: 'artifacts/tests/accounts-risk-band',
              // Must be unique across Jest configs: the GCS upload can't overwrite.
              outputName: 'accounts-risk-band-jest-unit-results.xml',
            },
          ],
        ],
      }
    : {}),
};

export default config;
