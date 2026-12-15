'use strict';

const path = require('path');
const assert = require('assert');
const major = parseInt(require('../package.json').version, 10);
const report = require(path.resolve(__dirname, '..', 'coverage',
  major >= 21 ? 'demo' : '.', 'coverage-summary.json'));
const files = Object.keys(report).filter(file =>
  file.replace(/\\/g, '/').includes('/mat-select-table/') && !file.endsWith('.harness.ts'));
assert(files.some(file => file.endsWith('mat-select-table.component.ts')), 'Missing component coverage');

for (const metric of ['lines', 'branches']) {
  const count = field => files.reduce((sum, file) => sum + report[file][metric][field], 0);
  const percent = 100 * count('covered') / count('total');
  const threshold = metric === 'lines' ? 90 : 85;
  console.log('Library ' + metric, percent.toFixed(2) + '%');
  assert(percent >= threshold, 'Expected at least ' + threshold + '% of ' + metric);
}
if (major >= 9) {
  const utils = files.find(file => file.endsWith('table-utils.ts'));
  assert(utils && report[utils].lines.pct === 100, 'Table utilities must have 100% line coverage');
}
