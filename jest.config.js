/** @type {import("jest").Config} */
module.exports = {
  preset: "jest-expo",
  // Loads Reanimated and Worklets without their native modules.
  resolver: "react-native-reanimated/jest/resolver",
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  testMatch: ["<rootDir>/test/**/*.test.ts", "<rootDir>/test/**/*.test.tsx"],
  watchman: false,
};
