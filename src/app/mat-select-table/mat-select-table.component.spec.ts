import {OverlayContainer} from '@angular/cdk/overlay';
import {Component} from '@angular/core';
import {ComponentFixture, fakeAsync, flush, TestBed, tick} from '@angular/core/testing';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {MatSelect} from '@angular/material/select';
import {Sort} from '@angular/material/sort';
import {By} from '@angular/platform-browser';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {MatSelectTableFilter} from './MatSelectTableFilter';
import {MatSelectTableComponent, MatSelectTableDataSource, MatSelectTableRow, NgxMatSelectTableModule} from './public_api';

interface Row extends MatSelectTableRow {
  name: string;
  score: number;
}

@Component({
  template: `
    <ngx-mat-select-table [dataSource]="source" [formControl]="control" [multiple]="multiple"
      [labelForNullValue]="nullLabel" [resetOptionAction]="reset"
      [overallSearchEnabled]="search" [overallSearchVisible]="showSearch"
      [resetSortOnOpen]="resetSort" [resetFiltersOnOpen]="resetFilters"
      [defaultSort]="sort" [matSelectConfigurator]="selectOptions"
      [matSelectSearchConfigurator]="searchOptions" [customTriggerLabelFn]="label"
      [customTriggerLabelTemplate]="labelTemplate" (close)="closed($event)">
    </ngx-mat-select-table>`
})
class HostComponent {
  control = new FormControl();
  multiple = false;
  nullLabel: string;
  reset: () => void;
  search = false;
  showSearch = false;
  resetSort: boolean;
  resetFilters: boolean;
  sort: Sort;
  selectOptions: any;
  searchOptions: any;
  label: (rows: Row[]) => string;
  labelTemplate: string;
  closed = jasmine.createSpy('closed');
  source: MatSelectTableDataSource<Row> = {
    columns: [
      {key: 'name', name: 'Name', sortable: true, filter: {type: 'string'}},
      {key: 'score', name: 'Score', sortable: true, filter: {type: 'number'}}
    ],
    data: [
      {id: 3, name: 'Alpha', score: 0},
      {id: 5, name: 'alphabet', score: 10},
      {id: 7, name: 'Beta', score: 2},
      {id: 9, name: null, score: 2}
    ]
  };
}

