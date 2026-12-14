module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css|svg|png|jpg|jpeg|gif|ttf|woff2?)$':
      '<rootDir>/__mocks__/fileMock.cjs',
  },
};
