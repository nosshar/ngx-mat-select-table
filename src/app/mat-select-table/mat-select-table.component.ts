import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, forwardRef,
  Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild
} from '@angular/core';
import {CommonModule} from '@angular/common';
import {A11yModule} from '@angular/cdk/a11y';
import {MatTableModule} from '@angular/material/table';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule} from '@angular/forms';
import {SelectionModel} from '@angular/cdk/collections';
import {ConnectedPosition, OverlayModule} from '@angular/cdk/overlay';
import {Sort, MatSortModule} from '@angular/material/sort';
import {Subject, Subscription} from 'rxjs';
import {debounceTime} from 'rxjs/operators';
import {MatSelectTableDataSource} from './MatSelectTableDataSource';
import {MatSelectTableColumn} from './MatSelectTableColumn';
import {MatSelectTableId, MatSelectTableRow, MatSelectTableValue} from './MatSelectTableRow';
import {MatSelectTableConfig, MatSelectTableSearchConfig} from './MatSelectTableConfig';
import {cellValue, filterRows, formatLabel, sortRows} from './table-utils';

let nextId = 0;

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, A11yModule, OverlayModule, MatSortModule, MatTableModule],
  selector: 'ngx-mat-select-table',
  exportAs: 'ngx-mat-select-table',
  templateUrl: './mat-select-table.component.html',
  styleUrls: ['./mat-select-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => MatSelectTableComponent),
    multi: true
  }]
})
export class MatSelectTableComponent implements ControlValueAccessor, OnChanges, OnDestroy {
  @Input() dataSource?: MatSelectTableDataSource;
  @Input() multiple = false;
  @Input() overallSearchEnabled = false;
  @Input() overallSearchVisible = true;
  @Input() resetSortOnOpen = true;
  @Input() resetFiltersOnOpen = true;
  @Input() customTriggerLabelFn?: (rows: MatSelectTableRow[]) => string;
  @Input() customTriggerLabelTemplate?: string;
  @Input() triggerLabelSort?: Sort;
  @Input() labelForNullValue?: string;
  @Input() matSelectConfigurator?: MatSelectTableConfig;
  @Input() matSelectSearchConfigurator?: MatSelectTableSearchConfig;
  @Input() defaultSort?: Sort;
  @Input() resetOptionAction?: () => void;
  @Output() readonly close = new EventEmitter<boolean>();

  @ViewChild('trigger', {static: true}) private trigger!: ElementRef<HTMLButtonElement>;
  @ViewChild('panel', {static: false}) private panel?: ElementRef<HTMLElement>;

  readonly panelId = 'nmst-panel-' + nextId++;
  readonly positions: ConnectedPosition[] = [
    {originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4},
    {originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4}
  ];
  readonly overallFilterControl = new FormControl('');
  readonly cell = cellValue;
  readonly selectOptions = new Map<string, any[]>();
  isOpen = false;
  overallSearchVisibleState = false;
  tableDataSource: MatSelectTableRow[] = [];
  tableColumns: string[] = [];
  columns: MatSelectTableColumn[] = [];
  completeRowList: MatSelectTableRow[] = [];
  tableActiveRow = -1;
  triggerLabel = '';
  sort: Sort = {active: '', direction: ''};

