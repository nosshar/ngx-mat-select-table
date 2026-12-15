import {Component} from '@angular/core';
import {FormControl} from '@angular/forms';
import {Sort} from '@angular/material/sort';
import {
  MatSelectTableColumn, MatSelectTableConfig, MatSelectTableDataSource, MatSelectTableRow,
  MatSelectTableSearchConfig, MatSelectTableValue
} from './mat-select-table/public_api';

interface DataRow extends MatSelectTableRow {
  id: number;
  name: string;
  address: string;
}

const originalRows: DataRow[] = [
  {id: 1, name: 'Test', address: 'Moscow'},
  {id: 2, name: 'Test #2', address: 'St. Petersburg'},
  {id: 3, name: 'Test #3', address: 'Yekaterinburg'},
  {id: 4, name: 'Test #4', address: 'Samara'},
  {id: 5, name: 'Test #5', address: 'Saratov'},
  {id: 6, name: 'Test #6', address: 'Venice'},
  {id: 7, name: 'Test #7', address: 'Prague'},
  {id: 8, name: 'Test #8', address: 'Washington'},
  {id: 9, name: 'Test #9', address: 'Detroit'}
];

const columns: MatSelectTableColumn[] = [
  {key: 'id', name: 'Identifier', sortable: false, filter: {type: 'number'}},
  {key: 'name', name: 'Name', sortable: true, filter: {type: 'string', comparator: 'startsWithIgnoreCase'}},
  {
    key: 'address', name: 'Address', sortable: true,
    filter: {
      type: 'string',
      comparatorFn: (cell: string, query: string) => cell.toLowerCase().includes(query.toLowerCase())
    }
  }
];

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly selectConfig: MatSelectTableConfig = {
    placeholder: 'Select records', ariaLabel: 'Records', panelWidth: 600
  };
  readonly searchConfig: MatSelectTableSearchConfig = {
    placeholderLabel: 'Search all columns', type: 'text', noEntriesFoundLabel: 'No entries found',
    preventHomeEndKeyPropagation: true, clearIcon: 'close'
  };
  readonly defaultSort: Sort = {active: 'address', direction: 'asc'};
  readonly presets = [
    {label: 'ID', template: ''},
    {label: 'ID + name', template: '#${id}. ${name}'},
    {label: 'Full details', template: '#${id}. ${name} (${address})'}
  ];

  control: FormControl = new FormControl([3, 5, 7]);
  multiple = true;
  overallSearchEnabled = true;
  overallSearchVisible = false;
  resetSortOnOpen = true;
  resetFiltersOnOpen = true;
  customTriggerLabelTemplate = '';
  additionalRows = 0;
  dataSource: MatSelectTableDataSource<DataRow> = {columns, data: originalRows};

  get formValue(): string { return JSON.stringify(this.control.value); }

  get selectedRows(): DataRow[] {
    const value: MatSelectTableValue = this.control.value;
    const ids = Array.isArray(value) ? value : [value];
    return ids.map(id => this.dataSource.data[Number(id) - 1]).filter(Boolean);
  }

  switchMode(multiple: boolean): void {
    this.multiple = multiple;
    this.control = new FormControl(null);
  }

  setAdditionalRows(input: HTMLInputElement): void {
    const count = Math.min(10000, Math.max(0, Math.floor(input.valueAsNumber || 0)));
    if (input.value && input.valueAsNumber !== count) { input.value = String(count); }
    if (count === this.additionalRows) { return; }
    this.additionalRows = count;
    const data = originalRows.slice();
    for (let i = 0; i < count; i++) {
      const id = data.length + 1;
      data.push({id, name: 'Test #' + id, address: originalRows[i % originalRows.length].address});
    }
    this.dataSource = {columns, data};
    // The demo discards IDs for generated rows removed by the user.
    const value = this.control.value;
    if (Array.isArray(value)) {
      this.control.setValue(value.filter(id => id <= data.length));
    } else if (value != null && value > data.length) {
      this.control.setValue(null);
    }
  }

  reset(): void {
    this.multiple = true;
    this.control = new FormControl([3, 5, 7]);
    this.overallSearchEnabled = true;
    this.overallSearchVisible = false;
    this.resetSortOnOpen = true;
    this.resetFiltersOnOpen = true;
    this.customTriggerLabelTemplate = '';
    this.additionalRows = 0;
    this.dataSource = {columns, data: originalRows};
  }
}
