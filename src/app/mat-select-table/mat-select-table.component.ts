import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DoCheck,
  ElementRef,
  EventEmitter,
  forwardRef,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren
} from '@angular/core';
import {ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR} from '@angular/forms';
import {merge, Subject, timer} from 'rxjs';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { MatSort, Sort, SortDirection } from '@angular/material/sort';
import {MatSelectTableDataSource} from './MatSelectTableDataSource';
import {MatSelectTableRow} from './MatSelectTableRow';
import {_isNumberValue} from '@angular/cdk/coercion';
import {debounceTime, startWith, take, takeUntil} from 'rxjs/operators';
import {MatSelectTableColumn} from './MatSelectTableColumn';
import {MatSelectTableFilter} from './MatSelectTableFilter';
import {MatSelectSearchComponent} from 'ngx-mat-select-search';

const MAX_SAFE_INTEGER = 9007199254740991;

// Limit the configurators to public inputs. Form and selection state, panelClass
// and clearSearchInput are managed by the wrapper.
const SELECT_INPUTS = [
  'placeholder', 'required', 'disableOptionCentering', 'compareWith', 'ariaLabel', 'ariaLabelledby',
  'errorStateMatcher', 'typeaheadDebounceInterval', 'sortComparator', 'id', 'disableRipple', 'disabled'
];
const SEARCH_INPUTS = [
  'placeholderLabel', 'type', 'noEntriesFoundLabel', 'indexAndLengthScreenReaderText', 'searching',
  'disableInitialFocus', 'preventHomeEndKeyPropagation', 'disableScrollToActiveOnOptionsChanged', 'ariaLabel',
  'showToggleAllCheckbox', 'toggleAllCheckboxChecked', 'toggleAllCheckboxIndeterminate',
  'toggleAllCheckboxTooltipMessage', 'toogleAllCheckboxTooltipPosition'
];

@Component({
  selector: 'ngx-mat-select-table',
  templateUrl: './mat-select-table.component.html',
  styleUrls: ['./mat-select-table.component.scss'],
  exportAs: 'ngx-mat-select-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MatSelectTableComponent),
      multi: true
    }
  ]
})
export class MatSelectTableComponent implements ControlValueAccessor, OnInit, AfterViewInit, OnDestroy, OnChanges, DoCheck {

  /** Data Source for the table */
  @Input() dataSource: MatSelectTableDataSource<MatSelectTableRow>;

  /**
   * Multiple/Single mode for {@see MatSelect#multiple} to initialize.
   * NB: switching between modes in runtime is not supported by {@see MatSelect}
   */
  @Input() multiple: boolean;

  /** Whether or not overall search mode enabled. See {@see MatSelectTableComponent} */
  @Input() overallSearchEnabled: boolean;

  /** Default is true */
  @Input() overallSearchVisible: boolean;

  /** Whether or not should {@see MatSelectTableComponent} be visible on open. Default is true */
  @Input() resetSortOnOpen: boolean;

  /** Whether or not previous search should be cleared on open. Default is true */
  @Input() resetFiltersOnOpen: boolean;

  /**
   * Function to customize the default label
   */
  @Input() customTriggerLabelFn: (value: MatSelectTableRow[]) => string;

  /**
   * Sort option for values in the customTriggerLabelFn in Multiple mode.
   */
  @Input() triggerLabelSort: Sort;

  /**
   * Template to customize the default trigger label. Has lesser priority than {@see MatSelectTableComponent#customTriggerLabelFn}.
   * Substitution is case sensitive.
   * Example: ${name} ${id} - ${address}
   */
  @Input() customTriggerLabelTemplate: string;

  @Input() labelForNullValue: string;
  private nullRow: MatSelectTableRow = {id: null};

  /**
   * {@see MatSelect} proxy inputs configurator
   * {@see MatSelect#multiple} gets value from {@see MatSelectTableComponent#multiple}
   */
  @Input() matSelectConfigurator: { [key: string]: any };

  /**
   * {@see MatSelectSearchComponent} proxy inputs configurator
   * {@see MatSelectSearchComponent#clearSearchInput} gets value from {@see MatSelectTableComponent#resetFiltersOnOpen}
   * {@see MatSelectSearchComponent} {@see ControlValueAccessor} gets value from {@see MatSelectTableComponent#overallFilterControl}
   */
  @Input() matSelectSearchConfigurator: { [key: string]: any };

  /**
   * Apply default sorting
   */
  @Input() defaultSort: Sort;

  /**
   * Action for 'All' option.
   */
  @Input() resetOptionAction: () => void;

