import { __decorate, __metadata } from 'tslib';
import { EventEmitter, ChangeDetectorRef, Input, Output, ViewChild, ElementRef, ViewChildren, QueryList, Component, ChangeDetectionStrategy, forwardRef, HostListener, Directive, NgModule } from '@angular/core';
import { FormGroup, FormControl, NG_VALUE_ACCESSOR, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Subject, merge, timer } from 'rxjs';
import { MatOption, MatOptionModule, MatCommonModule } from '@angular/material/core';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { _isNumberValue } from '@angular/cdk/coercion';
import { takeUntil, debounceTime, take, startWith } from 'rxjs/operators';
import { MatSelectSearchComponent, NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';

var MatSelectTableComponent_1;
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
let MatSelectTableComponent = MatSelectTableComponent_1 = class MatSelectTableComponent {
    constructor(cd) {
        this.cd = cd;
        this.nullRow = { id: null };
        this.close = new EventEmitter();
        this.tableDataSource = [];
        this.tableColumns = [];
        this.filteredOutRows = Object.create(null);
        this.completeRowList = [];
        this.completeValueList = [];
        this.previousRows = [];
        /** Subject that emits when the component has been destroyed. */
        this._onDestroy = new Subject();
        this._onSelectOpen = new Subject();
        this._onOptionsChange = new Subject();
        this.tableColumnsMap = new Map();
        this.filterControls = new FormGroup({});
        this.overallFilterControl = new FormControl('');
    }
    ngOnInit() {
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
                this.sort.sort({ id: '', start: 'asc', disableClear: false });
            }
            if (!opened) {
                this.close.emit(!opened);
                return;
            }
            if (this.overallSearchEnabled) {
                this.proxyMatSelectSearchConfiguration(this.matSelectSearchConfigurator);
            }
            // Measure the actual header instead of depending on MatTable's internal row outlets.
            const panel = this.matSelect.panel.nativeElement;
            const height = panel.getBoundingClientRect().height;
            const header = this.tableRef.nativeElement.querySelector('tr[mat-header-row]');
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
    ngAfterViewInit() {
        merge(this._onOptionsChange, this.sort.sortChange, this.filterControls.valueChanges, this.overallFilterControl.valueChanges)
            .pipe(startWith(null), debounceTime(100), takeUntil(this._onDestroy))
            .subscribe(() => {
            const dataClone = this.rows.slice();
            if (this.addNullRow()) {
                dataClone.unshift(this.nullRow);
            }
            // Apply filtering
            if (this.overallSearchEnabled && this.overallSearchVisibleState) {
                this.applyOverallFilter(dataClone);
            }
            else {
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
            const options = new Map(this.matOptions.map(option => [option.value, option]));
            this.matSelect.options.reset(this.tableDataSource.map(row => options.get(row.id)).filter(Boolean));
            this.matSelect.options.notifyOnChanges();
        });
        this.matSelect._keyManager.change
            .pipe(takeUntil(this._onDestroy))
            .subscribe(activeRow => this.tableActiveRow = activeRow);
    }
    get rows() {
        return this.dataSource && this.dataSource.data || [];
    }
    // The demo and existing clients edit the input array in place. Observe those edits
    // without overwriting the caller's array methods or retaining the component there.
    ngDoCheck() {
        const rows = this.rows;
        if (rows.length !== this.previousRows.length || rows.some((row, i) => row !== this.previousRows[i])) {
            this.previousRows = rows.slice();
            this.resolveSelection();
            this._onOptionsChange.next();
        }
    }
    ngOnDestroy() {
        this._onSelectOpen.complete();
        this._onDestroy.next();
        this._onDestroy.complete();
    }
    registerOnChange(fn) {
        this.matSelect.registerOnChange((value) => {
            if (!this.multiple) {
                this.updateCompleteRowList(value);
                fn(value);
                return;
            }
            // MatSelect only knows the visible options. Preserve hidden IDs and their
            // original order. Keep string and number IDs distinct and publish snapshots.
            const visible = new Set(this.tableDataSource.map(row => row.id));
            const selected = new Set(value);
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
    registerOnTouched(fn) {
        this.matSelect.registerOnTouched(fn);
    }
    setDisabledState(isDisabled) {
        this.matSelect.setDisabledState(isDisabled);
    }
    writeValue(value) {
        this.updateCompleteRowList(value);
        // In Material 8 writeValue alone does not update the value restored after filtering.
        this.matSelect.value = value;
        this.cd.markForCheck();
    }
    ngOnChanges(changes) {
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
            const panelClass = [];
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
    emulateMatOptionClick(event) {
        if (event.composedPath()
            .filter(et => et instanceof HTMLElement)
            .some((et) => et.tagName.toLowerCase() === 'mat-option')) {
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
        const childOption = rowElement.querySelector('mat-option');
        if (!childOption) {
            return;
        }
        childOption.click();
    }
    filterFormControl(key) {
        if (!this.filterControls.contains(key)) {
            this.filterControls.registerControl(key, new FormControl(''));
        }
        return this.filterControls.get(key);
    }
    simpleTriggerLabelFn(value) {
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
            const substitution = this.customTriggerLabelTemplate.replace(/[$]{1}[{]{1}([^}]+)[}]{1}?/g, (_, key) => row[key] != null && (atLeastPartialSubstitution = true) ? row[key] : '');
            if (atLeastPartialSubstitution === false) {
                return `${row.id}`;
            }
            return substitution.trim();
        }).join(', ');
    }
    toggleOverallSearch() {
        this.overallSearchVisibleState = !this.overallSearchVisibleState;
        this.resetFilters();
        if (this.overallSearchVisibleState) {
            timer(0).pipe(takeUntil(this._onDestroy)).subscribe(() => this.matSelectSearch._focus());
        }
    }
    updateCompleteRowList(value) {
        const values = Array.isArray(value) ? value : [value];
        this.completeValueList = values.filter(id => id != null);
        this.resolveSelection();
    }
    resolveSelection() {
        const byId = new Map(this.rows.map(row => [row.id, row]));
        this.completeRowList = this.completeValueList.map(id => byId.get(id)).filter(Boolean);
    }
    proxyMatSelectSearchConfiguration(configuration) {
        if (this.matSelectSearch == null) {
            return;
        }
        // Proxy @Input bindings to NgxMatSelectSearch
        Object.keys(configuration || {})
            .filter(key => SEARCH_INPUTS.includes(key))
            .forEach(key => this.matSelectSearch[key] = configuration[key]);
    }
    applyColumnLevelFilters(data) {
        this.filteredOutRows = Object.create(null);
        const filters = {};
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
        const filterKeys = Object.keys(filters);
        for (let i = data.length - 1; i >= 0; i--) {
            for (let k = 0; k < filterKeys.length; k++) {
                const filterKey = filterKeys[k];
                const row = data[i];
                if (row == null) {
                    continue;
                }
                const cellValue = row[filterKey];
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
                }
                else if (comparator == null || comparator === 'equals') {
                    if (filter.value !== cellValue) {
                        data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
                        break;
                    }
                }
                else if (typeof cellValue === 'string' && typeof filter.value === 'string') {
                    const cellValueLC = `${cellValue}`.toLowerCase();
                    const filterValueLC = filter.value.toLowerCase();
                    if (comparator === 'equalsIgnoreCase') {
                        if (filterValueLC !== cellValueLC) {
                            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
                            break;
                        }
                    }
                    else if (comparator === 'contains') {
                        if (cellValue.indexOf(filter.value) === -1) {
                            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
                            break;
                        }
                    }
                    else if (comparator === 'containsIgnoreCase') {
                        if (cellValueLC.indexOf(filterValueLC) === -1) {
                            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
                            break;
                        }
                    }
                    else if (comparator === 'startsWith') {
                        if (!cellValue.startsWith(filter.value)) {
                            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
                            break;
                        }
                    }
                    else if (comparator === 'startsWithIgnoreCase') {
                        if (!cellValueLC.startsWith(filterValueLC)) {
                            data.splice(i, 1).forEach(item => this.filteredOutRows[`${item.id}`] = item);
                            break;
                        }
                    }
                }
            }
        }
    }
    applyOverallFilter(data) {
        this.filteredOutRows = Object.create(null);
        if (this.overallFilterControl.value == null) {
            return;
        }
        const filterValueLC = this.overallFilterControl.value.toLowerCase();
        if (filterValueLC.trim().length === 0) {
            return;
        }
        for (let i = data.length - 1; i >= 0; i--) {
            const row = data[i];
            let rowShouldBeFiltered = true;
            for (let j = this.dataSource.columns.length - 1; j >= 0; j--) {
                const key = this.dataSource.columns[j].key;
                const cellValue = row[key];
                if (cellValue == null) {
                    continue;
                }
                const cellValueLC = `${cellValue}`.toLowerCase();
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
    resetFilters() {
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
    sortingDataAccessor(data, active) {
        const value = data[active];
        if (_isNumberValue(value)) {
            const numberValue = Number(value);
            // Numbers beyond `MAX_SAFE_INTEGER` can't be compared reliably so we
            // leave them as strings. For more info: https://goo.gl/y5vbSg
            return numberValue < MAX_SAFE_INTEGER ? numberValue : value;
        }
        return value;
    }
    sortData(data, active, direction) {
        if (!active || direction === '') {
            return data;
        }
        return data.sort((a, b) => {
            let aValue = this.sortingDataAccessor(a, active);
            let bValue = this.sortingDataAccessor(b, active);
            if (a.id === null) {
                return -1;
            }
            else if (b.id === null) {
                return 1;
            }
            // Both null/undefined/equal value check
            if (aValue === bValue) {
                return 0;
            }
            // One null value check
            if (aValue == null && bValue != null) {
                return -1;
            }
            else if (aValue != null && bValue == null) {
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
                return aValue.localeCompare(bValue) * (direction === 'asc' ? 1 : -1);
            }
            // Try to convert to a Number type
            aValue = isNaN(aValue) ? `${aValue}` : +aValue;
            bValue = isNaN(bValue) ? `${bValue}` : +bValue;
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
    addNullRow() {
        return !this.multiple && this.labelForNullValue != null;
    }
};
MatSelectTableComponent.ctorParameters = () => [
    { type: ChangeDetectorRef }
];
__decorate([
    Input(),
    __metadata("design:type", Object)
], MatSelectTableComponent.prototype, "dataSource", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], MatSelectTableComponent.prototype, "multiple", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], MatSelectTableComponent.prototype, "overallSearchEnabled", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], MatSelectTableComponent.prototype, "overallSearchVisible", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], MatSelectTableComponent.prototype, "resetSortOnOpen", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], MatSelectTableComponent.prototype, "resetFiltersOnOpen", void 0);
__decorate([
    Input(),
    __metadata("design:type", Function)
], MatSelectTableComponent.prototype, "customTriggerLabelFn", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], MatSelectTableComponent.prototype, "triggerLabelSort", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], MatSelectTableComponent.prototype, "customTriggerLabelTemplate", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], MatSelectTableComponent.prototype, "labelForNullValue", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], MatSelectTableComponent.prototype, "matSelectConfigurator", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], MatSelectTableComponent.prototype, "matSelectSearchConfigurator", void 0);
__decorate([
    Input(),
    __metadata("design:type", Object)
], MatSelectTableComponent.prototype, "defaultSort", void 0);
__decorate([
    Input(),
    __metadata("design:type", Function)
], MatSelectTableComponent.prototype, "resetOptionAction", void 0);
__decorate([
    Output(),
    __metadata("design:type", EventEmitter)
], MatSelectTableComponent.prototype, "close", void 0);
__decorate([
    ViewChild('componentSelect', { static: true }),
    __metadata("design:type", MatSelect)
], MatSelectTableComponent.prototype, "matSelect", void 0);
__decorate([
    ViewChild(MatSelectSearchComponent, { static: false }),
    __metadata("design:type", MatSelectSearchComponent)
], MatSelectTableComponent.prototype, "matSelectSearch", void 0);
__decorate([
    ViewChild(MatSort, { static: true }),
    __metadata("design:type", MatSort)
], MatSelectTableComponent.prototype, "sort", void 0);
__decorate([
    ViewChild('table', { read: ElementRef, static: true }),
    __metadata("design:type", ElementRef)
], MatSelectTableComponent.prototype, "tableRef", void 0);
__decorate([
    ViewChildren(MatOption),
    __metadata("design:type", QueryList)
], MatSelectTableComponent.prototype, "matOptions", void 0);
MatSelectTableComponent = MatSelectTableComponent_1 = __decorate([
    Component({
        selector: 'ngx-mat-select-table',
        template: "<mat-form-field>\r\n  <mat-select #componentSelect\r\n              [multiple]=\"multiple\"\r\n              disableRipple>\r\n\r\n    <mat-select-trigger>\r\n      <ng-container *ngIf=\"!customTriggerLabelFn\">{{simpleTriggerLabelFn(completeRowList)}}</ng-container>\r\n      <ng-container *ngIf=\"customTriggerLabelFn\">{{customTriggerLabelFn(completeRowList)}}</ng-container>\r\n    </mat-select-trigger>\r\n\r\n    <ngx-mat-select-search *ngIf=\"overallSearchEnabled\"\r\n                           [formControl]=\"overallFilterControl\"\r\n                           [clearSearchInput]=\"resetFiltersOnOpen\"\r\n                           [ngClass]=\"{hidden: overallSearchVisibleState !== true}\">\r\n      <mat-icon *ngIf=\"matSelectSearchConfigurator?.clearIcon\"\r\n                ngxMatSelectSearchClear\r\n                color=\"primary\">{{matSelectSearchConfigurator.clearIcon}}</mat-icon>\r\n    </ngx-mat-select-search>\r\n    <mat-icon *ngIf=\"overallSearchEnabled\"\r\n              (click)=\"toggleOverallSearch()\"\r\n              class=\"overall-search-toggle\"\r\n              color=\"primary\">{{overallSearchVisibleState ? 'arrow_back' : 'search'}}</mat-icon>\r\n\r\n    <table #table\r\n           mat-table\r\n           matSort\r\n           [dataSource]=\"tableDataSource\">\r\n\r\n      <ng-container *ngFor=\"let columnKey of tableColumns; let i = index\"\r\n                    [matColumnDef]=\"columnKey\"\r\n                    [ngSwitch]=\"columnKey\">\r\n\r\n        <ng-container *ngSwitchCase=\"'_selection'\">\r\n          <th mat-header-cell *matHeaderCellDef [ngClass]=\"{selection: true, hidden: !multiple}\"></th>\r\n          <td mat-cell *matCellDef=\"let row\" [ngClass]=\"{selection: true, hidden: !multiple}\">\r\n            <mat-option [value]=\"row.id\" (click)=\"row.id === '' && resetOptionAction ? resetOptionAction() : null\"></mat-option>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container *ngSwitchDefault>\r\n          <th mat-header-cell\r\n              mat-sort-header\r\n              [disabled]=\"!tableColumnsMap.get(columnKey).sortable\"\r\n              *matHeaderCellDef>\r\n            <!-- Header cell -->\r\n            <ng-container [ngSwitch]=\"tableColumnsMap.get(columnKey).filter?.type\">\r\n              <ng-container *ngSwitchCase=\"'string'\"\r\n                            [ngTemplateOutlet]=\"filterTypeString\"\r\n                            [ngTemplateOutletContext]=\"{column: tableColumnsMap.get(columnKey)}\"></ng-container>\r\n              <ng-container *ngSwitchCase=\"'number'\"\r\n                            [ngTemplateOutlet]=\"filterTypeNumber\"\r\n                            [ngTemplateOutletContext]=\"{column: tableColumnsMap.get(columnKey)}\"></ng-container>\r\n              <div *ngSwitchDefault>{{tableColumnsMap.get(columnKey).name}}</div>\r\n            </ng-container>\r\n          </th>\r\n          <td mat-cell *matCellDef=\"let row\"\r\n              [colSpan]=\"addNullRow() && row.id === null && i === 1 ? tableColumns.length : 1\"\r\n              [ngStyle]=\"{display: addNullRow() && row.id === null && i !== 1 ? 'none' : ''}\"\r\n          >\r\n            {{addNullRow() && row.id === null && i === 1 ? labelForNullValue : row[columnKey]}}\r\n          </td>\r\n        </ng-container>\r\n\r\n      </ng-container>\r\n\r\n      <tr mat-header-row *matHeaderRowDef=\"tableColumns; sticky: true\"></tr>\r\n      <tr mat-row *matRowDef=\"let row; columns: tableColumns; let i = index\"\r\n          (click)=\"emulateMatOptionClick($event)\"\r\n          [ngClass]=\"{active: i === tableActiveRow}\"></tr>\r\n    </table>\r\n\r\n  </mat-select>\r\n</mat-form-field>\r\n\r\n<ng-template #filterTypeString\r\n             let-column='column'>\r\n  <mat-form-field\r\n    (click)=\"$event.stopPropagation()\"\r\n    class=\"filter\">\r\n    <input matInput\r\n           [formControl]=\"filterFormControl(column.key)\"\r\n           (keydown)=\"$event.stopPropagation()\"\r\n           (keyup)=\"$event.stopPropagation()\"\r\n           (keypress)=\"$event.stopPropagation()\"\r\n           [placeholder]=\"column.name\"/>\r\n  </mat-form-field>\r\n</ng-template>\r\n\r\n<ng-template #filterTypeNumber\r\n             let-column='column'>\r\n  <mat-form-field\r\n    (click)=\"$event.stopPropagation()\"\r\n    class=\"filter\">\r\n    <input matInput\r\n           [formControl]=\"filterFormControl(column.key)\"\r\n           (keydown)=\"$event.stopPropagation()\"\r\n           (keyup)=\"$event.stopPropagation()\"\r\n           (keypress)=\"$event.stopPropagation()\"\r\n           [placeholder]=\"column.name\"\r\n           type=\"number\"\r\n           appInputRestriction=\"integer\"/>\r\n  </mat-form-field>\r\n</ng-template>\r\n",
        exportAs: 'ngx-mat-select-table',
        changeDetection: ChangeDetectionStrategy.OnPush,
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => MatSelectTableComponent_1),
                multi: true
            }
        ],
        styles: [":host{display:block}:host mat-form-field{width:100%}::ng-deep .mat-select-panel.mat-select-search-table-panel{overflow-x:auto!important}::ng-deep .mat-select-panel.mat-select-search-table-panel .overall-search-toggle{z-index:102;position:absolute;left:13px;top:17px;cursor:pointer}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search{position:absolute;z-index:101}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search.hidden{display:none}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search .mat-select-search-inner{height:56px}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search .mat-select-search-inner .mat-select-search-input{margin-left:26px;width:calc(100% - 26px)}::ng-deep .mat-select-panel.mat-select-search-table-panel table{width:100%}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr{cursor:pointer;height:48px;max-height:48px}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr mat-option{height:48px;max-height:48px}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr.active{background:rgba(0,0,0,.04)}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td{-webkit-user-select:none;user-select:none;border-bottom:0!important;box-shadow:inset 0 -1px 0 0 rgba(0,0,0,.12)}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th ::ng-deep .mat-sort-header-container{height:55px}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th ::ng-deep .mat-sort-header-container mat-form-field .mat-form-field-infix{width:initial}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th[aria-sort] ::ng-deep .mat-sort-header-arrow{opacity:1!important}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td mat-option,::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th mat-option{background:0 0!important}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td.selection,::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th.selection{width:56px;padding:0;margin:0}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td.selection.hidden mat-option,::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th.selection.hidden mat-option{visibility:hidden}"]
    }),
    __metadata("design:paramtypes", [ChangeDetectorRef])
], MatSelectTableComponent);

