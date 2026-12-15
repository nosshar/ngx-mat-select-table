# Migration guide

Choose the library major that matches your Angular application. `main` tracks Angular 22. `master` keeps the Angular 8 Git package. Every major from 8 through 22 has an `angular-N` branch and a `vN.0.0` source tag. Versions 8–20 are historical checkpoints. Target Angular 21 or 22 for a maintained application.

## Upgrade one major at a time

1. Save a working application commit, its lockfile and the current library archive. Record the expected form values for single selection, multiple selection and reset.
2. Follow the [Angular Update Guide](https://angular.dev/update-guide) for the next major with Angular Material selected. Check [Node, TypeScript and RxJS compatibility](https://angular.dev/reference/versions). Keep Angular, CDK and Material on matching majors.
3. In a separate checkout of the target library tag, use its `.nvmrc` and `package.json` tool versions. Run `npm ci --ignore-scripts`, `npm run build-lib` and `npm run verify:package`.
4. Copy the new `artifacts/ngx-mat-select-table-N.0.0.tgz` into the application's `vendor/` folder. Replace the previous dependency with the new archive and update the application lockfile. For example, an Angular 22 application uses `npm install --ignore-scripts ./vendor/ngx-mat-select-table-22.0.0.tgz`.
5. Compile the application, run its tests and check the picker in a browser. Commit the working pair before upgrading again. If a step fails, restore the last working application, lockfile and archive together.

## Moving from Angular 8 to 9

This is the main application-facing change. Keep the `ngx-mat-select-table` selector and reactive forms bindings.

```diff
-import { NgxMatSelectTableModule } from 'ngx-mat-select-table/dist-lib';
+import { NgxMatSelectTableModule } from 'ngx-mat-select-table';
```

| Existing integration | Action in version 9 and later |
| --- | --- |
| Git dependency on `#master` | Install the local library archive. Remove `ngx-mat-select-search` if no other component needs it. |
| Configuration passed directly to Material or the search component | Use `MatSelectTableConfig` and `MatSelectTableSearchConfig`. Set the value and validators through the form control. |
| Custom styles targeting Material select internals | The picker uses a CDK overlay. Supply `panelClass` or `panelWidth` and place overlay styles in a global stylesheet. |
| `dataSource.data.push(...)` or edits to existing records | Replace `dataSource` with a new object or call `refresh()` after editing. |
| Case-sensitive string filters | Specify `comparator: 'equals'`. The default for `string` is `equalsIgnoreCase`. |
| Rows with missing or duplicate IDs | Use distinct string or number IDs. `null` is reserved for clearing single selection. In multiple mode `''` is the reset row when `resetOptionAction` is set. |

## Later checkpoints

- **13.0.0** moves the library to partial Ivy compilation and RxJS 7. Check the library peer ranges before installing.
- **17.0.0** adds a standalone component import. Existing module-based forms can keep `NgxMatSelectTableModule`.
- **21.0.0 and 22.0.0** use Vitest in this repository. Your application's test runner is independent of the library's build.

## Verify each step

Check initial and programmatic values, disabled and touched states, null reset, label templates and filter predicates. Filter a multiple selection, select another row, then clear the filter. Hidden IDs should return once each. Sort the table and use the keyboard to confirm that the highlighted row and emitted ID agree. Check Escape, focus return, narrow screens and long lists.