  // Selection is keyed by original ID, never by row position or a stringified object key.
  private readonly selection = new SelectionModel<MatSelectTableId>(true);
  private readonly rowLookup = new Map<MatSelectTableId, MatSelectTableRow>();
  private readonly filters = new Map<string, FormControl>();
  private readonly filterChanges = new Subject<void>();
  private readonly subscriptions = new Subscription();
  private columnSubscriptions = new Subscription();
  private formDisabled = false;
  private destroyed = false;
  private onChange: (value: MatSelectTableValue) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private readonly cd: ChangeDetectorRef) {
    this.subscriptions.add(this.overallFilterControl.valueChanges.subscribe(() => this.filterChanges.next()));
    this.subscriptions.add(this.filterChanges.pipe(debounceTime(100)).subscribe(() => this.updateRows()));
  }

  get config(): MatSelectTableConfig { return this.matSelectConfigurator || {}; }
  get searchConfig(): MatSelectTableSearchConfig { return this.matSelectSearchConfigurator || {}; }
  get disabled(): boolean { return this.formDisabled || !!this.config.disabled; }
  get label(): string { return this.config.ariaLabel || this.config.placeholder || 'Select a row'; }
  get panelWidth(): string | null {
    const width = this.config.panelWidth;
    return typeof width === 'number' ? width + 'px' : width || null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.multiple && !this.multiple && this.selection.selected.length > 1) {
      this.writeValue(this.selection.selected[0]);
    }
    if (changes.defaultSort) { this.resetSort(); }
    if (changes.overallSearchEnabled || changes.overallSearchVisible) {
      this.overallSearchVisibleState = this.overallSearchEnabled && this.overallSearchVisible !== false;
    }
    if (this.disabled) { this.closePanel(false); }
    if (changes.dataSource) {
      this.refresh();
    } else {
      this.updateLabel();
      if (changes.labelForNullValue || changes.multiple || changes.defaultSort ||
          changes.overallSearchEnabled || changes.overallSearchVisible) {
        this.updateRows();
      }
    }
  }

  /** Use a new dataSource reference for changes, or call this after in-place edits. */
  refresh(): void {
    const rows = this.dataSource?.data || [];
    this.rowLookup.clear();
    rows.forEach(row => {
      if (row && row.id != null) { this.rowLookup.set(row.id, row); }
    });
    const keys = new Set<string>(['_selection']);
    this.columns = (this.dataSource?.columns || []).filter(column => {
      if (!column.key || keys.has(column.key)) { return false; }
      keys.add(column.key);
      return true;
    });
    this.tableColumns = Array.from(keys);
    this.selectOptions.clear();
    this.columnSubscriptions.unsubscribe();
    this.columnSubscriptions = new Subscription();
    const previous = new Map(this.filters);
    this.filters.clear();
    this.columns.forEach(column => {
      const filter = column.filter;
      if (!filter || filter.enabled === false) { return; }
      const control = this.filterFormControl(column.key);
      const old = previous.get(column.key);
      if (old) { control.setValue(old.value, {emitEvent: false}); }
      if (filter.type.startsWith('select')) {
        const values = new Set(rows.filter(Boolean).map(row => cellValue(row, column.key)));
        this.selectOptions.set(column.key, Array.from(values).filter(value => value != null));
      }
    });
    if (!keys.has(this.sort.active)) { this.resetSort(); }
    this.updateLabel();
    this.updateRows();
  }

  filterFormControl(key: string): FormControl {
    let control = this.filters.get(key);
    if (!control) {
      control = new FormControl(null);
      this.filters.set(key, control);
      this.columnSubscriptions.add(control.valueChanges.subscribe(() => this.filterChanges.next()));
    }
    return control;
  }

  writeValue(value: MatSelectTableValue): void {
    const ids = Array.isArray(value) ? value : [value];
    this.selection.clear();
    for (const id of ids) {
      if (id == null) { continue; }
      this.selection.select(id);
      if (!this.multiple) { break; }
    }
    this.updateLabel();
    this.cd.markForCheck();
  }

  registerOnChange(fn: (value: MatSelectTableValue) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  setDisabledState(disabled: boolean): void {
    this.formDisabled = disabled;
    if (disabled) { this.closePanel(false); }
    this.cd.markForCheck();
  }

  triggerBlur(): void {
    if (!this.isOpen && !this.disabled) { this.onTouched(); }
  }

  addNullRow(): boolean { return !this.multiple && this.labelForNullValue != null; }

  simpleTriggerLabelFn(rows: MatSelectTableRow[]): string {
    return formatLabel(rows, this.customTriggerLabelTemplate, this.triggerLabelSort);
  }

  isSelected(row: MatSelectTableRow): boolean {
    return row.id == null ? !this.selection.hasValue() : this.selection.isSelected(row.id);
  }

  choose(row: MatSelectTableRow, index: number): void {
    if (!this.isOpen || this.disabled) { return; }
    this.tableActiveRow = index;
    if (!this.multiple) {
      const changed = !this.isSelected(row);
      this.writeValue(row.id);
      if (changed) { this.onChange(row.id); }
      this.closePanel();
      return;
    }
    if (row.id == null) { return; }
    if (row.id === '' && this.resetOptionAction) {
      this.selection.clear();
    } else {
      if (this.resetOptionAction) { this.selection.deselect(''); }
      this.selection.toggle(row.id);
    }
    this.updateLabel();
    this.onChange(this.selection.selected.slice());
    if (!this.selection.hasValue() && this.resetOptionAction) { this.resetOptionAction(); }
    this.cd.markForCheck();
  }

  open(): void {
    if (this.disabled || this.isOpen || this.destroyed) { return; }
    if (this.resetFiltersOnOpen !== false) { this.resetFilters(); }
    if (this.resetSortOnOpen !== false) { this.resetSort(); }
    this.overallSearchVisibleState = this.overallSearchEnabled && this.overallSearchVisible !== false;
    this.isOpen = true;
    this.updateRows();
  }

  closePanel(userAction = true): void {
    if (!this.isOpen || this.destroyed) { return; }
    this.isOpen = false;
    if (userAction) {
      this.onTouched();
      this.trigger.nativeElement.focus();
    }
    this.cd.markForCheck();
    this.close.emit(true);
  }

  toggleOverallSearch(): void {
    if (!this.overallSearchEnabled) { return; }
    this.overallSearchVisibleState = !this.overallSearchVisibleState;
    this.resetFilters();
    this.updateRows();
    // Render the newly selected search mode before moving focus into its controls.
    this.cd.detectChanges();
    this.focusPanel();
  }

  clearSearch(): void {
    this.overallFilterControl.setValue('', {emitEvent: false});
    this.updateRows();
    this.focusPanel();
  }

  sortChanged(sort: Sort): void {
    this.sort = sort;
    this.updateRows();
  }

  /** The overlay's embedded view and its table rows are ready after the current check. */
  focusPanel(): void {
    Promise.resolve().then(() => {
      if (this.destroyed || !this.isOpen || !this.panel) { return; }
      const panel = this.panel.nativeElement;
      const search = panel.querySelector<HTMLInputElement>('.nmst-search');
      if (search && !this.searchConfig.disableInitialFocus) {
        search.focus();
      } else {
        this.focusRow(true);
      }
    });
  }

  triggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.open();
    }
  }

  panelKeydown(event: KeyboardEvent): void {
    if (event.isComposing) { return; }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closePanel();
      return;
    }
    const target = event.target as HTMLElement;
    if (!target.classList.contains('nmst-row')) {
      if (target.classList.contains('nmst-search') && event.key === 'ArrowDown') {
        event.preventDefault();
        this.focusRow();
      } else if (this.searchConfig.preventHomeEndKeyPropagation &&
                 (event.key === 'Home' || event.key === 'End')) {
        event.stopPropagation();
      }
      return;
    }
    const last = this.tableDataSource.length - 1;
    if (last < 0) { return; }
    switch (event.key) {
      case 'ArrowDown': this.tableActiveRow = Math.min(last, this.tableActiveRow + 1); break;
      case 'ArrowUp': this.tableActiveRow = Math.max(0, this.tableActiveRow - 1); break;
      case 'Home': this.tableActiveRow = 0; break;
      case 'End': this.tableActiveRow = last; break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!event.repeat) { this.choose(this.tableDataSource[this.tableActiveRow], this.tableActiveRow); }
        return;
      default: return;
    }
    event.preventDefault();
    this.focusRow();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.columnSubscriptions.unsubscribe();
    this.subscriptions.unsubscribe();
    this.filterChanges.complete();
  }

  private focusRow(initial = false): void {
    if (!this.panel) { return; }
    const panel = this.panel.nativeElement;
    const row = panel.querySelectorAll<HTMLElement>('tr.nmst-row')[this.tableActiveRow];
    (row || panel).focus();
    if (initial && row && !this.config.disableOptionCentering &&
        !this.searchConfig.disableScrollToActiveOnOptionsChanged) {
      const scroller = panel.querySelector<HTMLElement>('.nmst-scroll');
      if (scroller) {
        const viewport = scroller.getBoundingClientRect();
        const bounds = row.getBoundingClientRect();
        scroller.scrollTop += bounds.top - viewport.top - (viewport.height - bounds.height) / 2;
      }
    }
  }

  private updateLabel(): void {
    const rows: MatSelectTableRow[] = [];
    this.selection.selected.forEach(id => {
      const row = this.rowLookup.get(id);
      if (row) { rows.push(row); }
    });
    this.completeRowList = rows;
    this.triggerLabel = this.customTriggerLabelFn && rows.length
      ? this.customTriggerLabelFn(sortRows(rows, this.triggerLabelSort))
      : this.simpleTriggerLabelFn(rows);
  }

  private updateRows(): void {
    const values = new Map<string, any>();
    this.filters.forEach((control, key) => values.set(key, control.value));
    const search = this.overallSearchVisibleState ? this.overallFilterControl.value || '' : undefined;
    const rows = Array.from(this.rowLookup.values());
    if (this.addNullRow()) { rows.unshift({id: null}); }
    this.tableDataSource = sortRows(filterRows(rows, this.columns, values, search), this.sort);
    const selected = this.searchConfig.disableScrollToActiveOnOptionsChanged
      ? -1 : this.tableDataSource.findIndex(row => this.isSelected(row));
    this.tableActiveRow = this.tableDataSource.length ? Math.max(0, selected) : -1;
    this.cd.markForCheck();
  }

  private resetFilters(): void {
    this.overallFilterControl.setValue('', {emitEvent: false});
    this.filters.forEach(control => control.setValue(null, {emitEvent: false}));
  }

  private resetSort(): void {
    this.sort = this.defaultSort ? {...this.defaultSort} : {active: '', direction: ''};
  }
}
