export default {
  testEnvironment: "jsdom",
  collectCoverage: true,
  collectCoverageFrom: [
    "js/core/**/*.js",
    "!js/core/**/*.test.js",
    "scripts/ci/cutoverLedger.js",
    "scripts/ci/cutoverLedgerIntegrity.js",
    "scripts/ci/cutoverStore.js",
    "scripts/ci/cutoverController.js"
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "json-summary"]
};
