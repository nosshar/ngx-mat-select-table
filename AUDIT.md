# Angular 16 verification and security review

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

## Angular 16 consumer findings

| Severity | Package | Affected range | Advisory or affected dependency |
| --- | --- | --- | --- |
| high | `@angular/common` | <=19.2.25 | `@angular/core`, [GHSA-58c5-g7wp-6w37](https://github.com/advisories/GHSA-58c5-g7wp-6w37), [GHSA-48r7-hpm6-gfxm](https://github.com/advisories/GHSA-48r7-hpm6-gfxm), [GHSA-39pv-4j6c-2g6v](https://github.com/advisories/GHSA-39pv-4j6c-2g6v), [GHSA-p3vc-36g9-x9gr](https://github.com/advisories/GHSA-p3vc-36g9-x9gr), [GHSA-q6f4-qqrg-jv6x](https://github.com/advisories/GHSA-q6f4-qqrg-jv6x), [GHSA-jhpw-976m-542j](https://github.com/advisories/GHSA-jhpw-976m-542j), [GHSA-p297-fm68-3q8c](https://github.com/advisories/GHSA-p297-fm68-3q8c), [GHSA-jfgx-762w-99vr](https://github.com/advisories/GHSA-jfgx-762w-99vr) |
| high | `@angular/core` | <=19.2.25 | [GHSA-prjf-86w9-mfqv](https://github.com/advisories/GHSA-prjf-86w9-mfqv), [GHSA-jrmj-c5cx-3cw6](https://github.com/advisories/GHSA-jrmj-c5cx-3cw6), [GHSA-f3m7-gqxr-g87x](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [GHSA-692r-grfm-v8x7](https://github.com/advisories/GHSA-692r-grfm-v8x7), [GHSA-rgjc-h3x7-9mwg](https://github.com/advisories/GHSA-rgjc-h3x7-9mwg), [GHSA-jj27-h5hq-8x99](https://github.com/advisories/GHSA-jj27-h5hq-8x99), [GHSA-hh8m-fm6v-7cvg](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg) |
| moderate | `@angular/animations` | <=19.2.25 | `@angular/core` |
| moderate | `@angular/cdk` | <=6.4.7 &#124;&#124; 8.0.0-beta.0 - 18.2.14 | `@angular/common`, `@angular/core` |
| moderate | `@angular/forms` | <=19.2.25 | `@angular/common`, `@angular/core`, `@angular/platform-browser` |
| moderate | `@angular/material` | <=6.4.7 &#124;&#124; 8.0.0-beta.0 - 18.2.14 | `@angular/animations`, `@angular/cdk`, `@angular/common`, `@angular/core`, `@angular/forms`, `@angular/platform-browser` |
| moderate | `@angular/platform-browser` | <=19.2.25 | `@angular/animations`, `@angular/common`, `@angular/core` |
| moderate | `ngx-mat-select-table` |  | `@angular/cdk`, `@angular/common`, `@angular/core`, `@angular/forms`, `@angular/material` |

## Angular 16 workspace findings

The Windows inventory includes affected parent packages. A dependency name in the last column links a parent to the package causing its finding. Advisory links describe the conditions for the underlying issue.

| Severity | Package | Affected range | Advisory or affected dependency |
| --- | --- | --- | --- |
| critical | `piscina` |  | [GHSA-x9g3-xrwr-cwfg](https://github.com/advisories/GHSA-x9g3-xrwr-cwfg), [GHSA-67c8-pqhq-4rmx](https://github.com/advisories/GHSA-67c8-pqhq-4rmx) |
| critical | `tar` |  | [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v), [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97), [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx), [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96), [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256), [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w), [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh), [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp), [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw), [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w), [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j), [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m), [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4), [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg), [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5), [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh), [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27), [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m), [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9), [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x), [GHSA-9239-v992-p74f](https://github.com/advisories/GHSA-9239-v992-p74f), [GHSA-5qxq-cgm8-6j7r](https://github.com/advisories/GHSA-5qxq-cgm8-6j7r), [GHSA-343g-5v7x-x325](https://github.com/advisories/GHSA-343g-5v7x-x325) |
| critical | `websocket-driver` |  | [GHSA-c4gv-fww2-jp3r](https://github.com/advisories/GHSA-c4gv-fww2-jp3r), [GHSA-v36f-rjg3-3v46](https://github.com/advisories/GHSA-v36f-rjg3-3v46), [GHSA-9g4r-f5gq-qjrr](https://github.com/advisories/GHSA-9g4r-f5gq-qjrr), [GHSA-7487-9gcw-9w8w](https://github.com/advisories/GHSA-7487-9gcw-9w8w), [GHSA-v674-7268-hvqh](https://github.com/advisories/GHSA-v674-7268-hvqh), [GHSA-j7r2-xppq-m353](https://github.com/advisories/GHSA-j7r2-xppq-m353), [GHSA-mxfr-rg9v-vp3c](https://github.com/advisories/GHSA-mxfr-rg9v-vp3c), [GHSA-pgmr-8h6h-x8vv](https://github.com/advisories/GHSA-pgmr-8h6h-x8vv) |
| high | `@angular-devkit/build-angular` |  | `@angular-devkit/architect`, `@angular-devkit/build-webpack`, `@angular-devkit/core`, `@angular/compiler-cli`, `@babel/core`, `@babel/plugin-proposal-async-generator-functions`, `@babel/plugin-transform-async-to-generator`, `@babel/plugin-transform-runtime`, `@babel/preset-env`, `@babel/runtime`, `@ngtools/webpack`, `@vitejs/plugin-basic-ssl`, `autoprefixer`, `babel-loader`, `babel-plugin-istanbul`, `chokidar`, `copy-webpack-plugin`, `critters`, `css-loader`, `esbuild`, `fast-glob`, `guess-parser`, `inquirer`, `karma`, `less-loader`, `mini-css-extract-plugin`, `ng-packagr`, `picomatch`, `piscina`, `postcss`, `postcss-loader`, `resolve-url-loader`, `sass`, `sass-loader`, `source-map-loader`, `terser`, `vite`, `webpack`, `webpack-dev-middleware`, `webpack-dev-server`, `webpack-subresource-integrity` |
| high | `@angular/cli` |  | `@angular-devkit/architect`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@schematics/angular`, `inquirer`, `pacote` |
| high | `@angular/common` |  | `@angular/core`, [GHSA-58c5-g7wp-6w37](https://github.com/advisories/GHSA-58c5-g7wp-6w37), [GHSA-48r7-hpm6-gfxm](https://github.com/advisories/GHSA-48r7-hpm6-gfxm), [GHSA-39pv-4j6c-2g6v](https://github.com/advisories/GHSA-39pv-4j6c-2g6v), [GHSA-p3vc-36g9-x9gr](https://github.com/advisories/GHSA-p3vc-36g9-x9gr), [GHSA-q6f4-qqrg-jv6x](https://github.com/advisories/GHSA-q6f4-qqrg-jv6x), [GHSA-jhpw-976m-542j](https://github.com/advisories/GHSA-jhpw-976m-542j), [GHSA-p297-fm68-3q8c](https://github.com/advisories/GHSA-p297-fm68-3q8c), [GHSA-jfgx-762w-99vr](https://github.com/advisories/GHSA-jfgx-762w-99vr) |
| high | `@angular/compiler` |  | `@angular/core`, [GHSA-jrmj-c5cx-3cw6](https://github.com/advisories/GHSA-jrmj-c5cx-3cw6), [GHSA-v4hv-rgfq-gp49](https://github.com/advisories/GHSA-v4hv-rgfq-gp49), [GHSA-58w9-8g37-x9v5](https://github.com/advisories/GHSA-58w9-8g37-x9v5), [GHSA-f3m7-gqxr-g87x](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [GHSA-jj27-h5hq-8x99](https://github.com/advisories/GHSA-jj27-h5hq-8x99), [GHSA-hh8m-fm6v-7cvg](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg) |
| high | `@angular/core` |  | [GHSA-prjf-86w9-mfqv](https://github.com/advisories/GHSA-prjf-86w9-mfqv), [GHSA-jrmj-c5cx-3cw6](https://github.com/advisories/GHSA-jrmj-c5cx-3cw6), [GHSA-f3m7-gqxr-g87x](https://github.com/advisories/GHSA-f3m7-gqxr-g87x), [GHSA-692r-grfm-v8x7](https://github.com/advisories/GHSA-692r-grfm-v8x7), [GHSA-rgjc-h3x7-9mwg](https://github.com/advisories/GHSA-rgjc-h3x7-9mwg), [GHSA-jj27-h5hq-8x99](https://github.com/advisories/GHSA-jj27-h5hq-8x99), [GHSA-hh8m-fm6v-7cvg](https://github.com/advisories/GHSA-hh8m-fm6v-7cvg) |
| high | `cacache` |  | `glob`, `tar` |
| high | `faye-websocket` |  | `websocket-driver` |
| high | `ng-packagr` |  | `@angular/compiler-cli`, `ajv`, `autoprefixer`, `cacache`, `chokidar`, `esbuild`, `fast-glob`, `piscina`, `postcss`, `postcss-url`, `sass` |
| high | `node-gyp` |  | `glob`, `rimraf`, `tar` |
| high | `pacote` |  | `@npmcli/run-script`, [GHSA-w4pp-8pjf-rmxw](https://github.com/advisories/GHSA-w4pp-8pjf-rmxw), `cacache`, `npm-packlist`, `npm-registry-fetch`, `read-package-json`, `sigstore`, `tar` |
| high | `picomatch` |  | [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p), [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) |
| high | `postcss` |  | [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93), [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q), [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp), [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) |
| high | `serialize-javascript` |  | [GHSA-5c6j-r48x-rmvq](https://github.com/advisories/GHSA-5c6j-r48x-rmvq), [GHSA-qj8w-gfj5-8c6v](https://github.com/advisories/GHSA-qj8w-gfj5-8c6v), [GHSA-m5mm-p8h7-m29v](https://github.com/advisories/GHSA-m5mm-p8h7-m29v) |
| high | `sigstore` |  | `@sigstore/sign`, `@sigstore/tuf`, [GHSA-52v5-jr5w-gjxr](https://github.com/advisories/GHSA-52v5-jr5w-gjxr), `make-fetch-happen` |
| high | `sockjs` |  | `faye-websocket`, `uuid`, `websocket-driver` |
| high | `tmp` |  | [GHSA-52f5-9888-hmc6](https://github.com/advisories/GHSA-52f5-9888-hmc6), [GHSA-ph9p-34f9-6g65](https://github.com/advisories/GHSA-ph9p-34f9-6g65) |
| high | `vite` |  | [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6), [GHSA-x574-m823-4x7w](https://github.com/advisories/GHSA-x574-m823-4x7w), [GHSA-356w-63v5-8wf4](https://github.com/advisories/GHSA-356w-63v5-8wf4), [GHSA-859w-5945-r5v3](https://github.com/advisories/GHSA-859w-5945-r5v3), [GHSA-xcj6-pq6g-qj4x](https://github.com/advisories/GHSA-xcj6-pq6g-qj4x), [GHSA-g4jq-h2w9-997c](https://github.com/advisories/GHSA-g4jq-h2w9-997c), [GHSA-jqfw-vq24-v9c3](https://github.com/advisories/GHSA-jqfw-vq24-v9c3), [GHSA-93m4-6634-74q7](https://github.com/advisories/GHSA-93m4-6634-74q7), [GHSA-4r4m-qw57-chr8](https://github.com/advisories/GHSA-4r4m-qw57-chr8), [GHSA-4w7w-66w2-5vf9](https://github.com/advisories/GHSA-4w7w-66w2-5vf9), [GHSA-c27g-q93r-2cwf](https://github.com/advisories/GHSA-c27g-q93r-2cwf), [GHSA-v6wh-96g9-6wx3](https://github.com/advisories/GHSA-v6wh-96g9-6wx3), [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv), [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw), [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm), [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw), [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22), [GHSA-fx2h-pf6j-xcff](https://github.com/advisories/GHSA-fx2h-pf6j-xcff), `esbuild`, `postcss`, `sass`, `terser` |
| high | `webpack-dev-middleware` |  | [GHSA-g84c-rxfj-3j2c](https://github.com/advisories/GHSA-g84c-rxfj-3j2c), `schema-utils`, `webpack` |
| high | `webpack-dev-server` |  | [GHSA-9jgg-88mc-972h](https://github.com/advisories/GHSA-9jgg-88mc-972h), [GHSA-4v9v-hfq4-rm2v](https://github.com/advisories/GHSA-4v9v-hfq4-rm2v), [GHSA-79cf-xcqc-c78w](https://github.com/advisories/GHSA-79cf-xcqc-c78w), [GHSA-mx8g-39q3-5c79](https://github.com/advisories/GHSA-mx8g-39q3-5c79), [GHSA-f5vj-f2hx-8m93](https://github.com/advisories/GHSA-f5vj-f2hx-8m93), [GHSA-m28w-2pqf-7qgj](https://github.com/advisories/GHSA-m28w-2pqf-7qgj), `chokidar`, `http-proxy-middleware`, `rimraf`, `schema-utils`, `sockjs`, `webpack`, `webpack-dev-middleware` |
| moderate | `@angular-devkit/architect` |  | `@angular-devkit/core` |
| moderate | `@angular-devkit/build-webpack` |  | `@angular-devkit/architect`, `webpack`, `webpack-dev-server` |
| moderate | `@angular-devkit/core` |  | `ajv`, `ajv-formats`, `chokidar`, `picomatch` |
| moderate | `@angular-devkit/schematics` |  | `@angular-devkit/core` |
| moderate | `@angular-eslint/eslint-plugin` |  | `@angular-eslint/utils`, `@typescript-eslint/utils`, `eslint` |
| moderate | `@angular-eslint/utils` |  | `@typescript-eslint/utils`, `eslint` |
| moderate | `@angular/animations` |  | `@angular/core` |
| moderate | `@angular/cdk` |  | `@angular/common`, `@angular/core` |
| moderate | `@angular/compiler-cli` |  | `@angular/compiler`, `@babel/core`, `chokidar` |
| moderate | `@angular/forms` |  | `@angular/common`, `@angular/core`, `@angular/platform-browser` |
| moderate | `@angular/material` |  | `@angular/animations`, `@angular/cdk`, `@angular/common`, `@angular/core`, `@angular/forms`, `@angular/platform-browser` |
| moderate | `@angular/platform-browser` |  | `@angular/animations`, `@angular/common`, `@angular/core` |
| moderate | `@angular/platform-browser-dynamic` |  | `@angular/common`, `@angular/compiler`, `@angular/core`, `@angular/platform-browser` |
| moderate | `@babel/runtime` |  | [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8) |
| moderate | `@eslint-community/eslint-utils` |  | `eslint` |
| moderate | `@ngtools/webpack` |  | `@angular/compiler-cli`, `webpack` |
| moderate | `@npmcli/move-file` |  | `rimraf` |
| moderate | `@npmcli/run-script` |  | `node-gyp` |
| moderate | `@schematics/angular` |  | `@angular-devkit/core`, `@angular-devkit/schematics` |
| moderate | `@sigstore/sign` |  | `make-fetch-happen` |
| moderate | `@sigstore/tuf` |  | `tuf-js` |
| moderate | `@tufjs/models` |  | `minimatch` |
| moderate | `@typescript-eslint/parser` |  | `@typescript-eslint/typescript-estree`, `eslint` |
| moderate | `@typescript-eslint/typescript-estree` |  | `globby` |
| moderate | `@typescript-eslint/utils` |  | `@eslint-community/eslint-utils`, `@typescript-eslint/typescript-estree`, `eslint` |
| moderate | `@vitejs/plugin-basic-ssl` |  | `vite` |
| moderate | `ajv` |  | [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) |
| moderate | `ajv-formats` |  | `ajv` |
| moderate | `ajv-keywords` |  | `ajv` |
| moderate | `anymatch` |  | `picomatch` |
| moderate | `autoprefixer` |  | `postcss` |
| moderate | `babel-plugin-istanbul` |  | `istanbul-lib-instrument`, `test-exclude` |
| moderate | `chokidar` |  | `anymatch`, `readdirp` |
| moderate | `copy-webpack-plugin` |  | `fast-glob`, `globby`, `schema-utils`, `serialize-javascript`, `webpack` |
| moderate | `critters` |  | `css-select`, `postcss` |
| moderate | `css-loader` |  | `icss-utils`, `postcss`, `postcss-modules-extract-imports`, `postcss-modules-local-by-default`, `postcss-modules-scope`, `postcss-modules-values`, `webpack` |
| moderate | `css-select` |  | `css-what` |
| moderate | `css-what` |  | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) |
| moderate | `esbuild` |  | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) |
| moderate | `eslint` |  | `@eslint-community/eslint-utils`, `file-entry-cache` |
| moderate | `fast-glob` |  | `micromatch` |
| moderate | `file-entry-cache` |  | `flat-cache` |
| moderate | `flat-cache` |  | `rimraf` |
| moderate | `glob` |  | [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g), `minimatch` |
| moderate | `globby` |  | `fast-glob` |
| moderate | `http-proxy-middleware` |  | `micromatch` |
| moderate | `icss-utils` |  | `postcss` |
| moderate | `ignore-walk` |  | `minimatch` |
| moderate | `karma` |  | `chokidar`, `glob`, `rimraf` |
| moderate | `karma-jasmine` |  | `karma` |
| moderate | `make-fetch-happen` |  | `cacache` |
| moderate | `micromatch` |  | `picomatch` |
| moderate | `minimatch` |  | [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) |
| moderate | `npm-packlist` |  | `ignore-walk` |
| moderate | `npm-registry-fetch` |  | `make-fetch-happen` |
| moderate | `postcss-loader` |  | `postcss`, `webpack` |
| moderate | `postcss-modules-extract-imports` |  | `postcss` |
| moderate | `postcss-modules-local-by-default` |  | `icss-utils`, `postcss` |
| moderate | `postcss-modules-scope` |  | `postcss` |
| moderate | `postcss-modules-values` |  | `icss-utils`, `postcss` |
| moderate | `postcss-url` |  | `postcss` |
| moderate | `read-package-json` |  | `glob` |
| moderate | `readdirp` |  | `picomatch` |
| moderate | `resolve-url-loader` |  | `postcss` |
| moderate | `rimraf` |  | `glob` |
| moderate | `sass` |  | `chokidar` |
| moderate | `sass-loader` |  | `sass`, `webpack` |
| moderate | `schema-utils` |  | `ajv-keywords`, `webpack` |
| moderate | `terser` |  | [GHSA-6jpm-p5cq-9q44](https://github.com/advisories/GHSA-6jpm-p5cq-9q44) |
| moderate | `test-exclude` |  | `glob` |
| moderate | `tuf-js` |  | `@tufjs/models`, `make-fetch-happen` |
| moderate | `uuid` |  | [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq) |
| low | `@babel/core` |  | `@babel/helper-module-transforms`, [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) |
| low | `@babel/helper-create-class-features-plugin` |  | `@babel/core`, `@babel/helper-replace-supers` |
| low | `@babel/helper-create-regexp-features-plugin` |  | `@babel/core` |
| low | `@babel/helper-define-polyfill-provider` |  | `@babel/core` |
| low | `@babel/helper-module-transforms` |  | `@babel/core` |
| low | `@babel/helper-remap-async-to-generator` |  | `@babel/core` |
| low | `@babel/helper-replace-supers` |  | `@babel/core` |
| low | `@babel/plugin-bugfix-safari-id-destructuring-collision-in-function-expression` |  | `@babel/core` |
| low | `@babel/plugin-bugfix-v8-spread-parameters-in-optional-chaining` |  | `@babel/core`, `@babel/plugin-transform-optional-chaining` |
| low | `@babel/plugin-proposal-async-generator-functions` |  | `@babel/core`, `@babel/helper-remap-async-to-generator`, `@babel/plugin-syntax-async-generators` |
| low | `@babel/plugin-proposal-private-property-in-object` |  | `@babel/core` |
| low | `@babel/plugin-proposal-unicode-property-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/plugin-syntax-async-generators` |  | `@babel/core` |
| low | `@babel/plugin-syntax-class-properties` |  | `@babel/core` |
| low | `@babel/plugin-syntax-class-static-block` |  | `@babel/core` |
| low | `@babel/plugin-syntax-dynamic-import` |  | `@babel/core` |
| low | `@babel/plugin-syntax-export-namespace-from` |  | `@babel/core` |
| low | `@babel/plugin-syntax-import-assertions` |  | `@babel/core` |
| low | `@babel/plugin-syntax-import-attributes` |  | `@babel/core` |
| low | `@babel/plugin-syntax-import-meta` |  | `@babel/core` |
| low | `@babel/plugin-syntax-json-strings` |  | `@babel/core` |
| low | `@babel/plugin-syntax-logical-assignment-operators` |  | `@babel/core` |
| low | `@babel/plugin-syntax-nullish-coalescing-operator` |  | `@babel/core` |
| low | `@babel/plugin-syntax-numeric-separator` |  | `@babel/core` |
| low | `@babel/plugin-syntax-object-rest-spread` |  | `@babel/core` |
| low | `@babel/plugin-syntax-optional-catch-binding` |  | `@babel/core` |
| low | `@babel/plugin-syntax-optional-chaining` |  | `@babel/core` |
| low | `@babel/plugin-syntax-private-property-in-object` |  | `@babel/core` |
| low | `@babel/plugin-syntax-top-level-await` |  | `@babel/core` |
| low | `@babel/plugin-syntax-unicode-sets-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/plugin-transform-arrow-functions` |  | `@babel/core` |
| low | `@babel/plugin-transform-async-generator-functions` |  | `@babel/core`, `@babel/helper-remap-async-to-generator` |
| low | `@babel/plugin-transform-async-to-generator` |  | `@babel/core`, `@babel/helper-remap-async-to-generator` |
| low | `@babel/plugin-transform-block-scoped-functions` |  | `@babel/core` |
| low | `@babel/plugin-transform-block-scoping` |  | `@babel/core` |
| low | `@babel/plugin-transform-class-properties` |  | `@babel/core`, `@babel/helper-create-class-features-plugin` |
| low | `@babel/plugin-transform-class-static-block` |  | `@babel/core`, `@babel/helper-create-class-features-plugin` |
| low | `@babel/plugin-transform-classes` |  | `@babel/core`, `@babel/helper-replace-supers` |
| low | `@babel/plugin-transform-computed-properties` |  | `@babel/core` |
| low | `@babel/plugin-transform-destructuring` |  | `@babel/core` |
| low | `@babel/plugin-transform-dotall-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/plugin-transform-duplicate-keys` |  | `@babel/core` |
| low | `@babel/plugin-transform-dynamic-import` |  | `@babel/core` |
| low | `@babel/plugin-transform-exponentiation-operator` |  | `@babel/core` |
| low | `@babel/plugin-transform-export-namespace-from` |  | `@babel/core` |
| low | `@babel/plugin-transform-for-of` |  | `@babel/core` |
| low | `@babel/plugin-transform-function-name` |  | `@babel/core` |
| low | `@babel/plugin-transform-json-strings` |  | `@babel/core` |
| low | `@babel/plugin-transform-literals` |  | `@babel/core` |
| low | `@babel/plugin-transform-logical-assignment-operators` |  | `@babel/core` |
| low | `@babel/plugin-transform-member-expression-literals` |  | `@babel/core` |
| low | `@babel/plugin-transform-modules-amd` |  | `@babel/core`, `@babel/helper-module-transforms` |
| low | `@babel/plugin-transform-modules-commonjs` |  | `@babel/core`, `@babel/helper-module-transforms` |
| low | `@babel/plugin-transform-modules-systemjs` |  | `@babel/core`, `@babel/helper-module-transforms` |
| low | `@babel/plugin-transform-modules-umd` |  | `@babel/core`, `@babel/helper-module-transforms` |
| low | `@babel/plugin-transform-named-capturing-groups-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/plugin-transform-new-target` |  | `@babel/core` |
| low | `@babel/plugin-transform-nullish-coalescing-operator` |  | `@babel/core` |
| low | `@babel/plugin-transform-numeric-separator` |  | `@babel/core` |
| low | `@babel/plugin-transform-object-rest-spread` |  | `@babel/core`, `@babel/plugin-transform-destructuring`, `@babel/plugin-transform-parameters` |
| low | `@babel/plugin-transform-object-super` |  | `@babel/core`, `@babel/helper-replace-supers` |
| low | `@babel/plugin-transform-optional-catch-binding` |  | `@babel/core` |
| low | `@babel/plugin-transform-optional-chaining` |  | `@babel/core` |
| low | `@babel/plugin-transform-parameters` |  | `@babel/core` |
| low | `@babel/plugin-transform-private-methods` |  | `@babel/core`, `@babel/helper-create-class-features-plugin` |
| low | `@babel/plugin-transform-private-property-in-object` |  | `@babel/core`, `@babel/helper-create-class-features-plugin` |
| low | `@babel/plugin-transform-property-literals` |  | `@babel/core` |
| low | `@babel/plugin-transform-regenerator` |  | `@babel/core` |
| low | `@babel/plugin-transform-reserved-words` |  | `@babel/core` |
| low | `@babel/plugin-transform-runtime` |  | `@babel/core`, `babel-plugin-polyfill-corejs2`, `babel-plugin-polyfill-corejs3`, `babel-plugin-polyfill-regenerator` |
| low | `@babel/plugin-transform-shorthand-properties` |  | `@babel/core` |
| low | `@babel/plugin-transform-spread` |  | `@babel/core` |
| low | `@babel/plugin-transform-sticky-regex` |  | `@babel/core` |
| low | `@babel/plugin-transform-template-literals` |  | `@babel/core` |
| low | `@babel/plugin-transform-typeof-symbol` |  | `@babel/core` |
| low | `@babel/plugin-transform-unicode-escapes` |  | `@babel/core` |
| low | `@babel/plugin-transform-unicode-property-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/plugin-transform-unicode-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/plugin-transform-unicode-sets-regex` |  | `@babel/core`, `@babel/helper-create-regexp-features-plugin` |
| low | `@babel/preset-env` |  | `@babel/core`, `@babel/plugin-bugfix-safari-id-destructuring-collision-in-function-expression`, `@babel/plugin-bugfix-v8-spread-parameters-in-optional-chaining`, `@babel/plugin-proposal-private-property-in-object`, `@babel/plugin-syntax-async-generators`, `@babel/plugin-syntax-class-properties`, `@babel/plugin-syntax-class-static-block`, `@babel/plugin-syntax-dynamic-import`, `@babel/plugin-syntax-export-namespace-from`, `@babel/plugin-syntax-import-assertions`, `@babel/plugin-syntax-import-attributes`, `@babel/plugin-syntax-import-meta`, `@babel/plugin-syntax-json-strings`, `@babel/plugin-syntax-logical-assignment-operators`, `@babel/plugin-syntax-nullish-coalescing-operator`, `@babel/plugin-syntax-numeric-separator`, `@babel/plugin-syntax-object-rest-spread`, `@babel/plugin-syntax-optional-catch-binding`, `@babel/plugin-syntax-optional-chaining`, `@babel/plugin-syntax-private-property-in-object`, `@babel/plugin-syntax-top-level-await`, `@babel/plugin-syntax-unicode-sets-regex`, `@babel/plugin-transform-arrow-functions`, `@babel/plugin-transform-async-generator-functions`, `@babel/plugin-transform-async-to-generator`, `@babel/plugin-transform-block-scoped-functions`, `@babel/plugin-transform-block-scoping`, `@babel/plugin-transform-class-properties`, `@babel/plugin-transform-class-static-block`, `@babel/plugin-transform-classes`, `@babel/plugin-transform-computed-properties`, `@babel/plugin-transform-destructuring`, `@babel/plugin-transform-dotall-regex`, `@babel/plugin-transform-duplicate-keys`, `@babel/plugin-transform-dynamic-import`, `@babel/plugin-transform-exponentiation-operator`, `@babel/plugin-transform-export-namespace-from`, `@babel/plugin-transform-for-of`, `@babel/plugin-transform-function-name`, `@babel/plugin-transform-json-strings`, `@babel/plugin-transform-literals`, `@babel/plugin-transform-logical-assignment-operators`, `@babel/plugin-transform-member-expression-literals`, `@babel/plugin-transform-modules-amd`, `@babel/plugin-transform-modules-commonjs`, `@babel/plugin-transform-modules-systemjs`, `@babel/plugin-transform-modules-umd`, `@babel/plugin-transform-named-capturing-groups-regex`, `@babel/plugin-transform-new-target`, `@babel/plugin-transform-nullish-coalescing-operator`, `@babel/plugin-transform-numeric-separator`, `@babel/plugin-transform-object-rest-spread`, `@babel/plugin-transform-object-super`, `@babel/plugin-transform-optional-catch-binding`, `@babel/plugin-transform-optional-chaining`, `@babel/plugin-transform-parameters`, `@babel/plugin-transform-private-methods`, `@babel/plugin-transform-private-property-in-object`, `@babel/plugin-transform-property-literals`, `@babel/plugin-transform-regenerator`, `@babel/plugin-transform-reserved-words`, `@babel/plugin-transform-shorthand-properties`, `@babel/plugin-transform-spread`, `@babel/plugin-transform-sticky-regex`, `@babel/plugin-transform-template-literals`, `@babel/plugin-transform-typeof-symbol`, `@babel/plugin-transform-unicode-escapes`, `@babel/plugin-transform-unicode-property-regex`, `@babel/plugin-transform-unicode-regex`, `@babel/plugin-transform-unicode-sets-regex`, `@babel/preset-modules`, `babel-plugin-polyfill-corejs2`, `babel-plugin-polyfill-corejs3`, `babel-plugin-polyfill-regenerator` |
| low | `@babel/preset-modules` |  | `@babel/core`, `@babel/plugin-proposal-unicode-property-regex`, `@babel/plugin-transform-dotall-regex` |
| low | `@tootallnate/once` |  | [GHSA-vpq2-c234-7xj6](https://github.com/advisories/GHSA-vpq2-c234-7xj6) |
| low | `@wessberg/ts-evaluator` |  | `jsdom` |
| low | `babel-loader` |  | `@babel/core`, `schema-utils`, `webpack` |
| low | `babel-plugin-polyfill-corejs2` |  | `@babel/core`, `@babel/helper-define-polyfill-provider` |
| low | `babel-plugin-polyfill-corejs3` |  | `@babel/core`, `@babel/helper-define-polyfill-provider` |
| low | `babel-plugin-polyfill-regenerator` |  | `@babel/core`, `@babel/helper-define-polyfill-provider` |
| low | `external-editor` |  | `tmp` |
| low | `guess-parser` |  | `@wessberg/ts-evaluator` |
| low | `http-proxy-agent` |  | `@tootallnate/once` |
| low | `inquirer` |  | `external-editor` |
| low | `istanbul-lib-instrument` |  | `@babel/core` |
| low | `jsdom` |  | `http-proxy-agent` |
| low | `karma-coverage` |  | `istanbul-lib-instrument` |
| low | `less-loader` |  | `webpack` |
| low | `mini-css-extract-plugin` |  | `schema-utils`, `webpack` |
| low | `source-map-loader` |  | `webpack` |
| low | `terser-webpack-plugin` |  | `schema-utils`, `webpack` |
| low | `webpack` |  | [GHSA-8fgc-7cc6-rx7x](https://github.com/advisories/GHSA-8fgc-7cc6-rx7x), [GHSA-38r7-794h-5758](https://github.com/advisories/GHSA-38r7-794h-5758), `terser-webpack-plugin` |
| low | `webpack-subresource-integrity` |  | `webpack` |
