const { defineConfig } = require("cypress");


module.exports = defineConfig({

    reporter: 'cypress-mochawesome-reporter',
    video: true,
    reporterOptions: {
      reportDir: 'cypress/reports',
      reportFilename: 'index',
      embeddedScreenshots: true,
      inlineAssets: true,
      saveJson: true,
    },

    projectId: "zsh9ki",
  expose:{
    url: "https://rahulshettyacademy.com/loginpagePractise/#",
  },
  e2e: {
    chromeWebSecurity: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
            require('cypress-mochawesome-reporter/plugin')(on);

    },
  },
});
