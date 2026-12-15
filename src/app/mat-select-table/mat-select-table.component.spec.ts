import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ChangeDetectionStrategy, Component, ViewChild} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {Sort} from '@angular/material/sort';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {
  MatSelectTableComponent, MatSelectTableConfig, MatSelectTableDataSource, MatSelectTableRow,
  MatSelectTableSearchConfig, MatSelectTableValue, NgxMatSelectTableModule
} from './public_api';
import {MatSelectTableHarness} from './mat-select-table.harness';

interface Person extends MatSelectTableRow {
  name: string;
  city: string;
}

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [ReactiveFormsModule, NgxMatSelectTableModule],
  template: `
    <ngx-mat-select-table [formControl]="control" [dataSource]="source" [multiple]="multiple"
      [matSelectConfigurator]="config" [matSelectSearchConfigurator]="search"
      [overallSearchEnabled]="searchEnabled" [overallSearchVisible]="searchVisible"
      [resetFiltersOnOpen]="resetFilters" [resetSortOnOpen]="resetSort"
      [defaultSort]="defaultSort" [triggerLabelSort]="labelSort"
      [customTriggerLabelFn]="labelFn" [customTriggerLabelTemplate]="labelTemplate"
      [labelForNullValue]="nullLabel" [resetOptionAction]="resetAction"
      (close)="closed.push($event)"></ngx-mat-select-table>
  `
})
class HostComponent {
  @ViewChild(MatSelectTableComponent, {static: true}) table!: MatSelectTableComponent;
  control = new FormControl(null as MatSelectTableValue);
  multiple = false;
  searchEnabled = false;
  searchVisible = true;
  resetFilters = true;
  resetSort = true;
  closed: boolean[] = [];
  defaultSort?: Sort;
  labelSort?: Sort;
  labelTemplate = '${name}';
  labelFn?: (rows: MatSelectTableRow[]) => string;
  nullLabel?: string;
  resetAction?: () => void;
  config: MatSelectTableConfig = {placeholder: 'Pick a person'};
  search: MatSelectTableSearchConfig = {placeholderLabel: 'Find', noEntriesFoundLabel: 'No matches'};
  source: MatSelectTableDataSource<Person> = {
    columns: [
      {key: 'id', name: 'ID', filter: {type: 'number'}},
      {key: 'name', name: 'Name', sortable: true, filter: {type: 'string', comparator: 'startsWithIgnoreCase'}},
      {key: 'city', name: 'City', sortable: true}
    ],
    data: [
      {id: 2, name: 'Ben', city: 'Rome'},
      {id: 0, name: 'Ana', city: 'Oslo'},
      {id: 1, name: 'Ada', city: 'Paris'}
    ]
  };
}

