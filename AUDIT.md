# Angular 10 verification and security review

This line is an archived migration checkpoint. Its compiler and builders require historical dependency ranges. Mixing incompatible major versions to remove a finding can break the build. Run old toolchains in disposable containers with trusted sources, no credentials and no public development server. Migrate to a maintained line for development and deployment. The application itself still pulls affected Angular core and common versions. Review the linked advisories against your use of templates, bindings and HTTP. Upgrading the application and its framework peers is required to clear these findings.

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

## Angular 10 consumer findings

| Severity | Package | Affected range | Advisory or affected dependency |
| --- | --- | --- | --- |
| high | `@angular/common` | <=19.2.25 | [GHSA-58c5-g7wp-6w37](https://github.com/advisories/GHSA-58c5-g7wp-6w37), [GHSA-48r7-hpm6-gfxm](https://github.com/advisories/GHSA-48r7-hpm6-gfxm), [GHSA-39pv-4j6c-2g6v](https://github.com/advisories/GHSA-39pv-4j6c-2g6v), [GHSA-p3vc-36g9-x9gr](https://github.com/advisories/GHSA-p3vc-36g9-x9gr), [GHSA-q6f4-qqrg-jv6x](https://github.com/advisories/GHSA-q6f4-qqrg-jv6x), [GHSA-jhpw-976m-542j](https://github.com/advisories/GHSA-jhpw-976m-542j), [GHSA-p297-fm68-3q8c](https://github.com/advisories/GHSA-p297-fm68-3q8c), [GHSA-jfgx-762w-99vr](https://github.com/advisories/GHSA-jfgx-762w-99vr) |
| high | `@angular/core` | <=19.2.25 | [GHSA-prjf-86w9-mfqv](https://github.com/advisories/GHSA-prjf-86w9-mfqv), [GHSA-jrmj-c5cx-3cw6](https://github.com/advisories/GHSA-jrmj-c5cx-3cw6), [GHSA-f3m7-gqxr-g87x](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [GHSA-692r-grfm-v8x7](https://github.com/advisories/GHSA-692r-grfm-v8x7), [GHSA-rgjc-h3x7-9mwg](https://github.com/advisories/GHSA-rgjc-h3x7-9mwg), [GHSA-jj27-h5hq-8x99](https://github.com/advisories/GHSA-jj27-h5hq-8x99), [GHSA-hh8m-fm6v-7cvg](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg) |

## Angular 10 workspace findings

The Windows inventory includes affected parent packages. A dependency name in the last column links a parent to the package causing its finding. Advisory links describe the conditions for the underlying issue.

| Severity | Package | Affected range | Advisory or affected dependency |
| --- | --- | --- | --- |
| critical | `form-data` |  | [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4), [GHSA-hmw2-7cc7-3qxx](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) |
| critical | `loader-utils` |  | [GHSA-76p3-8jx3-jpfq](https://github.com/advisories/GHSA-76p3-8jx3-jpfq), [GHSA-3rfm-jhwj-7488](https://github.com/advisories/GHSA-3rfm-jhwj-7488), [GHSA-hhq3-ff78-jv3g](https://github.com/advisories/GHSA-hhq3-ff78-jv3g) |
| critical | `request` |  | [GHSA-p8p7-x288-28g6](https://github.com/advisories/GHSA-p8p7-x288-28g6), `form-data`, `har-validator`, `qs`, `tough-cookie`, `uuid` |
| critical | `tar` |  | [GHSA-f5x3-32g6-xq36](https://github.com/advisories/GHSA-f5x3-32g6-xq36), [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v), [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97), [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx), [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96), [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256), [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w), [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh), [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp), [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw), [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w), [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j), [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m), [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4), [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg), [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5), [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh), [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27), [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m), [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9), [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x), [GHSA-9239-v992-p74f](https://github.com/advisories/GHSA-9239-v992-p74f), [GHSA-5qxq-cgm8-6j7r](https://github.com/advisories/GHSA-5qxq-cgm8-6j7r), [GHSA-343g-5v7x-x325](https://github.com/advisories/GHSA-343g-5v7x-x325) |
| critical | `websocket-driver` |  | [GHSA-mp7j-qc5w-4988](https://github.com/advisories/GHSA-mp7j-qc5w-4988), [GHSA-xv26-6w52-cph6](https://github.com/advisories/GHSA-xv26-6w52-cph6), [GHSA-c4gv-fww2-jp3r](https://github.com/advisories/GHSA-c4gv-fww2-jp3r), [GHSA-v36f-rjg3-3v46](https://github.com/advisories/GHSA-v36f-rjg3-3v46), [GHSA-9g4r-f5gq-qjrr](https://github.com/advisories/GHSA-9g4r-f5gq-qjrr), [GHSA-7487-9gcw-9w8w](https://github.com/advisories/GHSA-7487-9gcw-9w8w), [GHSA-v674-7268-hvqh](https://github.com/advisories/GHSA-v674-7268-hvqh), [GHSA-j7r2-xppq-m353](https://github.com/advisories/GHSA-j7r2-xppq-m353), [GHSA-mxfr-rg9v-vp3c](https://github.com/advisories/GHSA-mxfr-rg9v-vp3c), [GHSA-pgmr-8h6h-x8vv](https://github.com/advisories/GHSA-pgmr-8h6h-x8vv) |
| high | `@angular-devkit/build-angular` |  | `@angular-devkit/architect`, `@angular-devkit/build-optimizer`, `@angular-devkit/build-webpack`, `@angular-devkit/core`, `@babel/core`, `@babel/runtime`, `@jsdevtools/coverage-istanbul-loader`, `@ngtools/webpack`, `autoprefixer`, `babel-loader`, `cacache`, `copy-webpack-plugin`, `css-loader`, `cssnano`, `file-loader`, `glob`, `less-loader`, `loader-utils`, `mini-css-extract-plugin`, `minimatch`, `postcss`, `postcss-import`, `postcss-loader`, `raw-loader`, `resolve-url-loader`, `rimraf`, `rollup`, `sass-loader`, `semver`, `source-map-loader`, `style-loader`, `stylus`, `terser`, `terser-webpack-plugin`, `webpack`, `webpack-dev-middleware`, `webpack-dev-server`, `webpack-subresource-integrity` |
| high | `@angular-devkit/build-optimizer` |  | `loader-utils` |
| high | `@angular/cli` |  | `@angular-devkit/architect`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@schematics/angular`, `@schematics/update`, `debug`, `inquirer`, `npm-package-arg`, `npm-pick-manifest`, `pacote`, `read-package-tree`, `rimraf`, `semver`, `universal-analytics`, `uuid` |
| high | `@angular/common` |  | [GHSA-58c5-g7wp-6w37](https://github.com/advisories/GHSA-58c5-g7wp-6w37), [GHSA-48r7-hpm6-gfxm](https://github.com/advisories/GHSA-48r7-hpm6-gfxm), [GHSA-39pv-4j6c-2g6v](https://github.com/advisories/GHSA-39pv-4j6c-2g6v), [GHSA-p3vc-36g9-x9gr](https://github.com/advisories/GHSA-p3vc-36g9-x9gr), [GHSA-q6f4-qqrg-jv6x](https://github.com/advisories/GHSA-q6f4-qqrg-jv6x), [GHSA-jhpw-976m-542j](https://github.com/advisories/GHSA-jhpw-976m-542j), [GHSA-p297-fm68-3q8c](https://github.com/advisories/GHSA-p297-fm68-3q8c), [GHSA-jfgx-762w-99vr](https://github.com/advisories/GHSA-jfgx-762w-99vr) |
| high | `@angular/compiler` |  | [GHSA-jrmj-c5cx-3cw6](https://github.com/advisories/GHSA-jrmj-c5cx-3cw6), [GHSA-v4hv-rgfq-gp49](https://github.com/advisories/GHSA-v4hv-rgfq-gp49), [GHSA-58w9-8g37-x9v5](https://github.com/advisories/GHSA-58w9-8g37-x9v5), [GHSA-f3m7-gqxr-g87x](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [GHSA-jj27-h5hq-8x99](https://github.com/advisories/GHSA-jj27-h5hq-8x99), [GHSA-hh8m-fm6v-7cvg](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg) |
| high | `@angular/core` |  | [GHSA-c75v-2vq8-878f](https://github.com/advisories/GHSA-c75v-2vq8-878f), [GHSA-prjf-86w9-mfqv](https://github.com/advisories/GHSA-prjf-86w9-mfqv), [GHSA-jrmj-c5cx-3cw6](https://github.com/advisories/GHSA-jrmj-c5cx-3cw6), [GHSA-f3m7-gqxr-g87x](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [GHSA-692r-grfm-v8x7](https://github.com/advisories/GHSA-692r-grfm-v8x7), [GHSA-rgjc-h3x7-9mwg](https://github.com/advisories/GHSA-rgjc-h3x7-9mwg), [GHSA-jj27-h5hq-8x99](https://github.com/advisories/GHSA-jj27-h5hq-8x99), [GHSA-hh8m-fm6v-7cvg](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg) |
| high | `@jsdevtools/coverage-istanbul-loader` |  | `istanbul-lib-instrument`, `loader-utils`, `schema-utils` |
| high | `@schematics/update` |  | `@angular-devkit/core`, `@angular-devkit/schematics`, `npm-package-arg`, `pacote`, `semver` |
| high | `@types/glob` |  | `@types/minimatch` |
| high | `@types/minimatch` |  | `minimatch` |
| high | `adjust-sourcemap-loader` |  | `loader-utils` |
| high | `ansi-html` |  | [GHSA-whgm-jr23-g3j9](https://github.com/advisories/GHSA-whgm-jr23-g3j9) |
| high | `braces` |  | [GHSA-grv7-fg5c-xmjg](https://github.com/advisories/GHSA-grv7-fg5c-xmjg), `snapdragon` |
| high | `cacache` |  | `@npmcli/move-file`, `glob`, `move-concurrently`, `rimraf`, `tar` |
| high | `chokidar` |  | `anymatch`, `braces`, `readdirp` |
| high | `copy-webpack-plugin` |  | `cacache`, `loader-utils`, `schema-utils`, `serialize-javascript` |
| high | `css` |  | `source-map-resolve` |
| high | `css-loader` |  | `icss-utils`, `loader-utils`, `postcss`, `postcss-modules-extract-imports`, `postcss-modules-local-by-default`, `postcss-modules-scope`, `postcss-modules-values`, `schema-utils`, `semver` |
| high | `css-parse` |  | `css` |
| high | `css-select` |  | `css-what`, `nth-check` |
| high | `decode-uri-component` |  | [GHSA-vcc3-ghjq-m6fr](https://github.com/advisories/GHSA-vcc3-ghjq-m6fr), [GHSA-qr28-fpjm-wq7f](https://github.com/advisories/GHSA-qr28-fpjm-wq7f) |
| high | `del` |  | `@types/glob`, `globby`, `rimraf` |
| high | `expand-brackets` |  | `snapdragon` |
| high | `extglob` |  | `expand-brackets`, `snapdragon` |
| high | `file-loader` |  | `loader-utils`, `schema-utils` |
| high | `glob` |  | [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g), `minimatch` |
| high | `http-cache-semantics` |  | [GHSA-rc47-6667-2j5j](https://github.com/advisories/GHSA-rc47-6667-2j5j) |
| high | `http-proxy-middleware` |  | [GHSA-c7qv-q95q-8v27](https://github.com/advisories/GHSA-c7qv-q95q-8v27), [GHSA-64mm-vxmg-q3vj](https://github.com/advisories/GHSA-64mm-vxmg-q3vj), [GHSA-hvp5-3mrg-q5hg](https://github.com/advisories/GHSA-hvp5-3mrg-q5hg), `micromatch` |
| high | `ignore-walk` |  | `minimatch` |
| high | `ip` |  | [GHSA-2p57-rm9w-gvfp](https://github.com/advisories/GHSA-2p57-rm9w-gvfp), [GHSA-78xj-cgh5-2h22](https://github.com/advisories/GHSA-78xj-cgh5-2h22) |
| high | `karma` |  | `glob`, `minimatch`, `rimraf` |
| high | `karma-coverage-istanbul-reporter` |  | `istanbul-lib-source-maps`, `minimatch` |
| high | `less-loader` |  | `loader-utils`, `schema-utils` |
| high | `make-fetch-happen` |  | `cacache`, `http-cache-semantics`, `socks-proxy-agent` |
| high | `micromatch` |  | [GHSA-952p-6rrq-rcjv](https://github.com/advisories/GHSA-952p-6rrq-rcjv), `braces`, `extglob`, `nanomatch`, `snapdragon` |
| high | `minimatch` |  | [GHSA-f8q6-p94x-37v3](https://github.com/advisories/GHSA-f8q6-p94x-37v3), [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26), [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj), [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) |
| high | `nanomatch` |  | `snapdragon` |
| high | `ng-packagr` |  | `@rollup/plugin-commonjs`, `ajv`, `autoprefixer`, `cssnano-preset-default`, `glob`, `postcss`, `postcss-url`, `rimraf`, `rollup`, `rollup-plugin-sourcemaps`, `stylus`, `terser` |
| high | `node-forge` |  | [GHSA-5rrq-pxf6-6jx5](https://github.com/advisories/GHSA-5rrq-pxf6-6jx5), [GHSA-gf8q-jrpm-jvxq](https://github.com/advisories/GHSA-gf8q-jrpm-jvxq), [GHSA-2r2c-g63r-vccr](https://github.com/advisories/GHSA-2r2c-g63r-vccr), [GHSA-8fr3-hfg3-gpgp](https://github.com/advisories/GHSA-8fr3-hfg3-gpgp), [GHSA-x4jg-mjrx-434g](https://github.com/advisories/GHSA-x4jg-mjrx-434g), [GHSA-cfm4-qjh2-4765](https://github.com/advisories/GHSA-cfm4-qjh2-4765), [GHSA-554w-wpv2-vw27](https://github.com/advisories/GHSA-554w-wpv2-vw27), [GHSA-5gfm-wpxj-wjgq](https://github.com/advisories/GHSA-5gfm-wpxj-wjgq), [GHSA-65ch-62r8-g69g](https://github.com/advisories/GHSA-65ch-62r8-g69g), [GHSA-2328-f5f3-gj25](https://github.com/advisories/GHSA-2328-f5f3-gj25), [GHSA-q67f-28xg-22rw](https://github.com/advisories/GHSA-q67f-28xg-22rw), [GHSA-5m6q-g25r-mvwx](https://github.com/advisories/GHSA-5m6q-g25r-mvwx), [GHSA-ppp5-5v6c-4jwp](https://github.com/advisories/GHSA-ppp5-5v6c-4jwp), [GHSA-4642-5mcj-2rqw](https://github.com/advisories/GHSA-4642-5mcj-2rqw), [GHSA-6wvx-3r32-xmcg](https://github.com/advisories/GHSA-6wvx-3r32-xmcg), [GHSA-525v-9gp9-w22h](https://github.com/advisories/GHSA-525v-9gp9-w22h), [GHSA-7wch-p9px-956x](https://github.com/advisories/GHSA-7wch-p9px-956x), [GHSA-h6cr-wjv9-3cpp](https://github.com/advisories/GHSA-h6cr-wjv9-3cpp), [GHSA-4487-j8r4-4g2f](https://github.com/advisories/GHSA-4487-j8r4-4g2f), [GHSA-5cwg-6vw7-rj6p](https://github.com/advisories/GHSA-5cwg-6vw7-rj6p), [GHSA-jc66-7q78-782g](https://github.com/advisories/GHSA-jc66-7q78-782g), [GHSA-8hrf-8g6f-7xwp](https://github.com/advisories/GHSA-8hrf-8g6f-7xwp), [GHSA-hqq3-7jhf-c5jx](https://github.com/advisories/GHSA-hqq3-7jhf-c5jx), [GHSA-5x38-2vff-x55p](https://github.com/advisories/GHSA-5x38-2vff-x55p), [GHSA-9wg5-mj3p-v49q](https://github.com/advisories/GHSA-9wg5-mj3p-v49q), [GHSA-2vgq-wchc-25w7](https://github.com/advisories/GHSA-2vgq-wchc-25w7), [GHSA-h46v-rmh6-fq4f](https://github.com/advisories/GHSA-h46v-rmh6-fq4f), [GHSA-6qrw-m8cv-hcxf](https://github.com/advisories/GHSA-6qrw-m8cv-hcxf), [GHSA-6889-vf6x-f3g5](https://github.com/advisories/GHSA-6889-vf6x-f3g5), [GHSA-w4xr-hqv8-ch44](https://github.com/advisories/GHSA-w4xr-hqv8-ch44), [GHSA-j8rw-jp99-435v](https://github.com/advisories/GHSA-j8rw-jp99-435v), [GHSA-6cv4-p8m7-4r25](https://github.com/advisories/GHSA-6cv4-p8m7-4r25), [GHSA-2g46-22mc-6gwp](https://github.com/advisories/GHSA-2g46-22mc-6gwp), [GHSA-w73w-hhm4-q25p](https://github.com/advisories/GHSA-w73w-hhm4-q25p), [GHSA-rhr8-3pm8-cq29](https://github.com/advisories/GHSA-rhr8-3pm8-cq29) |
| high | `npm-install-checks` |  | `semver` |
| high | `npm-package-arg` |  | `semver` |
| high | `npm-packlist` |  | `ignore-walk` |
| high | `npm-pick-manifest` |  | `npm-install-checks`, `npm-package-arg`, `semver` |
| high | `npm-registry-fetch` |  | `make-fetch-happen` |
| high | `nth-check` |  | [GHSA-rp65-9cf3-cjxr](https://github.com/advisories/GHSA-rp65-9cf3-cjxr) |
| high | `pacote` |  | `cacache`, `glob`, `make-fetch-happen`, `minimatch`, `npm-packlist`, `npm-registry-fetch`, `rimraf`, `tar` |
| high | `postcss` |  | [GHSA-hwj9-h5mp-3pm3](https://github.com/advisories/GHSA-hwj9-h5mp-3pm3), [GHSA-566m-qj78-rww5](https://github.com/advisories/GHSA-566m-qj78-rww5), [GHSA-7fh5-64p2-3v2j](https://github.com/advisories/GHSA-7fh5-64p2-3v2j), [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93), [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q), [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp), [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) |
| high | `postcss-svgo` |  | `postcss`, `svgo` |
| high | `postcss-url` |  | `minimatch`, `postcss` |
| high | `raw-loader` |  | `loader-utils`, `schema-utils` |
| high | `resolve-url-loader` |  | `adjust-sourcemap-loader`, `loader-utils`, `postcss`, `rework` |
| high | `rework` |  | `css` |
| high | `rollup` |  | [GHSA-gcx4-mw62-g8wm](https://github.com/advisories/GHSA-gcx4-mw62-g8wm), [GHSA-mw96-cpmx-2vgc](https://github.com/advisories/GHSA-mw96-cpmx-2vgc) |
| high | `rollup-plugin-sourcemaps` |  | `source-map-resolve` |
| high | `sass-loader` |  | `loader-utils`, `schema-utils`, `semver` |
| high | `selfsigned` |  | `node-forge` |
| high | `semver` |  | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw) |
| high | `serialize-javascript` |  | [GHSA-5c6j-r48x-rmvq](https://github.com/advisories/GHSA-5c6j-r48x-rmvq), [GHSA-m5mm-p8h7-m29v](https://github.com/advisories/GHSA-m5mm-p8h7-m29v) |
| high | `snapdragon` |  | `source-map-resolve` |
| high | `socks` |  | `ip` |
| high | `socks-proxy-agent` |  | `socks` |
| high | `source-map-loader` |  | `loader-utils`, `schema-utils` |
| high | `source-map-resolve` |  | `decode-uri-component` |
| high | `style-loader` |  | `loader-utils`, `schema-utils` |
| high | `stylus` |  | `css-parse`, `glob` |
| high | `svgo` |  | [GHSA-2p49-hgcm-8545](https://github.com/advisories/GHSA-2p49-hgcm-8545), [GHSA-4vpr-x523-8j87](https://github.com/advisories/GHSA-4vpr-x523-8j87), [GHSA-w27v-7q3p-w38r](https://github.com/advisories/GHSA-w27v-7q3p-w38r), `css-select` |
| high | `terser` |  | [GHSA-4wf5-vphf-c2xc](https://github.com/advisories/GHSA-4wf5-vphf-c2xc), [GHSA-6jpm-p5cq-9q44](https://github.com/advisories/GHSA-6jpm-p5cq-9q44) |
| high | `terser-webpack-plugin` |  | `cacache`, `schema-utils`, `serialize-javascript`, `terser` |
| high | `tmp` |  | [GHSA-52f5-9888-hmc6](https://github.com/advisories/GHSA-52f5-9888-hmc6), [GHSA-ph9p-34f9-6g65](https://github.com/advisories/GHSA-ph9p-34f9-6g65) |
| high | `tslint` |  | `glob`, `minimatch` |
| high | `watchpack` |  | `watchpack-chokidar2` |
| high | `watchpack-chokidar2` |  | `chokidar` |
| high | `webpack` |  | `ajv`, `micromatch`, `node-libs-browser`, `schema-utils`, `terser-webpack-plugin`, `watchpack` |
| high | `webpack-dev-middleware` |  | [GHSA-wr3j-pwj9-hqq6](https://github.com/advisories/GHSA-wr3j-pwj9-hqq6), [GHSA-g84c-rxfj-3j2c](https://github.com/advisories/GHSA-g84c-rxfj-3j2c), `webpack-log` |
| high | `webpack-dev-server` |  | [GHSA-9jgg-88mc-972h](https://github.com/advisories/GHSA-9jgg-88mc-972h), [GHSA-4v9v-hfq4-rm2v](https://github.com/advisories/GHSA-4v9v-hfq4-rm2v), [GHSA-79cf-xcqc-c78w](https://github.com/advisories/GHSA-79cf-xcqc-c78w), [GHSA-mx8g-39q3-5c79](https://github.com/advisories/GHSA-mx8g-39q3-5c79), [GHSA-f5vj-f2hx-8m93](https://github.com/advisories/GHSA-f5vj-f2hx-8m93), [GHSA-m28w-2pqf-7qgj](https://github.com/advisories/GHSA-m28w-2pqf-7qgj), `ansi-html`, `chokidar`, `del`, `http-proxy-middleware`, `ip`, `schema-utils`, `selfsigned`, `sockjs`, `sockjs-client`, `webpack-dev-middleware`, `webpack-log` |
| moderate | `@angular-devkit/architect` |  | `@angular-devkit/core` |
| moderate | `@angular-devkit/build-webpack` |  | `@angular-devkit/architect`, `@angular-devkit/core` |
| moderate | `@angular-devkit/core` |  | `ajv` |
| moderate | `@angular-devkit/schematics` |  | `@angular-devkit/core` |
| moderate | `@babel/runtime` |  | [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8) |
| moderate | `@ngtools/webpack` |  | `@angular-devkit/core` |
| moderate | `@npmcli/move-file` |  | `rimraf` |
| moderate | `@rollup/plugin-commonjs` |  | `glob` |
| moderate | `@schematics/angular` |  | `@angular-devkit/core`, `@angular-devkit/schematics` |
| moderate | `ajv` |  | [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) |
| moderate | `anymatch` |  | `micromatch` |
| moderate | `autoprefixer` |  | `postcss` |
| moderate | `babel-loader` |  | `schema-utils` |
| moderate | `codelyzer` |  | `@angular/compiler`, `@angular/core` |
| moderate | `copy-concurrently` |  | `rimraf` |
| moderate | `css-declaration-sorter` |  | `postcss` |
| moderate | `css-what` |  | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) |
| moderate | `cssnano` |  | `cssnano-preset-default`, `postcss` |
| moderate | `cssnano-preset-default` |  | `css-declaration-sorter`, `cssnano-util-raw-cache`, `postcss`, `postcss-calc`, `postcss-colormin`, `postcss-convert-values`, `postcss-discard-comments`, `postcss-discard-duplicates`, `postcss-discard-empty`, `postcss-discard-overridden`, `postcss-merge-longhand`, `postcss-merge-rules`, `postcss-minify-font-values`, `postcss-minify-gradients`, `postcss-minify-params`, `postcss-minify-selectors`, `postcss-normalize-charset`, `postcss-normalize-display-values`, `postcss-normalize-positions`, `postcss-normalize-repeat-style`, `postcss-normalize-string`, `postcss-normalize-timing-functions`, `postcss-normalize-unicode`, `postcss-normalize-url`, `postcss-normalize-whitespace`, `postcss-ordered-values`, `postcss-reduce-initial`, `postcss-reduce-transforms`, `postcss-svgo`, `postcss-unique-selectors` |
| moderate | `cssnano-util-raw-cache` |  | `postcss` |
| moderate | `faye-websocket` |  | `websocket-driver` |
| moderate | `globby` |  | `glob` |
| moderate | `har-validator` |  | `ajv` |
| moderate | `icss-utils` |  | `postcss` |
| moderate | `istanbul-lib-source-maps` |  | `rimraf` |
| moderate | `mini-css-extract-plugin` |  | `schema-utils` |
| moderate | `move-concurrently` |  | `copy-concurrently`, `rimraf` |
| moderate | `postcss-calc` |  | `postcss` |
| moderate | `postcss-colormin` |  | `postcss` |
| moderate | `postcss-convert-values` |  | `postcss` |
| moderate | `postcss-discard-comments` |  | `postcss` |
| moderate | `postcss-discard-duplicates` |  | `postcss` |
| moderate | `postcss-discard-empty` |  | `postcss` |
| moderate | `postcss-discard-overridden` |  | `postcss` |
| moderate | `postcss-import` |  | `postcss` |
| moderate | `postcss-loader` |  | `postcss`, `schema-utils` |
| moderate | `postcss-merge-longhand` |  | `postcss`, `stylehacks` |
| moderate | `postcss-merge-rules` |  | `postcss`, `postcss-selector-parser` |
| moderate | `postcss-minify-font-values` |  | `postcss` |
| moderate | `postcss-minify-gradients` |  | `postcss` |
| moderate | `postcss-minify-params` |  | `postcss` |
| moderate | `postcss-minify-selectors` |  | `postcss`, `postcss-selector-parser` |
| moderate | `postcss-modules-extract-imports` |  | `postcss` |
| moderate | `postcss-modules-local-by-default` |  | `icss-utils`, `postcss` |
| moderate | `postcss-modules-scope` |  | `postcss` |
| moderate | `postcss-modules-values` |  | `icss-utils`, `postcss` |
| moderate | `postcss-normalize-charset` |  | `postcss` |
| moderate | `postcss-normalize-display-values` |  | `postcss` |
| moderate | `postcss-normalize-positions` |  | `postcss` |
| moderate | `postcss-normalize-repeat-style` |  | `postcss` |
| moderate | `postcss-normalize-string` |  | `postcss` |
| moderate | `postcss-normalize-timing-functions` |  | `postcss` |
| moderate | `postcss-normalize-unicode` |  | `postcss` |
| moderate | `postcss-normalize-url` |  | `postcss` |
| moderate | `postcss-normalize-whitespace` |  | `postcss` |
| moderate | `postcss-ordered-values` |  | `postcss` |
| moderate | `postcss-reduce-initial` |  | `postcss` |
| moderate | `postcss-reduce-transforms` |  | `postcss` |
| moderate | `postcss-selector-parser` |  | [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) |
| moderate | `postcss-unique-selectors` |  | `postcss` |
| moderate | `qs` |  | [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p), [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) |
| moderate | `read-package-json` |  | `glob` |
| moderate | `read-package-tree` |  | `read-package-json` |
| moderate | `readdirp` |  | `micromatch` |
| moderate | `rimraf` |  | `glob` |
| moderate | `schema-utils` |  | `ajv` |
| moderate | `sockjs` |  | `faye-websocket`, `uuid`, `websocket-driver` |
| moderate | `sockjs-client` |  | `faye-websocket` |
| moderate | `stylehacks` |  | `postcss`, `postcss-selector-parser` |
| moderate | `tough-cookie` |  | [GHSA-72xf-g2v4-qvf3](https://github.com/advisories/GHSA-72xf-g2v4-qvf3) |
| moderate | `universal-analytics` |  | `request`, `uuid` |
| moderate | `uuid` |  | [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq) |
| moderate | `webpack-log` |  | `uuid` |
| low | `@babel/core` |  | [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) |
| low | `browserify-sign` |  | `elliptic` |
| low | `create-ecdh` |  | `elliptic` |
| low | `crypto-browserify` |  | `browserify-sign`, `create-ecdh` |
| low | `debug` |  | [GHSA-gxpj-cx7g-858c](https://github.com/advisories/GHSA-gxpj-cx7g-858c) |
| low | `elliptic` |  | [GHSA-848j-6mx2-7j84](https://github.com/advisories/GHSA-848j-6mx2-7j84) |
| low | `external-editor` |  | `tmp` |
| low | `inquirer` |  | `external-editor` |
| low | `istanbul-lib-instrument` |  | `@babel/core` |
| low | `node-libs-browser` |  | `crypto-browserify` |
| low | `webpack-subresource-integrity` |  | [GHSA-4fc4-chg7-h8gh](https://github.com/advisories/GHSA-4fc4-chg7-h8gh) |
