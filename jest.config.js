import { createDefaultEsmPreset } from 'ts-jest';

const tsJestEsmPreset = createDefaultEsmPreset();

/** @type {import("jest").Config} **/
export default {
    testEnvironment: 'node',
    testPathIgnorePatterns: ['/node_modules/', '/dist/'],
    ...tsJestEsmPreset,
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1',
    },
};
