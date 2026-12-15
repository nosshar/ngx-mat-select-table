'use strict';

// Run with a supported Node and npm after package verification.
const {spawnSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const major = parseInt(require('../package.json').version, 10);
const reports = {workspace: '.', e2e: 'e2e', consumer: 'artifacts/consumer'};

for (const [name, directory] of Object.entries(reports)) {
  const args = ['audit', '--ignore-scripts', '--package-lock-only', '--json'];
  const audit = spawnSync('npm', args, {
    cwd: path.join(root, directory),
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    shell: process.platform === 'win32'
  });
  if (audit.error) { throw audit.error; }
  const report = JSON.parse(audit.stdout);
  if (!report.metadata?.vulnerabilities || report.error || ![0, 1].includes(audit.status)) {
    throw new Error('Unable to audit ' + name + ' ' + audit.stderr);
  }
  fs.writeFileSync(path.join(root, 'artifacts', 'audit-' + name + '.json'), audit.stdout);
  const counts = report.metadata.vulnerabilities;
  console.log(name, counts);
  // Older branches contain documented upstream findings. Always fail on
  // audit errors and on severe issues in the independent browser runner.
  if ((major >= 21 || name === 'e2e') && (counts.high || counts.critical)) {
    process.exitCode = 1;
  }
}