let MatSelectTableInputRestrictionDirective = class MatSelectTableInputRestrictionDirective {
    onKeyPress(event) {
        if (this.appInputRestriction === 'integer') {
            this.integerOnly(event);
        }
    }
    integerOnly(event) {
        const e = event;
        if (['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].indexOf(e.key) === -1) {
            e.preventDefault();
        }
    }
    onPaste(event) {
        let regex;
        if (this.appInputRestriction === 'integer') {
            regex = /^[0-9]*$/;
        }
        const e = event;
        const pasteData = e.clipboardData.getData('text/plain');
        if (!pasteData.match(regex)) {
            e.preventDefault();
        }
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], MatSelectTableInputRestrictionDirective.prototype, "appInputRestriction", void 0);
__decorate([
    HostListener('keypress', ['$event']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MatSelectTableInputRestrictionDirective.prototype, "onKeyPress", null);
__decorate([
    HostListener('paste', ['$event']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MatSelectTableInputRestrictionDirective.prototype, "onPaste", null);
MatSelectTableInputRestrictionDirective = __decorate([
    Directive({
        selector: '[appInputRestriction]'
    })
], MatSelectTableInputRestrictionDirective);

let NgxMatSelectTableModule = class NgxMatSelectTableModule {
};
NgxMatSelectTableModule = __decorate([
    NgModule({
        declarations: [
            MatSelectTableComponent,
            MatSelectTableInputRestrictionDirective
        ],
        imports: [
            CommonModule,
            FormsModule,
            ReactiveFormsModule,
            MatSelectModule,
            MatSortModule,
            MatOptionModule,
            MatCommonModule,
            MatTableModule,
            MatInputModule,
            MatIconModule,
            NgxMatSelectSearchModule
        ],
        providers: [],
        bootstrap: [MatSelectTableComponent],
        exports: [MatSelectTableComponent]
    })
], NgxMatSelectTableModule);

/**
 * Generated bundle index. Do not edit.
 */

export { MatSelectTableComponent, NgxMatSelectTableModule, MatSelectTableInputRestrictionDirective as ɵa };
//# sourceMappingURL=ngx-mat-select-table.js.map
