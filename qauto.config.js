const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://qauto.forstudy.space/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env: {
    httpAuthUser: "guest",
    httpAuthPass: "welcome2qauto",
    userEmail: "test1m2@gmail.com",
    userPassword: "plm123QA"
  },
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports/mochawesome",
    overwrite: false,
    html: true,
    json: true
  }
});