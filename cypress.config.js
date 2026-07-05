const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // Передаємо логін guest та пароль welcome2qauto прямо в URL
    baseUrl: 'https://guest:welcome2qauto@qauto.forstudy.space',
    defaultCommandTimeout: 6000,
    setupNodeEvents(on, config) {
      // Налаштування подій
    },
  },
  viewportWidth: 1280,
  viewportHeight: 720,
});
