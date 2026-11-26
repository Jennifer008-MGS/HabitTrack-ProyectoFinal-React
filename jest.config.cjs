
module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest"
  },

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/src/tests/styleMock.js"
  },

  setupFilesAfterEnv: [
    "<rootDir>/src/tests/setupTests.js"
  ],

  testMatch: [
    "**/tests/**/*.test.[jt]s?(x)"
  ]
};