  @Output() close: EventEmitter<boolean> = new EventEmitter();

  @ViewChild('componentSelect', { static: true }) private matSelect: MatSelect;

  @ViewChild(MatSelectSearchComponent, { static: false }) private matSelectSearch: MatSelectSearchComponent;

  @ViewChild(MatSort, { static: true }) private sort: MatSort;

  @ViewChild('table', { read: ElementRef, static: true }) private tableRef: ElementRef;

  @ViewChildren(MatOption) private matOptions: QueryList<MatOption>;

  tableDataSource: MatSelectTableRow[] = [];

  tableColumns: string[] = [];

  tableColumnsMap: Map<string, MatSelectTableColumn>;

  tableActiveRow: number;

  filteredOutRows: { [key: string]: MatSelectTableRow } = Object.create(null);

  completeRowList: MatSelectTableRow[] = [];

  overallSearchVisibleState: boolean;

  overallFilterControl: FormControl;

  private filterControls: FormGroup;

  private completeValueList: Array<string | number> = [];
  private previousRows: MatSelectTableRow[] = [];

  /** Subject that emits when the component has been destroyed. */
  private _onDestroy = new Subject<void>();

  private _onSelectOpen = new Subject<void>();

  private _onOptionsChange = new Subject<void>();

  constructor(private cd: ChangeDetectorRef) {
    this.tableColumnsMap = new Map();
    this.filterControls = new FormGroup({});
    this.overallFilterControl = new FormControl('');
  }

  ngOnInit(): void {
    this.multiple = this.multiple || false;
    this.matSelect.openedChange
      .pipe(takeUntil(this._onDestroy))
      .subscribe(opened => {
        // Material emits openedChange after its animation. A user can already be
        // typing by then, so clear the previous search when the panel closes.
        if (!opened && (this.resetFiltersOnOpen !== false || !this.matOptions.length)) {
          this.resetFilters();
        }
        this.overallSearchVisibleState = this.overallSearchVisible !== false;
        if (this.resetSortOnOpen !== false) {
          this.sort.sort({id: '', start: 'asc', disableClear: false});
        }
        if (!opened) {
          this.close.emit(!opened);
          return;
        }
        if (this.overallSearchEnabled) {
          this.proxyMatSelectSearchConfiguration(this.matSelectSearchConfigurator);
        }
        // Measure the actual header instead of depending on MatTable's internal row outlets.
        const panel: HTMLElement = this.matSelect.panel.nativeElement;
        const height = panel.getBoundingClientRect().height;
        const header: HTMLElement = this.tableRef.nativeElement.querySelector('tr[mat-header-row]');
        panel.style.maxHeight = `${height + header.getBoundingClientRect().height}px`;

        const config = this.matSelectSearchConfigurator || {};
        if (!config.disableScrollToActiveOnOptionsChanged && this.completeRowList.length) {
          const firstValue = this.completeRowList[0].id;
          this._onSelectOpen.pipe(debounceTime(1), take(1), takeUntil(this._onDestroy)).subscribe(() => {
            const index = this.tableDataSource.findIndex(row => row.id === firstValue);
            if (index >= 0) {
              this.matSelect._keyManager.setActiveItem(index);
              this.cd.detectChanges();
            }
          });
        }
      });
  }

  ngAfterViewInit(): void {
    merge(
      this._onOptionsChange,
      this.sort.sortChange,
      this.filterControls.valueChanges,
      this.overallFilterControl.valueChanges
    )
      .pipe(startWith(null), debounceTime(100), takeUntil(this._onDestroy))
      .subscribe(() => {
        const dataClone = this.rows.slice();
        if (this.addNullRow()) {
          dataClone.unshift(this.nullRow);
        }

        // Apply filtering
        if (this.overallSearchEnabled && this.overallSearchVisibleState) {
          this.applyOverallFilter(dataClone);
        } else {
          this.applyColumnLevelFilters(dataClone);
        }

        // Inherit default sorting options if sort not specified
        if (!this.sort.active && this.defaultSort != null && this.defaultSort.active) {
          this.sort.active = this.defaultSort.active;
          this.sort.direction = this.defaultSort.direction;
        }

        // Apply default or manual sorting
        this.tableDataSource = !this.sort.active ?
          dataClone : this.sortData(dataClone, this.sort.active, this.sort.direction);

        this.cd.detectChanges();

        this._onSelectOpen.next();
      });

    // Manually sort data for this.matSelect.options (QueryList<MatOption>) and notify matSelect.options of changes
    // It's important to keep this.matSelect.options order synchronized with data in the table
    //     because this.matSelect.options (QueryList<MatOption>) doesn't update it's state after table data is changed
    this.matOptions.changes.pipe(takeUntil(this._onDestroy)).subscribe(() => {
      const options = new Map(this.matOptions.map(option => [option.value, option] as [string | number, MatOption]));
      this.matSelect.options.reset(this.tableDataSource.map(row => options.get(row.id)).filter(Boolean));
      this.matSelect.options.notifyOnChanges();
    });

    this.matSelect._keyManager.change
      .pipe(takeUntil(this._onDestroy))
      .subscribe(activeRow => this.tableActiveRow = activeRow);
  }

