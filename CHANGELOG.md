# Changelog

The library major follows the Angular major. Tags `v8.0.0` through `v22.0.0` identify source checkpoints. Build the archive from the matching checkout using the [installation guide](README.md).

## 22.0.0

- Align the project with Angular 22, Material and CDK 22, and TypeScript 6.
- Build the library through the Angular CLI library target.

## 21.0.0

- Move the demo and unit tests to the Angular build package. Use Vitest with jsdom for unit tests and Playwright for browser interactions.
- Run the demo without Zone.js.

## 17.0.0 through 20.0.0

- Offer a standalone `MatSelectTableComponent` alongside `NgxMatSelectTableModule`.
- Switch the demo to the application builder. Each branch pins its own compatible Angular, Material, CDK and TypeScript versions.

## 13.0.0 through 16.0.0

- Build the library in partial Ivy mode and move to RxJS 7.
- Update the demo and table styles with the Material toolchain.

## 9.0.0 through 12.0.0

- **Breaking change.** Install the built library archive and import from `ngx-mat-select-table`. Remove `/dist-lib` from application imports.
- Move selection and keyboard navigation to a CDK overlay with Material table and sort. Built-in search replaces `ngx-mat-select-search`.
- Add typed presentation options, select filters, stable sorting and explicit `refresh()` for edits made in place. See [migration details](MIGRATION.md).
- Introduce CDK harness tests and move linting to ESLint in version 12.

## 8.0.0

- Retain the Git installation on `master`, including the `/dist-lib` entry point.
- Preserve hidden selections and previously emitted form values. Handle missing configuration and late data, and observe array edits without replacing array methods.
- Add reactive form and overlay tests. Replace the generated Protractor example with Playwright scenarios.

See [the dependency audit](AUDIT.md) for branch-specific findings and limitations.
