# ngx-mat-select-table for Angular 19

Select one or more records from a sortable, searchable Angular Material table. Your form stores row IDs. Filtering the table keeps earlier selections, including rows that are temporarily hidden.

## Install

Use the library major matching your application's Angular, Material and CDK major. The project distributes these versions as locally built archives. They have no npm registry release.

1. Check out `angular-19` or its `v19.0.0` tag. Use the Node version in `.nvmrc` and the npm version in `package.json`.
2. In the library checkout, build and verify the package.

```sh
npm ci --ignore-scripts
npm run build-lib
npm run verify:package
```

3. Copy `artifacts/ngx-mat-select-table-19.0.0.tgz` to the application's `vendor/` folder. Run this command from the application root.

```sh
npm install --ignore-scripts ./vendor/ngx-mat-select-table-19.0.0.tgz
```

Keep the archive available to CI alongside the application lockfile. Check [the library manifest](src/app/mat-select-table/package.json) for peer ranges. Include a global Angular Material theme in your app.

## Bind a reactive form

Add `ReactiveFormsModule` and `NgxMatSelectTableModule` to the imports of the module that owns your form. From version 17 you can also import `MatSelectTableComponent` directly in a standalone component.

```ts
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMatSelectTableModule } from 'ngx-mat-select-table';
```

Use a unique string or number for each row ID. Here is an example of the fields to add to your component.

```ts
import { FormControl } from '@angular/forms';
import { MatSelectTableDataSource, MatSelectTableRow } from 'ngx-mat-select-table';

interface City extends MatSelectTableRow {
  id: number;
  name: string;
}

export class CityPickerComponent {
  readonly cities: MatSelectTableDataSource<City> = {
    columns: [
      { key: 'id', name: 'ID', filter: { type: 'number' } },
      { key: 'name', name: 'City', sortable: true,
        filter: { type: 'string', comparator: 'containsIgnoreCase' } }
    ],
    data: [{ id: 3, name: 'Tbilisi' }, { id: 5, name: 'Prague' }]
  };
  readonly city = new FormControl(3);
  readonly destinations = new FormControl([3, 5]);
  readonly label = '${name}';
}
```

The first picker writes one ID or `null`. The second writes an array of IDs.

```html
<ngx-mat-select-table [formControl]="city" [dataSource]="cities"
  [customTriggerLabelTemplate]="label" labelForNullValue="No city"
  [matSelectConfigurator]="{ placeholder: 'City', ariaLabel: 'City' }">
</ngx-mat-select-table>

<ngx-mat-select-table [formControl]="destinations" [dataSource]="cities"
  [multiple]="true" [overallSearchEnabled]="true"
  [customTriggerLabelTemplate]="label"
  [matSelectConfigurator]="{ placeholder: 'Destinations', panelWidth: 480 }"
  [matSelectSearchConfigurator]="{ placeholderLabel: 'Find a city' }">
</ngx-mat-select-table>
```

Open the picker with Enter, Up or Down. From global search, press Down to enter the table. Navigate rows with Up, Down, Home and End. Enter or Space selects a row. Escape closes the panel and returns focus to the trigger.

## Component reference

| Binding | Behavior |
| --- | --- |
| `dataSource` | Supply `{ columns, data }`. Use unique column keys and reserve `_selection` for the control. Replace the source object after edits or call `refresh()` on the component. |
| `multiple` | Defaults to `false`. Numeric `3` and string `'3'` are distinct IDs. |
| `labelForNullValue` | Adds a row to clear a single selection. Reserve `null` for this purpose. |
| `resetOptionAction` | In multiple mode, a row with ID `''` clears selection when this callback is set. The callback also runs when the last item is deselected. |
| `overallSearchEnabled`, `overallSearchVisible` | Global search is off by default. When enabled, it opens first unless visibility is `false`. Switching search modes clears filters. |
| `resetFiltersOnOpen`, `resetSortOnOpen` | Both default to `true`. Set either to `false` to preserve that state between openings. |
| `defaultSort`, `triggerLabelSort` | Use a Material `Sort` with `active` column key and `direction`. Table and label order are independent. |
| `customTriggerLabelTemplate`, `customTriggerLabelFn` | Placeholders such as `${name}` resolve row fields. A function receiving selected rows takes precedence. The result renders as text. |
| `matSelectConfigurator` | `MatSelectTableConfig` controls the placeholder, accessible label, disabled state, width and panel class. Numeric widths use pixels. Use form validators for required fields. |
| `matSelectSearchConfigurator` | `MatSelectTableSearchConfig` controls search labels, initial focus, clear icon and status text. |
| `(close)` | Emits `true` when the panel closes. Observe `FormControl.valueChanges` for selection changes. |

