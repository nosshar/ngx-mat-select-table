const {defineConfig} = require('@playwright/test');
const port = Number(process.env.PW_PORT || 4173);
const baseURL = 'http://127.0.0.1:' + port;

module.exports = defineConfig({
  workers: 1,
  timeout: 90000,
  expect: {timeout: 12000},
  use: {baseURL, browserName: 'chromium', screenshot: 'only-on-failure'},
  webServer: {command: 'node serve.cjs ' + port, url: baseURL, reuseExistingServer: false},
  reporter: 'list'
});
