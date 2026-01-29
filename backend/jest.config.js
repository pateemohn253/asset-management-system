module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'services/**/*.js',
    '!services/index.js',
  ],
  testMatch: [
    '**/tests/**/*.test.js',
  ],
  verbose: true,
};
