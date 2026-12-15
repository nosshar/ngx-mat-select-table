# ngx-mat-select-table for Angular 8

This branch preserves the original Angular Material select with an embedded table and `ngx-mat-select-search`. Use it to reproduce an existing application or start a migration. Angular 8 is past end of life. This checkpoint receives no ongoing security fixes. For maintained versions, see [main](https://github.com/nosshar/ngx-mat-select-table/tree/main).

## Existing Git installations

`master` retains the legacy Git package layout. `angular-8` is the corresponding version branch. You can pin `#v8.0.0` in place of `#master` for reproducible installs.

```sh
npm install --ignore-scripts "nosshar/ngx-mat-select-table#master" ngx-mat-select-search@2.2.0
```

Use Angular 8, Material and CDK 8, and RxJS 6.6.7. Include a Material theme, import `BrowserAnimationsModule` in your app, and add `ReactiveFormsModule` and `NgxMatSelectTableModule` to the imports of the module declaring the form.

```ts
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  MatSelectTableDataSource, MatSelectTableRow, NgxMatSelectTableModule
} from 'ngx-mat-select-table/dist-lib';

interface City extends MatSelectTableRow {
  name: string;
}

export class CityPickerComponent {
  readonly ids = new FormControl([3]);
  readonly label = '${name}';
  readonly cities: MatSelectTableDataSource<City> = {
    columns: [
      { key: 'id', name: 'ID', sortable: false, filter: { type: 'number' } },
      { key: 'name', name: 'City', sortable: true,
        filter: { type: 'string', comparator: 'containsIgnoreCase' } }
    ],
    data: [{ id: 3, name: 'Tbilisi' }, { id: 5, name: 'Prague' }]
  };
}
```

Use the fields above in your component and bind them in its template.

```html
<ngx-mat-select-table [formControl]="ids" [dataSource]="cities"
  [multiple]="true" [overallSearchEnabled]="true" [overallSearchVisible]="false"
  [customTriggerLabelTemplate]="label"
  [matSelectConfigurator]="{ placeholder: 'Cities' }"
  [matSelectSearchConfigurator]="{ placeholderLabel: 'Find a city' }">
</ngx-mat-select-table>
```

## Legacy behavior and limits

- Use unique string or numeric IDs. Multiple selection writes arrays. Single selection writes one ID or `null`. Set `labelForNullValue` to offer a clear row in single mode.
- Recreate the component when changing `multiple`. Reset the form value to match the new mode. The [demo](src/app/app.component.ts) shows how.
- Use `string` or `number` for header filters. Number inputs accept digits only. Set the string comparator explicitly when case matters.
- `resetFiltersOnOpen` and `resetSortOnOpen` default to `true`. Listen for `(close)` to detect dismissal and use `valueChanges` for the selected IDs.
- The legacy control depends on Material 8 option handling, focus management and panel styles. Keep Material and CDK on this major. See the [migration guide](MIGRATION.md) before upgrading.

## Build an archive

Use an isolated environment with Node 10.24.1 and npm 6.14.18. Keep the old development server private.

```sh
npm ci --ignore-scripts
npm run build-lib
npm run verify:package
```

The verifier compiles two temporary applications. The Git layout uses `ngx-mat-select-table/dist-lib`. The library archive `artifacts/ngx-mat-select-table-8.0.0.tgz` uses the root import `ngx-mat-select-table`. Match the import to the installed package.

[Changes](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Dependency audit](AUDIT.md) · [MIT license](LICENSE)
