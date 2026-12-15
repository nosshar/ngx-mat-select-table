# Contributing

Target `main` for current development. Include the Angular major, browser and a minimal example when filing a bug. For security issues, follow [private reporting guidance](SECURITY.md).

## Merging a pull request

Use a feature branch and open a pull request for changes to `main`, `angular-21` or `angular-22`. Resolve review conversations and keep the branch up to date with its target. If the target changes, update your branch and wait for the `library` check in **Angular checks** to pass again.

Use **Squash and merge**. Authors with merge permission can merge their own pull requests once these requirements are met. A second reviewer's approval is optional.

## Local checks

Use the Node version in `.nvmrc` and npm version in `package.json` for the selected branch. Run from a clean checkout. Angular 8–20 unit tests need Chrome or Chromium. Set `CHROME_BIN` if the launcher cannot find the executable.

```sh
npm ci --ignore-scripts
npm run lint
npm test
npm run build
npm run build-lib
npm run verify:package
```

`npm start` runs the demo. The production demo imports source code. Package verification additionally packs the built library, installs the archive in a temporary consumer outside the checkout, and compiles a reactive form with Angular's compiler. The archive and consumer lockfile go in `artifacts/`. The Angular 8 verifier also exercises the legacy Git layout.

## Browser tests

Build the demo first. Use Node 24.15.0 for the separate Playwright project, even when the library requires an older Node version. Start in the repository root.

```sh
npm ci --prefix e2e
cd e2e
npx playwright install chromium
npm test
```

## Before opening a pull request

- Add a regression test for each changed behavior. Exercise the public form value and visible panel. For example, start with `[3, 5, 7]`, filter out selected rows, select a new row, then clear the filter and check that every selected ID appears once.
- For keyboard or layout changes, check focus return, sorting, sticky headers and scrolling in a real browser. Include a screenshot for visible changes.
- For dependency changes, keep Angular, Material and CDK on the same major. Review the lockfile and compare audit findings for the workspace and consumer. Explain any remaining risk.
- Keep generated coverage, archives and local browser reports out of commits. The tracked `dist-lib` directory on Angular 8 is part of the legacy Git installation.
- Summarize what changed, which checks you ran and any failures. Update [the migration guide](MIGRATION.md) for changes that affect callers.