describe('MatSelectTableComponent in a reactive form', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let table: MatSelectTableHarness;
  let trigger: HTMLButtonElement;
  let changes: MatSelectTableValue[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent, NoopAnimationsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    changes = [];
  });

  afterEach(() => fixture.destroy());

  async function render(initial: MatSelectTableValue = null): Promise<void> {
    host.control.setValue(initial);
    host.control.valueChanges.subscribe(value => changes.push(value));
    fixture.detectChanges();
    trigger = fixture.nativeElement.querySelector('button.nmst-trigger');
    table = await TestbedHarnessEnvironment.loader(fixture).getHarness(MatSelectTableHarness);
  }

  function panel(): HTMLElement {
    const dialog = document.getElementById(trigger.getAttribute('aria-controls') || '');
    if (!dialog) { throw new Error('Missing overlay for the active trigger'); }
    return dialog;
  }

  function element<T extends HTMLElement = HTMLElement>(selector: string): T {
    const match = panel().querySelector<T>(selector);
    if (!match) { throw new Error('Missing panel element: ' + selector); }
    return match;
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function updateHost(changes: Partial<HostComponent>): void {
    Object.assign(host, changes);
    // Direct writes to the test host do not schedule a zoneless change detection pass.
    fixture.changeDetectorRef.markForCheck();
  }

  function typeIn(selector: string, text: string): void {
    const input = element<HTMLInputElement>(selector);
    input.value = text;
    input.dispatchEvent(new Event('input', {bubbles: true}));
  }

  async function key(target: HTMLElement, name: string): Promise<void> {
    target.dispatchEvent(new KeyboardEvent('keydown', {key: name, bubbles: true, cancelable: true}));
    await settle();
  }

  it('writes without feedback and sends one change, touch and close on selection', async () => {
    await render(2);
    expect(await table.triggerText()).toContain('Ben');
    host.control.setValue(0, {emitEvent: false});
    expect(await table.triggerText()).toContain('Ana');
    expect(changes).toEqual([]);
    expect(host.control.touched).toBe(false);
    await table.open();
    expect(await table.rowIds(true)).toEqual(['0']);
    await table.selectRow(2);
    expect(host.control.value).toBe(1);
    expect(changes).toEqual([1]);
    expect(host.control.dirty).toBe(true);
    expect(host.control.touched).toBe(true);
    expect(host.closed).toEqual([true]);
    expect(await table.isOpen()).toBe(false);
    host.table.closePanel();
    expect(host.closed).toEqual([true]);
    host.control.reset();
    expect(await table.triggerText()).toContain('Pick a person');
  });

  it('prevents opening while disabled and closes on disable without a user touch', async () => {
    host.control.disable();
    await render();
    expect(trigger.disabled).toBe(true);
    host.table.open();
    expect(await table.isOpen()).toBe(false);
    host.control.enable({emitEvent: false});
    await table.open();
    expect(await table.isOpen()).toBe(true);
    host.control.disable({emitEvent: false});
    expect(await table.isOpen()).toBe(false);
    expect(host.control.touched).toBe(false);
    expect(changes).toEqual([]);
  });

  it('supports a synthetic null option in single mode', async () => {
    host.nullLabel = 'No person';
    await render(2);
    await table.open();
    expect(await table.rowIds()).toEqual(['null', '2', '0', '1']);
    expect(element('tr.nmst-row').textContent).toContain('No person');
    await table.selectRow(0);
    expect(changes).toEqual([null]);
    expect(await table.triggerText()).toContain('Pick a person');
    expect(host.source.data.length).toBe(3);
  });

  it('distinguishes numeric and string IDs and never mutates previous form values', async () => {
    host.multiple = true;
    host.nullLabel = 'No person';
    host.source.data.push({id: '1', name: 'Leo', city: 'Paris'});
    const initial = [1];
    Object.freeze(initial);
    await render(initial);
    await table.open();
    expect(await table.rowIds()).toEqual(['2', '0', '1', '1']);
    expect(await table.rowIds(true)).toEqual(['1']);
    await table.selectRow(3);
    expect(host.control.value).toEqual([1, '1']);
    await table.selectRow(2);
    expect(host.control.value).toEqual(['1']);
    expect(await table.triggerText()).toContain('Leo');
    await table.selectRow(3);
    expect(changes).toEqual([[1, '1'], ['1'], []]);
    expect(initial).toEqual([1]);
    expect(await table.isOpen()).toBe(true);
    await table.close();
    expect(host.control.touched).toBe(true);
  });

  it('resets exactly once after the last deselection or explicit empty-string action', async () => {
    host.multiple = true;
    const resets: MatSelectTableValue[] = [];
    host.resetAction = () => resets.push(host.control.value);
    host.source.data.push({id: '', name: 'Reset', city: ''});
    await render([2]);
    await table.open();
    await table.selectRow(0);
    await table.selectRow(1);
    await table.selectRow(3);
    expect(changes).toEqual([[], [0], []]);
    expect(resets).toEqual([[], []]);
  });

  it('resolves values when data arrives, refreshes labels and leaves caller arrays intact', async () => {
    const people = host.source.data;
    host.source = {columns: host.source.columns, data: []};
    await render(2);
    updateHost({source: {columns: host.source.columns, data: people}});
    await settle();
    expect(await table.triggerText()).toContain('Ben');
    expect(people.push).toBe(Array.prototype.push);
    people.splice(0, 1, {id: 2, name: 'Lee', city: 'Rome'});
    host.table.refresh();
    expect(await table.triggerText()).toContain('Lee');
    expect(changes).toEqual([]);
    expect(host.control.value).toBe(2);
  });

  it('honours label sorting and callback precedence without interpreting the result as HTML', async () => {
    host.multiple = true;
    host.labelSort = {active: 'name', direction: 'asc'};
    await render([2, 1]);
    expect(await table.triggerText()).toContain('Ada, Ben');
    updateHost({labelFn: rows => '<strong>' + rows.length + '</strong>'});
    await settle();
    expect(trigger.textContent).toContain('<strong>2</strong>');
    expect(trigger.querySelector('strong')).toBeNull();
    expect(host.control.value).toEqual([2, 1]);
  });

  // Waiting for an observed result also works in zoneless TestBed, where RxJS
  // debounce timers are not pending Angular tasks.
  async function waitForRows(count: number): Promise<void> {
    const deadline = Date.now() + 2000;
    do {
      await settle();
      if (panel().querySelectorAll('tr.nmst-row').length === count) { return; }
      await new Promise(resolve => setTimeout(resolve, 10));
    } while (Date.now() < deadline);
    throw new Error('Expected ' + count + ' rows, got ' + (await table.rowIds()).join(', '));
  }

  it('filters by multiple columns without dropping a hidden selection and resets on reopen', async () => {
    host.multiple = true;
    await render([2]);
    await table.open();
    typeIn('.nmst-filter[data-column="name"]', 'a');
    typeIn('.nmst-filter[data-column="id"]', '0');
    await waitForRows(1);
    expect(await table.rowIds()).toEqual(['0']);
    await table.selectRow(0);
    expect(changes).toEqual([[2, 0]]);
    await table.close();
    await table.open();
    expect(await table.rowIds(true)).toEqual(['2', '0']);
    expect(element<HTMLInputElement>('.nmst-filter[data-column="name"]').value).toBe('');
  });

  it('searches the whole table, shows a custom empty state and switches to column filters', async () => {
    host.searchEnabled = true;
    await render();
    await table.open();
    const input = element<HTMLInputElement>('.nmst-search');
    expect(input.placeholder).toBe('Find');
    expect(document.activeElement).toBe(input);
    typeIn('.nmst-search', 'Z');
    typeIn('.nmst-search', 'rIs');
    await waitForRows(1);
    expect(await table.rowIds()).toEqual(['1']);
    typeIn('.nmst-search', 'unknown');
    await waitForRows(0);
    expect(element('.nmst-empty').textContent).toContain('No matches');
    await table.clearSearch();
    await waitForRows(3);
    expect(input.value).toBe('');
    await table.toggleSearch();
    expect(element('.nmst-filter[data-column="name"]')).toBeTruthy();
    typeIn('.nmst-filter[data-column="name"]', 'an');
    await waitForRows(1);
    expect(await table.rowIds()).toEqual(['0']);
    await table.toggleSearch();
    await waitForRows(3);
    expect(element<HTMLInputElement>('.nmst-search').value).toBe('');
    expect(changes).toEqual([]);
  });

  it('preserves sorting and filters when requested, then drops removed column filters', async () => {
    host.resetSort = false;
    host.resetFilters = false;
    host.searchEnabled = true;
    host.searchVisible = false;
    await render();
    await table.open();
    typeIn('.nmst-filter[data-column="name"]', 'a');
    await waitForRows(2);
    await table.sortBy('name');
    expect(await table.rowIds()).toEqual(['1', '0']);
    await table.close();
    await table.open();
    expect(await table.rowIds()).toEqual(['1', '0']);
    updateHost({source: {columns: host.source.columns.slice(0, 1), data: host.source.data}});
    await waitForRows(3);
    expect(panel().querySelector('.nmst-filter[data-column="name"]')).toBeNull();
  });

  it('resets manual sort to the default direction without writing to frozen inputs', async () => {
    host.defaultSort = {active: 'name', direction: 'asc'};
    Object.freeze(host.source.data);
    host.source.data.forEach(row => Object.freeze(row));
    await render();
    await table.open();
    expect(await table.rowIds()).toEqual(['1', '0', '2']);
    await table.sortBy('name');
    expect(await table.rowIds()).toEqual(['2', '0', '1']);
    await table.close();
    await table.open();
    expect(await table.rowIds()).toEqual(['1', '0', '2']);
    expect(host.defaultSort.direction).toBe('asc');
    expect(changes).toEqual([]);
  });

  it('ignores arbitrary configuration keys and keeps control ownership with the form', async () => {
    host.config = {
      placeholder: 'Choose', panelClass: ['customer-panel'], ariaLabel: 'People', required: true,
      multiple: true, formControl: new FormControl(), open: null, writeValue: null
    } as MatSelectTableConfig;
    await render();
    expect(trigger.getAttribute('aria-label')).toBe('People');
    expect(await table.triggerText()).toContain('Choose');
    await table.open();
    expect(panel().closest('.customer-panel')).toBeTruthy();
    await table.selectRow(0);
    expect(changes).toEqual([2]);
  });

  it('removes the dialog and pending listeners on destroy while filtering', async () => {
    await render();
    await table.open();
    const dialog = panel();
    typeIn('.nmst-filter[data-column="name"]', 'Ada');
    fixture.destroy();
    expect(document.body.contains(dialog)).toBe(false);
    expect(changes).toEqual([]);
    expect(host.closed).toEqual([]);
  });

  it('tracks the selected row, clamps keyboard movement and selects with Enter', async () => {
    await render(0);
    trigger.focus();
    await key(trigger, 'ArrowDown');
    const active = () => element('tr.nmst-row[tabindex="0"]');
    expect(document.activeElement).toBe(active());
    expect(active().getAttribute('data-id')).toBe('0');
    await key(active(), 'Home');
    await key(active(), 'ArrowUp');
    expect(active().getAttribute('data-id')).toBe('2');
    await key(active(), 'End');
    await key(active(), 'ArrowDown');
    expect(active().getAttribute('data-id')).toBe('1');
    await key(active(), 'ArrowUp');
    await key(active(), 'ArrowDown');
    await key(active(), 'Enter');
    expect(changes).toEqual([1]);
    expect(document.activeElement).toBe(trigger);
    expect(await table.isOpen()).toBe(false);
  });

  it('lets search hand focus to rows, ignores repeated keys and closes on Escape', async () => {
    host.multiple = true;
    host.searchEnabled = true;
    host.search = {preventHomeEndKeyPropagation: true, disableScrollToActiveOnOptionsChanged: true};
    await render([0]);
    await key(trigger, 'ArrowUp');
    const search = element('.nmst-search');
    await key(search, 'Home');
    await key(search, 'End');
    expect(document.activeElement).toBe(search);
    await key(search, 'ArrowDown');
    const row = element('tr.nmst-row');
    expect(document.activeElement).toBe(row);
    row.dispatchEvent(new KeyboardEvent('keydown', {key: ' ', repeat: true, bubbles: true}));
    await key(row, 'Tab');
    expect(changes).toEqual([]);
    await key(row, ' ');
    expect(changes).toEqual([[0, 2]]);
    expect(await table.isOpen()).toBe(true);
    await key(row, 'Escape');
    expect(document.activeElement).toBe(trigger);
    expect(host.closed).toEqual([true]);
  });

  it('allows initial row focus instead of search and closes via the backdrop without changes', async () => {
    host.searchEnabled = true;
    host.search = {disableInitialFocus: true};
    await render(1);
    await table.open();
    expect(document.activeElement).toBe(element('tr.nmst-row[aria-selected="true"]'));
    const backdrop = document.querySelector<HTMLElement>('.cdk-overlay-backdrop');
    if (!backdrop) { throw new Error('Expected an overlay backdrop'); }
    backdrop.click();
    await settle();
    expect(host.closed).toEqual([true]);
    expect(host.control.touched).toBe(true);
    expect(document.activeElement).toBe(trigger);
    expect(changes).toEqual([]);
  });

  it('does not fire a change when the user reselects the current single value', async () => {
    await render(2);
    await table.open();
    await table.selectRow(0);
    expect(changes).toEqual([]);
    expect(host.closed).toEqual([true]);
    expect(host.control.dirty).toBe(false);
  });

  it('handles blur, live disabling through configuration and zero options', async () => {
    host.source = {columns: [], data: []};
    await render();
    trigger.focus();
    trigger.blur();
    expect(host.control.touched).toBe(true);
    host.control.markAsUntouched();
    await table.open();
    expect(await table.rowIds()).toEqual([]);
    expect(document.activeElement).toBe(panel());
    updateHost({config: {disabled: true}});
    await settle();
    expect(trigger.disabled).toBe(true);
    expect(await table.isOpen()).toBe(false);
    expect(host.control.touched).toBe(false);
  });

  it('tracks valid columns and select choices across input updates', async () => {
    host.source.columns.push({key: 'city', name: 'Duplicate'}, {key: '_selection', name: 'Reserved'});
    host.source.columns[2].filter = {type: 'select-multiple'};
    host.source.data.push({id: 4, name: 'Cal', city: 'Rome'});
    await render();
    await table.open();
    expect(host.table.tableColumns).toEqual(['_selection', 'id', 'name', 'city']);
    expect(host.table.selectOptions.get('city')).toEqual(['Rome', 'Oslo', 'Paris']);
    host.table.filterFormControl('city').setValue(['Rome', 'Oslo']);
    await waitForRows(3);
    expect(await table.rowIds()).toEqual(['2', '0', '4']);
    updateHost({source: {columns: host.source.columns.slice(0, 3), data: host.source.data.slice(0, 3)}});
    await waitForRows(2);
    expect(await table.rowIds()).toEqual(['2', '0']);
  });

  it('supports changing modes without sending output during an input update', async () => {
    host.multiple = true;
    await render([2, 1]);
    updateHost({multiple: false, nullLabel: 'None'});
    await settle();
    expect(await table.triggerText()).toContain('Ben');
    await table.open();
    expect(await table.rowIds(true)).toEqual(['2']);
    expect(changes).toEqual([]);
  });
});
