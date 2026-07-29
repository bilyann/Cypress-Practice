const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://qauto2.forstudy.space/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env: {
    httpAuthUser: "guest",
    httpAuthPass: "welcome2qauto",
    userEmail: "qann2test@gmail.com",
    userPassword: "qwe123A@"
  },
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports/mochawesome",
    overwrite: false,
    html: true,
    json: true
  }
});