describe('MatSelectTableComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let table: MatSelectTableComponent;
  let select: MatSelect;
  let overlay: OverlayContainer;
  let panel: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NgxMatSelectTableModule, ReactiveFormsModule, NoopAnimationsModule],
      declarations: [HostComponent]
    });
    overlay = TestBed.get(OverlayContainer);
    panel = overlay.getContainerElement();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
    overlay.ngOnDestroy();
  });

  function settle(): void {
    fixture.detectChanges();
    tick(300);
    fixture.detectChanges();
    // CDK keeps a fallback timeout while detaching the overlay backdrop.
    flush();
  }

  function mount(): void {
    settle();
    table = fixture.debugElement.query(By.directive(MatSelectTableComponent)).componentInstance;
    select = fixture.debugElement.query(By.directive(MatSelect)).componentInstance;
  }

  function open(): void {
    select.open();
    settle();
    expect(select.panelOpen).toBe(true);
  }

  function clickRow(index: number, target = 'td:last-child'): void {
    const row = panel.querySelectorAll('tr[mat-row]')[index];
    (row.querySelector(target) as HTMLElement).click();
    settle();
  }

  function ids(): Array<string | number> {
    return table.tableDataSource.map(row => row.id);
  }

  function filter(key: string, value: any): void {
    table.filterFormControl(key).setValue(value);
    settle();
  }

  it('opens without optional configuration, selects once, closes, and marks touched', fakeAsync(() => {
    mount();
    const changes = jasmine.createSpy('changes');
    host.control.valueChanges.subscribe(changes);
    open();
    expect(panel.querySelectorAll('tr[mat-row]').length).toBe(4);
    clickRow(1);
    expect(changes.calls.allArgs()).toEqual([[5]]);
    expect(host.control.value).toBe(5);
    expect(host.control.touched).toBe(true);
    expect(host.closed.calls.allArgs()).toEqual([[true]]);
    expect(select.panelOpen).toBe(false);
  }));

  it('accepts programmatic writes, disable/enable and null resets without feedback', fakeAsync(() => {
    host.nullLabel = 'Clear value';
    host.control.setValue(5);
    mount();
    expect(table.completeRowList).toEqual([host.source.data[1]]);
    host.control.disable();
    select.open();
    expect(select.panelOpen).toBe(false);
    host.control.enable();
    const changes = jasmine.createSpy('changes');
    host.control.valueChanges.subscribe(changes);
    host.control.setValue(7, {emitEvent: false});
    settle();
    expect(select.value).toBe(7);
    expect(changes).not.toHaveBeenCalled();
    open();
    expect(panel.textContent).toContain('Clear value');
    clickRow(0);
    expect(host.control.value).toBeNull();
    expect(table.completeRowList).toEqual([]);
  }));

  it('selects the keyboard-highlighted row in the displayed sort order', fakeAsync(() => {
    host.sort = {active: 'score', direction: 'desc'};
    mount();
    const trigger = fixture.nativeElement.querySelector('mat-select');
    function press(key: string, keyCode: number): void {
      const event = new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true});
      Object.defineProperty(event, 'keyCode', {value: keyCode});
      trigger.dispatchEvent(event);
      settle();
    }
    press('Enter', 13);
    expect(select.panelOpen).toBe(true);
    expect(ids()).toEqual([5, 7, 9, 3]);
    press('Home', 36);
    press('ArrowDown', 40);
    expect(table.tableActiveRow).toBe(1);
    press('Enter', 13);
    expect(host.control.value).toBe(7);
    expect(select.panelOpen).toBe(false);
  }));

  it('keeps hidden selections through filtering without mutating earlier form values', fakeAsync(() => {
    host.multiple = true;
    host.control.setValue([3, 5, 7]);
    mount();
    open();
    filter('score', 2);
    expect(ids()).toEqual([7, 9]);
    clickRow(1, 'mat-option');
    const previous = host.control.value;
    expect(previous).toEqual([3, 5, 7, 9]);
    clickRow(0);
    expect(host.control.value).toEqual([3, 5, 9]);
    expect(previous).toEqual([3, 5, 7, 9]);
    filter('score', '');
    expect(ids()).toEqual([3, 5, 7, 9]);
    expect(select.options.filter(option => option.selected).map(option => option.value)).toEqual([3, 5, 9]);
    host.control.reset();
    settle();
    expect(table.completeRowList).toEqual([]);
  }));

  it('distinguishes numeric and string keys including when a row is hidden', fakeAsync(() => {
    host.multiple = true;
    host.source.data = [
      {id: '3', name: 'hidden', score: 1},
      {id: 3, name: 'visible', score: 2}
    ];
    host.control.setValue(['3', 3]);
    mount();
    open();
    filter('score', 2);
    clickRow(0);
    expect(host.control.value).toEqual(['3']);
  }));

  it('removes the all option when an item is chosen and resets after the final deselection', fakeAsync(() => {
    host.multiple = true;
    host.reset = jasmine.createSpy('reset');
    host.source.data.unshift({id: '', name: 'All', score: null});
    host.control.setValue(['']);
    mount();
    open();
    clickRow(1);
    expect(host.control.value).toEqual([3]);
    expect(host.reset).not.toHaveBeenCalled();
    clickRow(1);
    expect(host.reset).toHaveBeenCalledTimes(1);
    clickRow(0);
    expect(host.reset).toHaveBeenCalledTimes(2);
  }));

  it('allows clearing a multiple selection without a reset callback', fakeAsync(() => {
    host.multiple = true;
    host.control.setValue([3]);
    mount();
    open();
    clickRow(0);
    expect(host.control.value).toEqual([]);
    expect(select.panelOpen).toBe(true);
  }));

  it('honors panel and search options while reserving multiple and form inputs', fakeAsync(() => {
    host.search = true;
    host.selectOptions = {placeholder: 'Pick one', panelClass: 'wide', multiple: true, formControl: 'ignored', open: null};
    host.searchOptions = {placeholderLabel: 'Find', disableScrollToActiveOnOptionsChanged: true, clearSearchInput: false, writeValue: null};
    host.control.setValue(3);
    mount();
    open();
    expect(select.multiple).toBe(false);
    expect(select.placeholder).toBe('Pick one');
    expect(panel.querySelector('.wide.mat-select-search-table-panel')).toBeTruthy();
    table.toggleOverallSearch();
    settle();
    expect(panel.querySelector('ngx-mat-select-search input[autocomplete="off"]').getAttribute('placeholder')).toBe('Find');
    table.overallFilterControl.setValue('BET');
    settle();
    expect(ids()).toEqual([5, 7]);
    table.overallFilterControl.setValue('10');
    settle();
    expect(ids()).toEqual([5]);
    table.overallFilterControl.reset();
    settle();
    expect(ids().length).toBe(4);
    table.toggleOverallSearch();
    settle();
    expect(table.overallSearchVisibleState).toBe(false);
  }));

  it('clears search and restores default sorting on reopen', fakeAsync(() => {
    host.search = host.showSearch = true;
    host.sort = {active: 'score', direction: 'desc'};
    mount();
    open();
    expect(ids()).toEqual([5, 7, 9, 3]);
    table.overallFilterControl.setValue('missing');
    settle();
    expect(ids()).toEqual([]);
    select.close();
    settle();
    open();
    expect(ids()).toEqual([5, 7, 9, 3]);
    expect(table.overallFilterControl.value).toBe('');
  }));

  it('retains column filters and manual sorting when resets are disabled', fakeAsync(() => {
    host.resetFilters = host.resetSort = false;
    mount();
    open();
    filter('score', 2);
    (panel.querySelectorAll('th')[1] as HTMLElement).click();
    settle();
    expect(ids()).toEqual([9, 7]);
    select.close();
    settle();
    open();
    expect(ids()).toEqual([9, 7]);
    host.resetFilters = true;
    settle();
    expect(ids().length).toBe(4);
  }));

  it('debounces column updates and combines filters, including zero and blank values', fakeAsync(() => {
    mount();
    table.filterFormControl('name').setValue('Alpha');
    tick(99);
    expect(ids().length).toBe(4);
    tick(1);
    expect(ids()).toEqual([3]);
    filter('score', 0);
    expect(ids()).toEqual([3]);
    filter('score', 2);
    expect(ids()).toEqual([]);
    filter('name', '   ');
    expect(ids()).toEqual([7, 9]);
    filter('score', null);
    expect(ids()).toEqual([3, 5, 7, 9]);
  }));

  const comparisons: Array<[MatSelectTableFilter['comparator'], string, number[]]> = [
    ['equals', 'alpha', []],
    ['equals', 'Alpha', [3]],
    ['equalsIgnoreCase', 'alpha', [3]],
    ['contains', 'pha', [3, 5]],
    ['containsIgnoreCase', 'BET', [5, 7]],
    ['startsWith', 'Al', [3]],
    ['startsWithIgnoreCase', 'AL', [3, 5]]
  ];
  comparisons.forEach(([comparator, value, expected]) => {
    it('filters using ' + comparator + ' with "' + value + '"', fakeAsync(() => {
      host.source.columns[0].filter.comparator = comparator;
      mount();
      filter('name', value);
      expect(ids()).toEqual(expected);
    }));
  });

  it('uses custom comparators before built-ins and skips disabled or removed columns', fakeAsync(() => {
    host.source.columns[0].filter = {
      type: 'string', comparator: 'equals',
      comparatorFn: (name, names, row) => names.indexOf(name) >= 0 && row.id !== 3
    };
    host.source.columns[1].filter.enabled = false;
    mount();
    filter('score', 100);
    filter('name', ['Alpha', 'Beta']);
    expect(ids()).toEqual([7]);
    filter('name', []);
    expect(ids().length).toBe(4);
    filter('unlisted', 'ignored');
    expect(ids().length).toBe(4);
  }));

  it('resolves a value after late data and observes edits without replacing array methods', fakeAsync(() => {
    const source = host.source;
    host.source = null;
    host.control.setValue(5);
    mount();
    expect(table.completeRowList).toEqual([]);
    host.source = source;
    settle();
    expect(table.completeRowList).toEqual([source.data[1]]);
    expect(source.data.push).toBe(Array.prototype.push);
    source.data.splice(0, 1);
    source.data.push({id: 11, name: 'Delta', score: 12});
    settle();
    expect(ids()).toEqual([5, 7, 9, 11]);
    host.source = {columns: source.columns, data: []};
    settle();
    expect(ids()).toEqual([]);
    expect(table.completeRowList).toEqual([]);
  }));

  it('renders custom text literally, with a function taking priority over a template', fakeAsync(() => {
    host.control.setValue(3);
    host.labelTemplate = '<b>${name}</b> ${unknown}';
    mount();
    expect(fixture.nativeElement.textContent).toContain('<b>Alpha</b>');
    expect(fixture.nativeElement.querySelector('b')).toBeNull();
    host.label = rows => 'Chosen ' + rows[0].score;
    settle();
    expect(fixture.nativeElement.textContent).toContain('Chosen 0');
  }));

  it('falls back to IDs and sorts labels independently of the caller’s rows', fakeAsync(() => {
    mount();
    const data = host.source.data;
    table.triggerLabelSort = {active: 'score', direction: 'desc'};
    table.customTriggerLabelTemplate = '${missing}';
    expect(table.simpleTriggerLabelFn(data)).toBe('5, 7, 9, 3');
    expect(data.map(row => row.id)).toEqual([3, 5, 7, 9]);
    table.triggerLabelSort = {active: 'score', direction: ''};
    table.customTriggerLabelTemplate = ' ';
    expect(table.simpleTriggerLabelFn(data)).toBe('3, 5, 7, 9');
    table.triggerLabelSort = null;
    expect(table.simpleTriggerLabelFn([null])).toBe('');
  }));

  it('orders dates, numeric strings, text, missing values and the clear option', fakeAsync(() => {
    mount();
    const rows = (values: any[]) => values.map((value, id) => ({id, value}));
    table.triggerLabelSort = {active: 'value', direction: 'asc'};
    expect(table.simpleTriggerLabelFn(rows([new Date(5), new Date(1)]))).toBe('1, 0');
    expect(table.simpleTriggerLabelFn(rows(['10', 9, 'x', null, 'a']))).toBe('3, 1, 0, 4, 2');
    expect(table.simpleTriggerLabelFn(rows(['9007199254740993', '9007199254740992']))).toBe('1, 0');
    table.triggerLabelSort.direction = 'desc';
    expect(table.simpleTriggerLabelFn(rows(['z', 2, 'a', '10']))).toBe('0, 2, 3, 1');
    expect(table.simpleTriggerLabelFn([{id: 5}, {id: null}, {id: 3}])).toBe('null, 5, 3');
  }));

  it('ignores clicks outside an option row and cancels delayed work on destroy', fakeAsync(() => {
    mount();
    open();
    table.emulateMatOptionClick(new MouseEvent('click'));
    const header = panel.querySelector('tr[mat-header-row]') as HTMLElement;
    header.addEventListener('click', event => table.emulateMatOptionClick(event));
    header.click();
    expect(host.control.value).toBeNull();
    table.filterFormControl('score').setValue(10);
    fixture.destroy();
    tick(300);
    flush();
    expect(ids()).toEqual([3, 5, 7, 9]);
  }));
});
