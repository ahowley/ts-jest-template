import { Config } from 'jest';
import { createDefaultPreset } from 'ts-jest';

const tsJestTransformCfg = createDefaultPreset().transform;

const config: Config = {
    testEnvironment: 'node',
    collectCoverage: true,
    collectCoverageFrom: ['**/src/*.ts'],
    coverageDirectory: 'dev/coverage/',
    transform: {
        ...tsJestTransformCfg,
    },
    moduleNameMapper: {
        'hello-world/(.*)': '<rootDir>/__mocks__/hello-world/$1',
    },
};

export default config;