Column filters combine with AND. Use `string`, `number`, `select`, `select-binary` or `select-multiple`. String filters default to `equalsIgnoreCase`. Choose `equals`, `contains` or `startsWith`, or append `IgnoreCase` for case-insensitive matching. A `comparatorFn(cell, query, row)` overrides built-in comparison. Global search matches text across displayed columns and takes precedence while visible.

Run `npm start` in the checkout to try the [demo](src/app/app.component.html). It shows the form value as you select, filter and sort.

## Version guide

`main` tracks Angular 22. `master` preserves the Angular 8 Git installation. Versions 21 and 22 receive maintenance. Versions 8–20 are historical migration checkpoints with one-time verification only.

| Angular | CLI | Material & CDK | TypeScript | Node | npm | Branch |
|---|---|---|---|---|---|---|
| 8.2.14 | 8.3.29 | 8.2.3 | 3.5.3 | 10.24.1 | 6.14.18 | [angular-8](https://github.com/nosshar/ngx-mat-select-table/tree/angular-8) |
| 9.1.13 | 9.1.15 | 9.2.4 | 3.8.3 | 12.22.12 | 6.14.18 | [angular-9](https://github.com/nosshar/ngx-mat-select-table/tree/angular-9) |
| 10.2.5 | 10.2.4 | 10.2.7 | 4.0.8 | 12.22.12 | 6.14.18 | [angular-10](https://github.com/nosshar/ngx-mat-select-table/tree/angular-10) |
| 11.2.14 | 11.2.19 | 11.2.13 | 4.1.6 | 12.22.12 | 6.14.18 | [angular-11](https://github.com/nosshar/ngx-mat-select-table/tree/angular-11) |
| 12.2.17 | 12.2.18 | 12.2.13 | 4.3.5 | 14.21.3 | 6.14.18 | [angular-12](https://github.com/nosshar/ngx-mat-select-table/tree/angular-12) |
| 13.4.0 | 13.3.11 | 13.3.9 | 4.6.4 | 14.21.3 | 8.19.4 | [angular-13](https://github.com/nosshar/ngx-mat-select-table/tree/angular-13) |
| 14.3.0 | 14.2.13 | 14.2.7 | 4.8.4 | 14.21.3 | 8.19.4 | [angular-14](https://github.com/nosshar/ngx-mat-select-table/tree/angular-14) |
| 15.2.10 | 15.2.11 | 15.2.9 | 4.9.5 | 16.20.2 | 8.19.4 | [angular-15](https://github.com/nosshar/ngx-mat-select-table/tree/angular-15) |
| 16.2.12 | 16.2.16 | 16.2.14 | 5.1.6 | 16.20.2 | 8.19.4 | [angular-16](https://github.com/nosshar/ngx-mat-select-table/tree/angular-16) |
| 17.3.12 | 17.3.17 | 17.3.10 | 5.4.5 | 18.20.8 | 10.9.4 | [angular-17](https://github.com/nosshar/ngx-mat-select-table/tree/angular-17) |
| 18.2.14 | 18.2.21 | 18.2.14 | 5.5.4 | 22.22.3 | 10.9.4 | [angular-18](https://github.com/nosshar/ngx-mat-select-table/tree/angular-18) |
| 19.2.25 | 19.2.27 | 19.2.19 | 5.8.3 | 22.22.3 | 10.9.4 | [angular-19](https://github.com/nosshar/ngx-mat-select-table/tree/angular-19) |
| 20.3.36 | 20.3.43 | 20.2.14 | 5.9.3 | 24.15.0 | 11.12.0 | [angular-20](https://github.com/nosshar/ngx-mat-select-table/tree/angular-20) |
| 21.2.27 | 21.2.33 | 21.2.14 | 5.9.3 | 24.15.0 | 11.12.0 | [angular-21](https://github.com/nosshar/ngx-mat-select-table/tree/angular-21) |
| 22.3.3 | 22.3.1 | 22.3.3 | 6.0.3 | 24.15.0 | 11.12.0 | [angular-22](https://github.com/nosshar/ngx-mat-select-table/tree/angular-22) |

[Migration guide](MIGRATION.md) · [Changes](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Dependency audit](AUDIT.md) · [MIT license](LICENSE)
