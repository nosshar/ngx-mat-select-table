# Angular 22 verification and security review

The build and consumer had no reported vulnerabilities. Recheck both before a release.

## GitHub verification

The full workflow passed on [main](https://github.com/nosshar/ngx-mat-select-table/actions/runs/49510099882), [Angular 22](https://github.com/nosshar/ngx-mat-select-table/actions/runs/49510696054), [Angular 21](https://github.com/nosshar/ngx-mat-select-table/actions/runs/49510447739) and [Angular 8](https://github.com/nosshar/ngx-mat-select-table/actions/runs/49510943091). The other checkpoints were verified in the local container matrix. Use **Actions → Angular checks → Run workflow** and choose a branch to repeat its checks.

An additional clean Angular 8 consumer installed the live `master` branch from GitHub and compiled the legacy import `ngx-mat-select-table/dist-lib`. Use `#master` or `#v8.0.0` in existing Git dependencies now that the default branch is `main`.

## Migration results · 15 December 2026

All 15 checkpoints passed a clean install, lint, tests, production demo and library builds, and package checks in isolated Linux builds. The package check installed the resulting archive outside the workspace and compiled an Angular form with the real package and its peers. Angular 8 also passed this check for the Git package layout with the `/dist-lib` entry point. No registry publication is required.

The test count covers 502 Jasmine or Vitest executions and 90 Chromium Playwright executions across the matrix. The tests repeat across majors. Performance numbers are single observations of the browser scenarios, including rendering and filtering, under load. Use them to reproduce the scenarios rather than as latency budgets.

| Angular | Unit & integration | Browser | Library lines | Branches | 100 / 1,000 / 10,000 rows (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 8 | 26 | 6 | 98.71% | 96.55% | 471 / 850 / 4814 |
| 9 | 34 | 6 | 100.00% | 93.31% | 606 / 1023 / 5540 |
| 10 | 34 | 6 | 100.00% | 93.31% | 342 / 490 / 3331 |
| 11 | 34 | 6 | 100.00% | 93.31% | 383 / 802 / 4150 |
| 12 | 34 | 6 | 100.00% | 93.31% | 440 / 755 / 4787 |
| 13 | 34 | 6 | 100.00% | 93.27% | 601 / 707 / 4265 |
| 14 | 34 | 6 | 100.00% | 93.27% | 378 / 626 / 3626 |
| 15 | 34 | 6 | 100.00% | 93.95% | 414 / 683 / 3575 |
| 16 | 34 | 6 | 100.00% | 93.95% | 359 / 610 / 3608 |
| 17 | 34 | 6 | 100.00% | 93.95% | 375 / 656 / 4323 |
| 18 | 34 | 6 | 100.00% | 93.95% | 346 / 552 / 2921 |
| 19 | 34 | 6 | 100.00% | 93.95% | 357 / 553 / 2848 |
| 20 | 34 | 6 | 100.00% | 93.95% | 347 / 558 / 2996 |
| 21 | 34 | 6 | 98.56% | 92.79% | 340 / 528 / 2582 |
| 22 | 34 | 6 | 98.57% | 93.33% | 561 / 684 / 4397 |

Coverage is measured over the library including instrumented templates, excluding the test harness. All extracted table utilities on Angular 9–22 reached 100% line coverage. The minimums are 90% lines and 85% branches. Jasmine and Chrome Headless cover 8–20. Vitest with jsdom covers 21–22, with zoneless rendering also exercised in Chromium.

## Dependency findings

The four counts are **critical / high / moderate / low** with the total in parentheses. Both workspace scans use npm 12.2.3 and include development tools. The Windows run uses the same npm cache and command as the original assessment. The Linux run checks the lockfile in the isolated build environment. The last column uses the independent consumer's lockfile with the packed library and runtime peers. Playwright has its own lockfile with zero reported issues.

npm can report additional packages affected through dependencies. Repeating the Angular 21 lockfile audit on Windows with a fresh cache changed the package count from 20 to 14. Both environments returned the same set of advisory URLs at **every** checkpoint. The unique URL count excludes repeated advisories across packages. These figures do not measure exploitability or the number of GitHub alerts.

| Branch | Windows workspace | Linux workspace | Unique advisories | Linux consumer |
| --- | ---: | ---: | ---: | ---: |
| 6f02c6e | 72/124/43/6 (245) | 23/73/48/9 (153) | 254 | — |
| [angular-8](https://github.com/nosshar/ngx-mat-select-table/blob/angular-8/AUDIT.md) | 6/82/33/8 (129) | 6/46/37/8 (97) | 151 | 0/2/0/0 (2) |
| [angular-9](https://github.com/nosshar/ngx-mat-select-table/blob/angular-9/AUDIT.md) | 5/65/76/12 (158) | 5/45/78/10 (138) | 154 | 0/2/0/0 (2) |
| [angular-10](https://github.com/nosshar/ngx-mat-select-table/blob/angular-10/AUDIT.md) | 5/75/73/11 (164) | 5/46/75/10 (136) | 153 | 0/2/0/0 (2) |
| [angular-11](https://github.com/nosshar/ngx-mat-select-table/blob/angular-11/AUDIT.md) | 5/76/60/12 (153) | 5/40/66/11 (122) | 145 | 0/2/0/0 (2) |
| [angular-12](https://github.com/nosshar/ngx-mat-select-table/blob/angular-12/AUDIT.md) | 5/64/67/6 (142) | 5/28/73/6 (112) | 138 | 0/2/0/0 (2) |
| [angular-13](https://github.com/nosshar/ngx-mat-select-table/blob/angular-13/AUDIT.md) | 3/50/72/90 (215) | 3/21/45/5 (74) | 91 | 0/2/6/0 (8) |
| [angular-14](https://github.com/nosshar/ngx-mat-select-table/blob/angular-14/AUDIT.md) | 3/23/104/89 (219) | 3/18/45/3 (69) | 88 | 0/2/6/0 (8) |
| [angular-15](https://github.com/nosshar/ngx-mat-select-table/blob/angular-15/AUDIT.md) | 3/30/61/82 (176) | 3/17/47/3 (70) | 88 | 0/2/6/0 (8) |
| [angular-16](https://github.com/nosshar/ngx-mat-select-table/blob/angular-16/AUDIT.md) | 3/19/72/100 (194) | 3/17/47/7 (74) | 106 | 0/2/6/0 (8) |
| [angular-17](https://github.com/nosshar/ngx-mat-select-table/blob/angular-17/AUDIT.md) | 3/20/63/84 (170) | 3/18/51/4 (76) | 99 | 0/2/6/0 (8) |
| [angular-18](https://github.com/nosshar/ngx-mat-select-table/blob/angular-18/AUDIT.md) | 3/25/59/85 (172) | 3/19/40/7 (69) | 99 | 0/2/6/0 (8) |
| [angular-19](https://github.com/nosshar/ngx-mat-select-table/blob/angular-19/AUDIT.md) | 3/20/50/75 (148) | 3/14/33/2 (52) | 88 | 0/2/4/0 (6) |
| [angular-20](https://github.com/nosshar/ngx-mat-select-table/blob/angular-20/AUDIT.md) | 1/8/27/0 (36) | 1/3/22/0 (26) | 41 | 0/0/0/0 (0) |
| [angular-21](https://github.com/nosshar/ngx-mat-select-table/blob/angular-21/AUDIT.md) | 0/0/20/0 (20) | 0/0/14/0 (14) | 7 | 0/0/0/0 (0) |
| [angular-22](https://github.com/nosshar/ngx-mat-select-table/blob/angular-22/AUDIT.md) | 0/0/0/0 (0) | 0/0/0/0 (0) | 0 | 0/0/0/0 (0) |

## How to reproduce

Use the branch-specific tools in [the version guide](README.md) and follow [the test instructions](CONTRIBUTING.md). Run `node tools/check-coverage.cjs` after the tests. After verifying the package and installing the browser runner, use modern Node 24.15.0 and run `node tools/audit.cjs` to write all three reports under `artifacts/`. The Linux measurement uses `npm audit --ignore-scripts --package-lock-only --json`. The Windows measurement uses `npm audit --ignore-scripts --json`. New advisory data and npm's cached dependency metadata can change the result.

## Dependency decisions

- Dependabot #17, #20, #30 and #19 are covered by refreshed Angular 8 resolutions for url-parse, eventsource, both json5 lines and async. Protractor and its jszip dependency (#22) are gone.
- #23 and #25 are covered by the Karma 6 stack. Angular 21 replaces Karma with Vitest. Playwright runs on a separate modern Node version throughout.
- #15, #26, #27 and #28 concern follow-redirects, decode-uri-component, qs and express. Updated parents resolve these incrementally. The old decode-uri-component line and older build tools still have advisories in historical branches.
- #10, #21, #24 and #29 proposed partial major upgrades. Each checkpoint instead moves Angular, Material, CDK, the compiler and its builder together. Angular 22 uses the CLI library builder and drops ng-packagr.
- The browser library uses Angular, Material, CDK and RxJS peers. Consumers must check their actual application lockfiles, configuration and data flows. A clean demo audit cannot rule out vulnerabilities in an application.

## Angular 22 consumer findings

No reported packages in this snapshot.

## Angular 22 workspace findings

The Windows inventory includes affected parent packages. A dependency name in the last column links a parent to the package causing its finding. Advisory links describe the conditions for the underlying issue.

No reported packages in this snapshot.
