import { pathsToModuleNameMapper } from 'ts-jest';
import { compilerOptions } from './tsconfig.build.json';

const config = {
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths),
  modulePaths: ['<rootDir>/../dist/'],
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.spec.ts$',
  transform: {
    '^.+\\.(t|j)s$': [
      'ts-jest',
      {
        isolatedModules: true,
      },
    ],
  },
  transformIgnorePatterns: ['/node_modules/'],
  collectCoverageFrom: [
    '**/*.ts',
    '!**/*.spec.ts',
    '!test/**',
    '!scripts/**',
    '!**/*.module.ts',
    '!main.ts',
    '!monitoring.ts',
  ],
  coverageDirectory: './coverage',
  testEnvironment: 'node',
};

export default config;