  private get rows(): MatSelectTableRow[] {
    return this.dataSource && this.dataSource.data || [];
  }

  // The demo and existing clients edit the input array in place. Observe those edits
  // without overwriting the caller's array methods or retaining the component there.
  ngDoCheck(): void {
    const rows = this.rows;
    if (rows.length !== this.previousRows.length || rows.some((row, i) => row !== this.previousRows[i])) {
      this.previousRows = rows.slice();
      this.resolveSelection();
      this._onOptionsChange.next();
    }
  }

  ngOnDestroy(): void {
    this._onSelectOpen.complete();
    this._onDestroy.next();
    this._onDestroy.complete();
  }

  registerOnChange(fn: (value: any) => void): void {
    this.matSelect.registerOnChange((value: any) => {
      if (!this.multiple) {
        this.updateCompleteRowList(value);
        fn(value);
        return;
      }

      // MatSelect only knows the visible options. Preserve hidden IDs and their
      // original order. Keep string and number IDs distinct and publish snapshots.
      const visible = new Set(this.tableDataSource.map(row => row.id));
      const selected = new Set<string | number>(value);
      const next = new Set(this.completeValueList.filter(id => !visible.has(id) || selected.has(id)));
      selected.forEach(id => next.add(id));
      if (next.size > 1) {
        next.delete('');
      }
      this.completeValueList = Array.from(next);
      this.resolveSelection();
      this.matSelect.value = this.completeValueList;
      fn(this.completeValueList.slice());
      if (!next.size && this.resetOptionAction) {
        this.resetOptionAction();
      }
    });
  }

  registerOnTouched(fn: () => {}): void {
    this.matSelect.registerOnTouched(fn);
  }

  setDisabledState(isDisabled: boolean): void {
    this.matSelect.setDisabledState(isDisabled);
  }

  writeValue(value: any): void {
    this.updateCompleteRowList(value);
    // In Material 8 writeValue alone does not update the value restored after filtering.
    this.matSelect.value = value;
    this.cd.markForCheck();
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes.resetFiltersOnOpen != null && changes.resetFiltersOnOpen.currentValue !== false) {
      this.resetFilters();
    }

    if (changes.dataSource) {
      this.resolveSelection();
    }

    // Proxy @Input bindings to MatSelect
    if (changes.matSelectConfigurator || changes.overallSearchEnabled || changes.dataSource) {
      const configuration = this.matSelectConfigurator || {};
      Object.keys(configuration)
        .filter(key => SELECT_INPUTS.includes(key))
        .forEach(key => this.matSelect[key] = configuration[key]);
      const panelClass: string[] = [];
      panelClass.push('mat-select-search-table-panel');
      if (configuration.panelClass != null) {
        panelClass.push(configuration.panelClass);
      }
      if (this.overallSearchEnabled) {
        panelClass.push('mat-select-search-panel');
      }
      this.matSelect.panelClass = panelClass;
    }

    if (changes.matSelectSearchConfigurator != null) {
      this.proxyMatSelectSearchConfiguration(changes.matSelectSearchConfigurator.currentValue);
    }

