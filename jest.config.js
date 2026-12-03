module.exports = {
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  moduleFileExtensions: ['js', 'ts'],
  testMatch: ['<rootDir>/tests/**/*-test.ts'],
  testPathIgnorePatterns: ['<rootDir>/integration/simple-esmodule-interop/*'],
  testEnvironment: "node"
};
