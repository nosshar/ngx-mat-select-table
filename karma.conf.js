module.exports = function (config) {
  config.set({
    port: Number(process.env.KARMA_PORT || 9876),
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-coverage-istanbul-reporter'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    browsers: [process.env.CHROME_CONTAINER ? 'ContainerChromium' : 'ChromeHeadless'],
    customLaunchers: {
      ContainerChromium: {base: 'ChromeHeadless', flags: ['--no-sandbox', '--disable-dev-shm-usage']}
    },
    reporters: ['dots', 'coverage-istanbul'],
    coverageIstanbulReporter: {
      dir: require('path').join(__dirname, 'coverage'),
      reports: ['text', 'json-summary', 'lcovonly'],
      fixWebpackSourcePaths: true
    },
    browserNoActivityTimeout: 60000,
    singleRun: true
  });
};
