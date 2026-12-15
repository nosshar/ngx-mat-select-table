'use strict';

// Run after build-lib. The consumer must live outside the checkout so missing
// peer dependencies cannot be satisfied by the workspace's node_modules.
const fs = require('fs');
const os = require('os');
const path = require('path');
const {execFileSync} = require('child_process');

const root = path.resolve(__dirname, '..');
const workspace = require('../package.json');
const major = parseInt(workspace.version, 10);
const name = 'ngx-mat-select-table';
const artifacts = path.join(root, 'artifacts');
const compiler = path.join(root, 'node_modules', '@angular', 'compiler-cli');
const ngc = path.join(compiler, require(path.join(compiler, 'package.json')).bin.ngc);
const npmCli = process.env.npm_execpath || (process.platform === 'win32'
  ? path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js')
  : null);

function npm(cwd, args) {
  const command = npmCli ? process.execPath : 'npm';
  execFileSync(command, npmCli ? [npmCli].concat(args) : args, {cwd, stdio: 'inherit'});
}

function writeJson(dir, file, value) {
  fs.writeFileSync(path.join(dir, file), JSON.stringify(value, null, 2) + '\n');
}

function runtimeDependencies(archive) {
  const versions = workspace.devDependencies;
  const peers = [
    '@angular/animations', '@angular/cdk', '@angular/common', '@angular/core',
    '@angular/forms', '@angular/material', '@angular/platform-browser', 'rxjs', 'tslib'
  ];
  if (major === 8) { peers.push('ngx-mat-select-search'); }
  if (versions['zone.js']) { peers.push('zone.js'); }
  const dependencies = {[name]: 'file:../' + archive};
  for (const peer of peers) {
    if (!versions[peer]) { throw new Error('Missing workspace version for ' + peer); }
    dependencies[peer] = versions[peer];
  }
  return dependencies;
}

function compile(dir, entry) {
  // Use the workspace's TS dialect without extending a config outside the consumer.
  const options = require('../tsconfig.json').compilerOptions;
  writeJson(dir, 'tsconfig.json', {
    compilerOptions: {
      target: options.target, module: options.module, moduleResolution: options.moduleResolution,
      lib: options.lib, types: [], outDir: 'out', experimentalDecorators: true,
      importHelpers: true, skipLibCheck: true, useDefineForClassFields: options.useDefineForClassFields
    },
    angularCompilerOptions: major <= 12
      ? {enableIvy: false, fullTemplateTypeCheck: true}
      : {strictTemplates: true},
    files: ['consumer.ts']
  });
  fs.writeFileSync(path.join(dir, 'consumer.ts'), `
import {Component, NgModule} from '@angular/core';
import {ReactiveFormsModule, FormControl} from '@angular/forms';
import {BrowserModule} from '@angular/platform-browser';
import {MatSelectTableDataSource, MatSelectTableRow, NgxMatSelectTableModule} from '${entry}';

@Component({
  ${major >= 19 ? 'standalone: false,' : ''}
  selector: 'consumer-app',
  template: '<ngx-mat-select-table [formControl]="ids" [multiple]="true" [dataSource]="source" ' +
            '[overallSearchEnabled]="true" (close)="closed = $event"></ngx-mat-select-table>'
})
export class ConsumerComponent {
  ids = new FormControl([1]);
  closed = false;
  source: MatSelectTableDataSource<MatSelectTableRow> = {
    columns: [{key: 'id', name: 'ID', sortable: true, filter: {type: 'number'}}],
    data: [{id: 1}, {id: 2}]
  };
}

@NgModule({
  imports: [BrowserModule, ReactiveFormsModule, NgxMatSelectTableModule],
  declarations: [ConsumerComponent],
  bootstrap: [ConsumerComponent]
})
export class ConsumerModule {}
`);
  execFileSync(process.execPath, [ngc, '-p', 'tsconfig.json'], {cwd: dir, stdio: 'inherit'});
  fs.accessSync(path.join(dir, 'out', 'consumer.js'));
}

// Node 10 has no fs.rmSync. Only traverse the fresh temporary directory,
// never the linked targets under node_modules/.bin.
function removeTemp(dir) {
  if (fs.rmSync) { return fs.rmSync(dir, {recursive: true, force: true}); }
  for (const file of fs.readdirSync(dir, {withFileTypes: true})) {
    const child = path.join(dir, file.name);
    if (file.isDirectory()) { removeTemp(child); } else { fs.unlinkSync(child); }
  }
  fs.rmdirSync(dir);
}

function verify(source, legacy) {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'select-table-'));
  const entry = legacy ? name + '/dist-lib' : name;
  const folder = legacy ? 'consumer-git' : 'consumer';
  const consumer = path.join(temporary, folder);
  try {
    if (!legacy) {
      for (const file of ['LICENSE', 'README.md']) {
        fs.copyFileSync(path.join(root, file), path.join(source, file));
      }
    }
    npm(temporary, ['pack', '--ignore-scripts', source]);
    const packed = name + '-' + workspace.version + '.tgz';
    const archive = legacy ? 'git-' + packed : packed;
    if (legacy) { fs.renameSync(path.join(temporary, packed), path.join(temporary, archive)); }

    fs.mkdirSync(consumer);
    writeJson(consumer, 'package.json', {
      name: 'select-table-consumer', version: '1.0.0', private: true,
      dependencies: runtimeDependencies(archive)
    });
    npm(consumer, ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--package-lock']);
    const installed = require(path.join(consumer, 'node_modules', name, 'package.json'));
    if (installed.name !== name || installed.version !== workspace.version) {
      throw new Error('Installed package differs from ' + name + '@' + workspace.version);
    }
    compile(consumer, entry);

    // Keep the same relative file: URL for a later npm ci or audit.
    const report = path.join(artifacts, folder);
    fs.mkdirSync(report, {recursive: true});
    fs.copyFileSync(path.join(temporary, archive), path.join(artifacts, archive));
    for (const file of ['package.json', 'package-lock.json']) {
      fs.copyFileSync(path.join(consumer, file), path.join(report, file));
    }
    console.log('Verified ' + entry + ' from ' + archive);
  } finally {
    removeTemp(temporary);
  }
}

verify(path.join(root, major === 8 ? 'dist-lib' : 'dist/lib'), false);
if (major === 8) { verify(root, true); }