    if (changes.dataSource) {
      const columns = this.dataSource ? this.dataSource.columns : [];
      this.tableDataSource = this.rows.slice();
      if (this.addNullRow()) {
        this.tableDataSource.unshift(this.nullRow);
      }
      this.tableColumns = ['_selection', ...columns.map(column => column.key)];
      this.tableColumnsMap.clear();
      columns.forEach(column => this.tableColumnsMap.set(column.key, column));
      this._onOptionsChange.next();
    }
  }

  emulateMatOptionClick(event: MouseEvent): void {
    if (event.composedPath()
      .filter(et => et instanceof HTMLElement)
      .some((et: HTMLElement) => et.tagName.toLowerCase() === 'mat-option')) {
      return;
    }
    if (!(event.target instanceof HTMLElement)) {
      return;
    }
    let rowElement = event.target;
    while (rowElement != null && rowElement instanceof HTMLElement && rowElement.tagName.toLowerCase() !== 'tr') {
      rowElement = rowElement.parentElement;
    }
    if (rowElement === null) {
      return;
    }
    const childOption: HTMLElement = rowElement.querySelector('mat-option');
    if (!childOption) {
      return;
    }
    childOption.click();
  }


  filterFormControl(key: string): FormControl {
    if (!this.filterControls.contains(key)) {
      this.filterControls.registerControl(key, new FormControl(''));
    }
    return <FormControl>this.filterControls.get(key);
  }

  simpleTriggerLabelFn(value: MatSelectTableRow[]): string {
    if (this.triggerLabelSort != null) {
      value = this.sortData(value.slice(), this.triggerLabelSort.active, this.triggerLabelSort.direction);
    }
    return value.map(row => {
      if (row == null) {
        return '';
      }
      if (this.customTriggerLabelTemplate == null
        || typeof this.customTriggerLabelTemplate !== 'string'
        || this.customTriggerLabelTemplate.trim().length === 0) {
        return `${row.id}`;
      }
      let atLeastPartialSubstitution = false;
      const substitution: string = this.customTriggerLabelTemplate.replace(/[$]{1}[{]{1}([^}]+)[}]{1}?/g, (_, key) =>
        row[key] != null && (atLeastPartialSubstitution = true) ? row[key] : '');
      if (atLeastPartialSubstitution === false) {
        return `${row.id}`;
      }
      return substitution.trim();
    }).join(', ');
  }

  toggleOverallSearch(): void {
    this.overallSearchVisibleState = !this.overallSearchVisibleState;
    this.resetFilters();
    if (this.overallSearchVisibleState) {
      timer(0).pipe(takeUntil(this._onDestroy)).subscribe(() => this.matSelectSearch._focus());
    }
  }

  private updateCompleteRowList(value: any): void {
    const values = Array.isArray(value) ? value : [value];
    this.completeValueList = values.filter(id => id != null);
    this.resolveSelection();
  }

  private resolveSelection(): void {
    const byId = new Map(this.rows.map(row => [row.id, row] as [string | number, MatSelectTableRow]));
    this.completeRowList = this.completeValueList.map(id => byId.get(id)).filter(Boolean);
  }

  private proxyMatSelectSearchConfiguration(configuration: { [key: string]: any }): void {
    if (this.matSelectSearch == null) {
      return;
    }

    // Proxy @Input bindings to NgxMatSelectSearch
    Object.keys(configuration || {})
      .filter(key => SEARCH_INPUTS.includes(key))
      .forEach(key => this.matSelectSearch[key] = configuration[key]);
  }

  private applyColumnLevelFilters(data: MatSelectTableRow[]): void {
    this.filteredOutRows = Object.create(null);
    const filters: { [key: string]: { filter: MatSelectTableFilter, value: any } } = {};
    Object.keys(this.filterControls.controls)
      .filter(key => this.tableColumnsMap.has(key)
        && this.tableColumnsMap.get(key).filter != null
        // If filter is enabled
        && this.tableColumnsMap.get(key).filter.enabled !== false)
      .filter(key => {
        const value = this.filterControls.get(key).value;
        return value != null
          // If an array - check it's not empty
          && ((Array.isArray(value) && value.length > 0)
            // If string - check that not blank
            || (typeof value === 'string' && value.trim().length > 0)
            // If number - check that toString() is not blank
            || (typeof value === 'number' && `${value}`.trim().length > 0));
      })
      .forEach(key => filters[key] = {
        filter: this.tableColumnsMap.get(key).filter,
        value: this.filterControls.get(key).value
      });
    const filterKeys: string[] = Object.keys(filters);
    for (let i = data.length - 1; i >= 0; i--) {
      for (let k = 0; k < filterKeys.length; k++) {
        const filterKey: string = filterKeys[k];
        const row: MatSelectTableRow = data[i];
        if (row == null) {
          continue;
        }
        const cellValue: any = row[filterKey];
        if (cellValue == null) {
          data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
          break;
        }
        const filter = filters[filterKey];
        const comparator = filter.filter.comparator;
        if (typeof filter.filter.comparatorFn === 'function') {
          if (!filter.filter.comparatorFn.call(null, cellValue, filter.value, row)) {
            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
            break;
          }
        } else if (comparator == null || comparator === 'equals') {
          if (filter.value !== cellValue) {
            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
            break;
          }
        } else if (typeof cellValue === 'string' && typeof filter.value === 'string') {
          const cellValueLC: string = `${cellValue}`.toLowerCase();
          const filterValueLC: string = filter.value.toLowerCase();
          if (comparator === 'equalsIgnoreCase') {
            if (filterValueLC !== cellValueLC) {
              data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
              break;
            }
          } else if (comparator === 'contains') {
            if (cellValue.indexOf(filter.value) === -1) {
              data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
              break;
            }
          } else if (comparator === 'containsIgnoreCase') {
            if (cellValueLC.indexOf(filterValueLC) === -1) {
              data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
              break;
            }
          } else if (comparator === 'startsWith') {
            if (!cellValue.startsWith(filter.value)) {
              data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
              break;
            }
          } else if (comparator === 'startsWithIgnoreCase') {
            if (!cellValueLC.startsWith(filterValueLC)) {
              data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
              break;
            }
          }
        }
      }
    }
  }

  private applyOverallFilter(data: MatSelectTableRow[]): void {
    this.filteredOutRows = Object.create(null);
    if (this.overallFilterControl.value == null) {
      return;
    }
    const filterValueLC: string = this.overallFilterControl.value.toLowerCase();
    if (filterValueLC.trim().length === 0) {
      return;
    }
    for (let i = data.length - 1; i >= 0; i--) {
      const row: MatSelectTableRow = data[i];
      let rowShouldBeFiltered = true;
      for (let j = this.dataSource.columns.length - 1; j >= 0; j--) {
        const key: string = this.dataSource.columns[j].key;
        const cellValue: any = row[key];
        if (cellValue == null) {
          continue;
        }
        const cellValueLC: string = `${cellValue}`.toLowerCase();
        if (cellValueLC.indexOf(filterValueLC) !== -1) {
          rowShouldBeFiltered = false;
          break;
        }
      }
      if (rowShouldBeFiltered) {
        data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
      }
    }
  }

  private resetFilters(): void {
    this.overallFilterControl.setValue('');
    Object.keys(this.filterControls.controls)
      .forEach(key => this.filterControls.get(key).setValue(''));
  }

  /**
   * Taken from {@see MatTableDataSource#sortingDataAccessor}
   *
   * @param data
   * @param sortHeaderId
   */
  private sortingDataAccessor(data: MatSelectTableRow, active: string): string | number | Date {

    const value = (data as { [key: string]: any })[active];

    if (_isNumberValue(value)) {
      const numberValue = Number(value);

      // Numbers beyond `MAX_SAFE_INTEGER` can't be compared reliably so we
      // leave them as strings. For more info: https://goo.gl/y5vbSg
      return numberValue < MAX_SAFE_INTEGER ? numberValue : value;
    }

    return value;
  }


  private sortData(data: MatSelectTableRow[], active: string, direction: SortDirection): MatSelectTableRow[] {
    if (!active || direction === '') {
      return data;
    }

    return data.sort((a, b) => {
      let aValue = this.sortingDataAccessor(a, active);
      let bValue = this.sortingDataAccessor(b, active);

      if (a.id === null) {
        return -1;
      } else if (b.id === null) {
        return 1;
      }

      // Both null/undefined/equal value check
      if (aValue === bValue) {
        return 0;
      }

      // One null value check
      if (aValue == null && bValue != null) {
        return -1;
      } else if (aValue != null && bValue == null) {
        return 1;
      }

      if (aValue instanceof Date) {
        aValue = aValue.getTime();
      }
      if (bValue instanceof Date) {
        bValue = bValue.getTime();
      }

      // User localeCompare for strings
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return (<string>aValue).localeCompare(<string>bValue) * (direction === 'asc' ? 1 : -1);
      }

      // Try to convert to a Number type
      aValue = isNaN(<number>aValue) ? `${aValue}` : +aValue;
      bValue = isNaN(<number>bValue) ? `${bValue}` : +bValue;

      // if one is number and other is String
      if (typeof aValue === 'string' && typeof bValue === 'number') {
        return (1) * (direction === 'asc' ? 1 : -1);
      }
      if (typeof aValue === 'number' && typeof bValue === 'string') {
        return (-1) * (direction === 'asc' ? 1 : -1);
      }

      // Compare as Numbers otherwise
      return (aValue > bValue ? 1 : -1) * (direction === 'asc' ? 1 : -1);
    });

  }

  addNullRow(): boolean {
    return !this.multiple && this.labelForNullValue != null;
  }
}
