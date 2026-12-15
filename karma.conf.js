module.exports = function (config) {
  config.set({
    port: Number(process.env.KARMA_PORT || 9876),
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    browsers: [process.env.CHROME_CONTAINER ? 'ContainerChromium' : 'ChromeHeadless'],
    customLaunchers: {
      ContainerChromium: {base: 'ChromeHeadless', flags: ['--no-sandbox', '--disable-dev-shm-usage']}
    },
    reporters: ['dots', 'coverage'],
    coverageReporter: {
      dir: require('path').join(__dirname, 'coverage'),
      subdir: '.',
      reporters: [{type: 'text'}, {type: 'json-summary'}, {type: 'lcovonly'}]
    },
    browserNoActivityTimeout: 60000,
    singleRun: true
  });
};
