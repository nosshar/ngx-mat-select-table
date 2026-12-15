(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('@angular/core'), require('@angular/forms'), require('rxjs'), require('@angular/material/core'), require('@angular/material/select'), require('@angular/material/sort'), require('@angular/cdk/coercion'), require('rxjs/operators'), require('ngx-mat-select-search'), require('@angular/common'), require('@angular/material/icon'), require('@angular/material/input'), require('@angular/material/table')) :
    typeof define === 'function' && define.amd ? define('ngx-mat-select-table', ['exports', '@angular/core', '@angular/forms', 'rxjs', '@angular/material/core', '@angular/material/select', '@angular/material/sort', '@angular/cdk/coercion', 'rxjs/operators', 'ngx-mat-select-search', '@angular/common', '@angular/material/icon', '@angular/material/input', '@angular/material/table'], factory) :
    (global = global || self, factory(global['ngx-mat-select-table'] = {}, global.ng.core, global.ng.forms, global.rxjs, global.ng.material.core, global.ng.material.select, global.ng.material.sort, global.ng.cdk.coercion, global.rxjs.operators, global.ngxMatSelectSearch, global.ng.common, global.ng.material.icon, global.ng.material.input, global.ng.material.table));
}(this, (function (exports, core, forms, rxjs, core$1, select, sort, coercion, operators, ngxMatSelectSearch, common, icon, input, table) { 'use strict';

    /*! *****************************************************************************
    Copyright (c) Microsoft Corporation.

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
    REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
    AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
    INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
    LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
    OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
    PERFORMANCE OF THIS SOFTWARE.
    ***************************************************************************** */
    /* global Reflect, Promise */

    var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };

    function __extends(d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    }

    var __assign = function() {
        __assign = Object.assign || function __assign(t) {
            for (var s, i = 1, n = arguments.length; i < n; i++) {
                s = arguments[i];
                for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
            }
            return t;
        };
        return __assign.apply(this, arguments);
    };

    function __rest(s, e) {
        var t = {};
        for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
            t[p] = s[p];
        if (s != null && typeof Object.getOwnPropertySymbols === "function")
            for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
                if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                    t[p[i]] = s[p[i]];
            }
        return t;
    }

    function __decorate(decorators, target, key, desc) {
        var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
        if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
        else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
        return c > 3 && r && Object.defineProperty(target, key, r), r;
    }

    function __param(paramIndex, decorator) {
        return function (target, key) { decorator(target, key, paramIndex); }
    }

    function __metadata(metadataKey, metadataValue) {
        if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
    }

    function __awaiter(thisArg, _arguments, P, generator) {
        function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
        return new (P || (P = Promise))(function (resolve, reject) {
            function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
            function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
            function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
            step((generator = generator.apply(thisArg, _arguments || [])).next());
        });
    }

    function __generator(thisArg, body) {
        var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
        return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
        function verb(n) { return function (v) { return step([n, v]); }; }
        function step(op) {
            if (f) throw new TypeError("Generator is already executing.");
            while (_) try {
                if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
                if (y = 0, t) op = [op[0] & 2, t.value];
                switch (op[0]) {
                    case 0: case 1: t = op; break;
                    case 4: _.label++; return { value: op[1], done: false };
                    case 5: _.label++; y = op[1]; op = [0]; continue;
                    case 7: op = _.ops.pop(); _.trys.pop(); continue;
                    default:
                        if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                        if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                        if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                        if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                        if (t[2]) _.ops.pop();
                        _.trys.pop(); continue;
                }
                op = body.call(thisArg, _);
            } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
            if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
        }
    }

    function __createBinding(o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
    }

    function __exportStar(m, exports) {
        for (var p in m) if (p !== "default" && !exports.hasOwnProperty(p)) exports[p] = m[p];
    }

    function __values(o) {
        var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
        if (m) return m.call(o);
        if (o && typeof o.length === "number") return {
            next: function () {
                if (o && i >= o.length) o = void 0;
                return { value: o && o[i++], done: !o };
            }
        };
        throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    }

    function __read(o, n) {
        var m = typeof Symbol === "function" && o[Symbol.iterator];
        if (!m) return o;
        var i = m.call(o), r, ar = [], e;
        try {
            while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
        }
        catch (error) { e = { error: error }; }
        finally {
            try {
                if (r && !r.done && (m = i["return"])) m.call(i);
            }
            finally { if (e) throw e.error; }
        }
        return ar;
    }

    function __spread() {
        for (var ar = [], i = 0; i < arguments.length; i++)
            ar = ar.concat(__read(arguments[i]));
        return ar;
    }

    function __spreadArrays() {
        for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
        for (var r = Array(s), k = 0, i = 0; i < il; i++)
            for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
                r[k] = a[j];
        return r;
    };

    function __await(v) {
        return this instanceof __await ? (this.v = v, this) : new __await(v);
    }

    function __asyncGenerator(thisArg, _arguments, generator) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var g = generator.apply(thisArg, _arguments || []), i, q = [];
        return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i;
        function verb(n) { if (g[n]) i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; }
        function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
        function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
        function fulfill(value) { resume("next", value); }
        function reject(value) { resume("throw", value); }
        function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
    }

    function __asyncDelegator(o) {
        var i, p;
        return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
        function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: n === "return" } : f ? f(v) : v; } : f; }
    }

    function __asyncValues(o) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var m = o[Symbol.asyncIterator], i;
        return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
        function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
        function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
    }

    function __makeTemplateObject(cooked, raw) {
        if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
        return cooked;
    };

    function __importStar(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
        result.default = mod;
        return result;
    }

    function __importDefault(mod) {
        return (mod && mod.__esModule) ? mod : { default: mod };
    }

    function __classPrivateFieldGet(receiver, privateMap) {
        if (!privateMap.has(receiver)) {
            throw new TypeError("attempted to get private field on non-instance");
        }
        return privateMap.get(receiver);
    }

    function __classPrivateFieldSet(receiver, privateMap, value) {
        if (!privateMap.has(receiver)) {
            throw new TypeError("attempted to set private field on non-instance");
        }
        privateMap.set(receiver, value);
        return value;
    }

    var MAX_SAFE_INTEGER = 9007199254740991;
    // Limit the configurators to public inputs. Form and selection state, panelClass
    // and clearSearchInput are managed by the wrapper.
    var SELECT_INPUTS = [
        'placeholder', 'required', 'disableOptionCentering', 'compareWith', 'ariaLabel', 'ariaLabelledby',
        'errorStateMatcher', 'typeaheadDebounceInterval', 'sortComparator', 'id', 'disableRipple', 'disabled'
    ];
    var SEARCH_INPUTS = [
        'placeholderLabel', 'type', 'noEntriesFoundLabel', 'indexAndLengthScreenReaderText', 'searching',
        'disableInitialFocus', 'preventHomeEndKeyPropagation', 'disableScrollToActiveOnOptionsChanged', 'ariaLabel',
        'showToggleAllCheckbox', 'toggleAllCheckboxChecked', 'toggleAllCheckboxIndeterminate',
        'toggleAllCheckboxTooltipMessage', 'toogleAllCheckboxTooltipPosition'
    ];
    var MatSelectTableComponent = /** @class */ (function () {
        function MatSelectTableComponent(cd) {
            this.cd = cd;
            this.nullRow = { id: null };
            this.close = new core.EventEmitter();
            this.tableDataSource = [];
            this.tableColumns = [];
            this.filteredOutRows = Object.create(null);
            this.completeRowList = [];
            this.completeValueList = [];
            this.previousRows = [];
            /** Subject that emits when the component has been destroyed. */
            this._onDestroy = new rxjs.Subject();
            this._onSelectOpen = new rxjs.Subject();
            this._onOptionsChange = new rxjs.Subject();
            this.tableColumnsMap = new Map();
            this.filterControls = new forms.FormGroup({});
            this.overallFilterControl = new forms.FormControl('');
        }
        MatSelectTableComponent_1 = MatSelectTableComponent;
        MatSelectTableComponent.prototype.ngOnInit = function () {
            var _this = this;
            this.multiple = this.multiple || false;
            this.matSelect.openedChange
                .pipe(operators.takeUntil(this._onDestroy))
                .subscribe(function (opened) {
                // Material emits openedChange after its animation. A user can already be
                // typing by then, so clear the previous search when the panel closes.
                if (!opened && (_this.resetFiltersOnOpen !== false || !_this.matOptions.length)) {
                    _this.resetFilters();
                }
                _this.overallSearchVisibleState = _this.overallSearchVisible !== false;
                if (_this.resetSortOnOpen !== false) {
                    _this.sort.sort({ id: '', start: 'asc', disableClear: false });
                }
                if (!opened) {
                    _this.close.emit(!opened);
                    return;
                }
                if (_this.overallSearchEnabled) {
                    _this.proxyMatSelectSearchConfiguration(_this.matSelectSearchConfigurator);
                }
                // Measure the actual header instead of depending on MatTable's internal row outlets.
                var panel = _this.matSelect.panel.nativeElement;
                var height = panel.getBoundingClientRect().height;
                var header = _this.tableRef.nativeElement.querySelector('tr[mat-header-row]');
                panel.style.maxHeight = height + header.getBoundingClientRect().height + "px";
                var config = _this.matSelectSearchConfigurator || {};
                if (!config.disableScrollToActiveOnOptionsChanged && _this.completeRowList.length) {
                    var firstValue_1 = _this.completeRowList[0].id;
                    _this._onSelectOpen.pipe(operators.debounceTime(1), operators.take(1), operators.takeUntil(_this._onDestroy)).subscribe(function () {
                        var index = _this.tableDataSource.findIndex(function (row) { return row.id === firstValue_1; });
                        if (index >= 0) {
                            _this.matSelect._keyManager.setActiveItem(index);
                            _this.cd.detectChanges();
                        }
                    });
                }
            });
        };
        MatSelectTableComponent.prototype.ngAfterViewInit = function () {
            var _this = this;
            rxjs.merge(this._onOptionsChange, this.sort.sortChange, this.filterControls.valueChanges, this.overallFilterControl.valueChanges)
                .pipe(operators.startWith(null), operators.debounceTime(100), operators.takeUntil(this._onDestroy))
                .subscribe(function () {
                var dataClone = _this.rows.slice();
                if (_this.addNullRow()) {
                    dataClone.unshift(_this.nullRow);
                }
                // Apply filtering
                if (_this.overallSearchEnabled && _this.overallSearchVisibleState) {
                    _this.applyOverallFilter(dataClone);
                }
                else {
                    _this.applyColumnLevelFilters(dataClone);
                }
                // Inherit default sorting options if sort not specified
                if (!_this.sort.active && _this.defaultSort != null && _this.defaultSort.active) {
                    _this.sort.active = _this.defaultSort.active;
                    _this.sort.direction = _this.defaultSort.direction;
                }
                // Apply default or manual sorting
                _this.tableDataSource = !_this.sort.active ?
                    dataClone : _this.sortData(dataClone, _this.sort.active, _this.sort.direction);
                _this.cd.detectChanges();
                _this._onSelectOpen.next();
            });
            // Manually sort data for this.matSelect.options (QueryList<MatOption>) and notify matSelect.options of changes
            // It's important to keep this.matSelect.options order synchronized with data in the table
            //     because this.matSelect.options (QueryList<MatOption>) doesn't update it's state after table data is changed
            this.matOptions.changes.pipe(operators.takeUntil(this._onDestroy)).subscribe(function () {
                var options = new Map(_this.matOptions.map(function (option) { return [option.value, option]; }));
                _this.matSelect.options.reset(_this.tableDataSource.map(function (row) { return options.get(row.id); }).filter(Boolean));
                _this.matSelect.options.notifyOnChanges();
            });
            this.matSelect._keyManager.change
                .pipe(operators.takeUntil(this._onDestroy))
                .subscribe(function (activeRow) { return _this.tableActiveRow = activeRow; });
        };
        Object.defineProperty(MatSelectTableComponent.prototype, "rows", {
            get: function () {
                return this.dataSource && this.dataSource.data || [];
            },
            enumerable: true,
            configurable: true
        });
        // The demo and existing clients edit the input array in place. Observe those edits
        // without overwriting the caller's array methods or retaining the component there.
        MatSelectTableComponent.prototype.ngDoCheck = function () {
            var _this = this;
            var rows = this.rows;
            if (rows.length !== this.previousRows.length || rows.some(function (row, i) { return row !== _this.previousRows[i]; })) {
                this.previousRows = rows.slice();
                this.resolveSelection();
                this._onOptionsChange.next();
            }
        };
        MatSelectTableComponent.prototype.ngOnDestroy = function () {
            this._onSelectOpen.complete();
            this._onDestroy.next();
            this._onDestroy.complete();
        };
        MatSelectTableComponent.prototype.registerOnChange = function (fn) {
            var _this = this;
            this.matSelect.registerOnChange(function (value) {
                if (!_this.multiple) {
                    _this.updateCompleteRowList(value);
                    fn(value);
                    return;
                }
                // MatSelect only knows the visible options. Preserve hidden IDs and their
                // original order. Keep string and number IDs distinct and publish snapshots.
                var visible = new Set(_this.tableDataSource.map(function (row) { return row.id; }));
                var selected = new Set(value);
                var next = new Set(_this.completeValueList.filter(function (id) { return !visible.has(id) || selected.has(id); }));
                selected.forEach(function (id) { return next.add(id); });
                if (next.size > 1) {
                    next.delete('');
                }
                _this.completeValueList = Array.from(next);
                _this.resolveSelection();
                _this.matSelect.value = _this.completeValueList;
                fn(_this.completeValueList.slice());
                if (!next.size && _this.resetOptionAction) {
                    _this.resetOptionAction();
                }
            });
        };
        MatSelectTableComponent.prototype.registerOnTouched = function (fn) {
            this.matSelect.registerOnTouched(fn);
        };
        MatSelectTableComponent.prototype.setDisabledState = function (isDisabled) {
            this.matSelect.setDisabledState(isDisabled);
        };
        MatSelectTableComponent.prototype.writeValue = function (value) {
            this.updateCompleteRowList(value);
            // In Material 8 writeValue alone does not update the value restored after filtering.
            this.matSelect.value = value;
            this.cd.markForCheck();
        };
        MatSelectTableComponent.prototype.ngOnChanges = function (changes) {
            var _this = this;
            if (changes.resetFiltersOnOpen != null && changes.resetFiltersOnOpen.currentValue !== false) {
                this.resetFilters();
            }
            if (changes.dataSource) {
                this.resolveSelection();
            }
            // Proxy @Input bindings to MatSelect
            if (changes.matSelectConfigurator || changes.overallSearchEnabled || changes.dataSource) {
                var configuration_1 = this.matSelectConfigurator || {};
                Object.keys(configuration_1)
                    .filter(function (key) { return SELECT_INPUTS.includes(key); })
                    .forEach(function (key) { return _this.matSelect[key] = configuration_1[key]; });
                var panelClass = [];
                panelClass.push('mat-select-search-table-panel');
                if (configuration_1.panelClass != null) {
                    panelClass.push(configuration_1.panelClass);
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
                var columns = this.dataSource ? this.dataSource.columns : [];
                this.tableDataSource = this.rows.slice();
                if (this.addNullRow()) {
                    this.tableDataSource.unshift(this.nullRow);
                }
                this.tableColumns = __spread(['_selection'], columns.map(function (column) { return column.key; }));
                this.tableColumnsMap.clear();
                columns.forEach(function (column) { return _this.tableColumnsMap.set(column.key, column); });
                this._onOptionsChange.next();
            }
        };
        MatSelectTableComponent.prototype.emulateMatOptionClick = function (event) {
            if (event.composedPath()
                .filter(function (et) { return et instanceof HTMLElement; })
                .some(function (et) { return et.tagName.toLowerCase() === 'mat-option'; })) {
                return;
            }
            if (!(event.target instanceof HTMLElement)) {
                return;
            }
            var rowElement = event.target;
            while (rowElement != null && rowElement instanceof HTMLElement && rowElement.tagName.toLowerCase() !== 'tr') {
                rowElement = rowElement.parentElement;
            }
            if (rowElement === null) {
                return;
            }
            var childOption = rowElement.querySelector('mat-option');
            if (!childOption) {
                return;
            }
            childOption.click();
        };
        MatSelectTableComponent.prototype.filterFormControl = function (key) {
            if (!this.filterControls.contains(key)) {
                this.filterControls.registerControl(key, new forms.FormControl(''));
            }
            return this.filterControls.get(key);
        };
        MatSelectTableComponent.prototype.simpleTriggerLabelFn = function (value) {
            var _this = this;
            if (this.triggerLabelSort != null) {
                value = this.sortData(value.slice(), this.triggerLabelSort.active, this.triggerLabelSort.direction);
            }
            return value.map(function (row) {
                if (row == null) {
                    return '';
                }
                if (_this.customTriggerLabelTemplate == null
                    || typeof _this.customTriggerLabelTemplate !== 'string'
                    || _this.customTriggerLabelTemplate.trim().length === 0) {
                    return "" + row.id;
                }
                var atLeastPartialSubstitution = false;
                var substitution = _this.customTriggerLabelTemplate.replace(/[$]{1}[{]{1}([^}]+)[}]{1}?/g, function (_, key) {
                    return row[key] != null && (atLeastPartialSubstitution = true) ? row[key] : '';
                });
                if (atLeastPartialSubstitution === false) {
                    return "" + row.id;
                }
                return substitution.trim();
            }).join(', ');
        };
        MatSelectTableComponent.prototype.toggleOverallSearch = function () {
            var _this = this;
            this.overallSearchVisibleState = !this.overallSearchVisibleState;
            this.resetFilters();
            if (this.overallSearchVisibleState) {
                rxjs.timer(0).pipe(operators.takeUntil(this._onDestroy)).subscribe(function () { return _this.matSelectSearch._focus(); });
            }
        };
        MatSelectTableComponent.prototype.updateCompleteRowList = function (value) {
            var values = Array.isArray(value) ? value : [value];
            this.completeValueList = values.filter(function (id) { return id != null; });
            this.resolveSelection();
        };
        MatSelectTableComponent.prototype.resolveSelection = function () {
            var byId = new Map(this.rows.map(function (row) { return [row.id, row]; }));
            this.completeRowList = this.completeValueList.map(function (id) { return byId.get(id); }).filter(Boolean);
        };
        MatSelectTableComponent.prototype.proxyMatSelectSearchConfiguration = function (configuration) {
            var _this = this;
            if (this.matSelectSearch == null) {
                return;
            }
            // Proxy @Input bindings to NgxMatSelectSearch
            Object.keys(configuration || {})
                .filter(function (key) { return SEARCH_INPUTS.includes(key); })
                .forEach(function (key) { return _this.matSelectSearch[key] = configuration[key]; });
        };
        MatSelectTableComponent.prototype.applyColumnLevelFilters = function (data) {
            var _this = this;
            this.filteredOutRows = Object.create(null);
            var filters = {};
            Object.keys(this.filterControls.controls)
                .filter(function (key) { return _this.tableColumnsMap.has(key)
                && _this.tableColumnsMap.get(key).filter != null
                // If filter is enabled
                && _this.tableColumnsMap.get(key).filter.enabled !== false; })
                .filter(function (key) {
                var value = _this.filterControls.get(key).value;
                return value != null
                    // If an array - check it's not empty
                    && ((Array.isArray(value) && value.length > 0)
                        // If string - check that not blank
                        || (typeof value === 'string' && value.trim().length > 0)
                        // If number - check that toString() is not blank
                        || (typeof value === 'number' && ("" + value).trim().length > 0));
            })
                .forEach(function (key) { return filters[key] = {
                filter: _this.tableColumnsMap.get(key).filter,
                value: _this.filterControls.get(key).value
            }; });
            var filterKeys = Object.keys(filters);
            for (var i = data.length - 1; i >= 0; i--) {
                for (var k = 0; k < filterKeys.length; k++) {
                    var filterKey = filterKeys[k];
                    var row = data[i];
                    if (row == null) {
                        continue;
                    }
                    var cellValue = row[filterKey];
                    if (cellValue == null) {
                        data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                        break;
                    }
                    var filter = filters[filterKey];
                    var comparator = filter.filter.comparator;
                    if (typeof filter.filter.comparatorFn === 'function') {
                        if (!filter.filter.comparatorFn.call(null, cellValue, filter.value, row)) {
                            data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                            break;
                        }
                    }
                    else if (comparator == null || comparator === 'equals') {
                        if (filter.value !== cellValue) {
                            data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                            break;
                        }
                    }
                    else if (typeof cellValue === 'string' && typeof filter.value === 'string') {
                        var cellValueLC = ("" + cellValue).toLowerCase();
                        var filterValueLC = filter.value.toLowerCase();
                        if (comparator === 'equalsIgnoreCase') {
                            if (filterValueLC !== cellValueLC) {
                                data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                                break;
                            }
                        }
                        else if (comparator === 'contains') {
                            if (cellValue.indexOf(filter.value) === -1) {
                                data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                                break;
                            }
                        }
                        else if (comparator === 'containsIgnoreCase') {
                            if (cellValueLC.indexOf(filterValueLC) === -1) {
                                data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                                break;
                            }
                        }
                        else if (comparator === 'startsWith') {
                            if (!cellValue.startsWith(filter.value)) {
                                data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                                break;
                            }
                        }
                        else if (comparator === 'startsWithIgnoreCase') {
                            if (!cellValueLC.startsWith(filterValueLC)) {
                                data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                                break;
                            }
                        }
                    }
                }
            }
        };
        MatSelectTableComponent.prototype.applyOverallFilter = function (data) {
            var _this = this;
            this.filteredOutRows = Object.create(null);
            if (this.overallFilterControl.value == null) {
                return;
            }
            var filterValueLC = this.overallFilterControl.value.toLowerCase();
            if (filterValueLC.trim().length === 0) {
                return;
            }
            for (var i = data.length - 1; i >= 0; i--) {
                var row = data[i];
                var rowShouldBeFiltered = true;
                for (var j = this.dataSource.columns.length - 1; j >= 0; j--) {
                    var key = this.dataSource.columns[j].key;
                    var cellValue = row[key];
                    if (cellValue == null) {
                        continue;
                    }
                    var cellValueLC = ("" + cellValue).toLowerCase();
                    if (cellValueLC.indexOf(filterValueLC) !== -1) {
                        rowShouldBeFiltered = false;
                        break;
                    }
                }
                if (rowShouldBeFiltered) {
                    data.splice(i, 1).forEach(function (item) { return _this.filteredOutRows["" + item.id] = item; });
                }
            }
        };
        MatSelectTableComponent.prototype.resetFilters = function () {
            var _this = this;
            this.overallFilterControl.setValue('');
            Object.keys(this.filterControls.controls)
                .forEach(function (key) { return _this.filterControls.get(key).setValue(''); });
        };
        /**
         * Taken from {@see MatTableDataSource#sortingDataAccessor}
         *
         * @param data
         * @param sortHeaderId
         */
        MatSelectTableComponent.prototype.sortingDataAccessor = function (data, active) {
            var value = data[active];
            if (coercion._isNumberValue(value)) {
                var numberValue = Number(value);
                // Numbers beyond `MAX_SAFE_INTEGER` can't be compared reliably so we
                // leave them as strings. For more info: https://goo.gl/y5vbSg
                return numberValue < MAX_SAFE_INTEGER ? numberValue : value;
            }
            return value;
        };
        MatSelectTableComponent.prototype.sortData = function (data, active, direction) {
            var _this = this;
            if (!active || direction === '') {
                return data;
            }
            return data.sort(function (a, b) {
                var aValue = _this.sortingDataAccessor(a, active);
                var bValue = _this.sortingDataAccessor(b, active);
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
                aValue = isNaN(aValue) ? "" + aValue : +aValue;
                bValue = isNaN(bValue) ? "" + bValue : +bValue;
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
        };
        MatSelectTableComponent.prototype.addNullRow = function () {
            return !this.multiple && this.labelForNullValue != null;
        };
        var MatSelectTableComponent_1;
        MatSelectTableComponent.ctorParameters = function () { return [
            { type: core.ChangeDetectorRef }
        ]; };
        __decorate([
            core.Input(),
            __metadata("design:type", Object)
        ], MatSelectTableComponent.prototype, "dataSource", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Boolean)
        ], MatSelectTableComponent.prototype, "multiple", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Boolean)
        ], MatSelectTableComponent.prototype, "overallSearchEnabled", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Boolean)
        ], MatSelectTableComponent.prototype, "overallSearchVisible", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Boolean)
        ], MatSelectTableComponent.prototype, "resetSortOnOpen", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Boolean)
        ], MatSelectTableComponent.prototype, "resetFiltersOnOpen", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Function)
        ], MatSelectTableComponent.prototype, "customTriggerLabelFn", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Object)
        ], MatSelectTableComponent.prototype, "triggerLabelSort", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", String)
        ], MatSelectTableComponent.prototype, "customTriggerLabelTemplate", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", String)
        ], MatSelectTableComponent.prototype, "labelForNullValue", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Object)
        ], MatSelectTableComponent.prototype, "matSelectConfigurator", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Object)
        ], MatSelectTableComponent.prototype, "matSelectSearchConfigurator", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Object)
        ], MatSelectTableComponent.prototype, "defaultSort", void 0);
        __decorate([
            core.Input(),
            __metadata("design:type", Function)
        ], MatSelectTableComponent.prototype, "resetOptionAction", void 0);
        __decorate([
            core.Output(),
            __metadata("design:type", core.EventEmitter)
        ], MatSelectTableComponent.prototype, "close", void 0);
        __decorate([
            core.ViewChild('componentSelect', { static: true }),
            __metadata("design:type", select.MatSelect)
        ], MatSelectTableComponent.prototype, "matSelect", void 0);
        __decorate([
            core.ViewChild(ngxMatSelectSearch.MatSelectSearchComponent, { static: false }),
            __metadata("design:type", ngxMatSelectSearch.MatSelectSearchComponent)
        ], MatSelectTableComponent.prototype, "matSelectSearch", void 0);
        __decorate([
            core.ViewChild(sort.MatSort, { static: true }),
            __metadata("design:type", sort.MatSort)
        ], MatSelectTableComponent.prototype, "sort", void 0);
        __decorate([
            core.ViewChild('table', { read: core.ElementRef, static: true }),
            __metadata("design:type", core.ElementRef)
        ], MatSelectTableComponent.prototype, "tableRef", void 0);
        __decorate([
            core.ViewChildren(core$1.MatOption),
            __metadata("design:type", core.QueryList)
        ], MatSelectTableComponent.prototype, "matOptions", void 0);
        MatSelectTableComponent = MatSelectTableComponent_1 = __decorate([
            core.Component({
                selector: 'ngx-mat-select-table',
                template: "<mat-form-field>\r\n  <mat-select #componentSelect\r\n              [multiple]=\"multiple\"\r\n              disableRipple>\r\n\r\n    <mat-select-trigger>\r\n      <ng-container *ngIf=\"!customTriggerLabelFn\">{{simpleTriggerLabelFn(completeRowList)}}</ng-container>\r\n      <ng-container *ngIf=\"customTriggerLabelFn\">{{customTriggerLabelFn(completeRowList)}}</ng-container>\r\n    </mat-select-trigger>\r\n\r\n    <ngx-mat-select-search *ngIf=\"overallSearchEnabled\"\r\n                           [formControl]=\"overallFilterControl\"\r\n                           [clearSearchInput]=\"resetFiltersOnOpen\"\r\n                           [ngClass]=\"{hidden: overallSearchVisibleState !== true}\">\r\n      <mat-icon *ngIf=\"matSelectSearchConfigurator?.clearIcon\"\r\n                ngxMatSelectSearchClear\r\n                color=\"primary\">{{matSelectSearchConfigurator.clearIcon}}</mat-icon>\r\n    </ngx-mat-select-search>\r\n    <mat-icon *ngIf=\"overallSearchEnabled\"\r\n              (click)=\"toggleOverallSearch()\"\r\n              class=\"overall-search-toggle\"\r\n              color=\"primary\">{{overallSearchVisibleState ? 'arrow_back' : 'search'}}</mat-icon>\r\n\r\n    <table #table\r\n           mat-table\r\n           matSort\r\n           [dataSource]=\"tableDataSource\">\r\n\r\n      <ng-container *ngFor=\"let columnKey of tableColumns; let i = index\"\r\n                    [matColumnDef]=\"columnKey\"\r\n                    [ngSwitch]=\"columnKey\">\r\n\r\n        <ng-container *ngSwitchCase=\"'_selection'\">\r\n          <th mat-header-cell *matHeaderCellDef [ngClass]=\"{selection: true, hidden: !multiple}\"></th>\r\n          <td mat-cell *matCellDef=\"let row\" [ngClass]=\"{selection: true, hidden: !multiple}\">\r\n            <mat-option [value]=\"row.id\" (click)=\"row.id === '' && resetOptionAction ? resetOptionAction() : null\"></mat-option>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container *ngSwitchDefault>\r\n          <th mat-header-cell\r\n              mat-sort-header\r\n              [disabled]=\"!tableColumnsMap.get(columnKey).sortable\"\r\n              *matHeaderCellDef>\r\n            <!-- Header cell -->\r\n            <ng-container [ngSwitch]=\"tableColumnsMap.get(columnKey).filter?.type\">\r\n              <ng-container *ngSwitchCase=\"'string'\"\r\n                            [ngTemplateOutlet]=\"filterTypeString\"\r\n                            [ngTemplateOutletContext]=\"{column: tableColumnsMap.get(columnKey)}\"></ng-container>\r\n              <ng-container *ngSwitchCase=\"'number'\"\r\n                            [ngTemplateOutlet]=\"filterTypeNumber\"\r\n                            [ngTemplateOutletContext]=\"{column: tableColumnsMap.get(columnKey)}\"></ng-container>\r\n              <div *ngSwitchDefault>{{tableColumnsMap.get(columnKey).name}}</div>\r\n            </ng-container>\r\n          </th>\r\n          <td mat-cell *matCellDef=\"let row\"\r\n              [colSpan]=\"addNullRow() && row.id === null && i === 1 ? tableColumns.length : 1\"\r\n              [ngStyle]=\"{display: addNullRow() && row.id === null && i !== 1 ? 'none' : ''}\"\r\n          >\r\n            {{addNullRow() && row.id === null && i === 1 ? labelForNullValue : row[columnKey]}}\r\n          </td>\r\n        </ng-container>\r\n\r\n      </ng-container>\r\n\r\n      <tr mat-header-row *matHeaderRowDef=\"tableColumns; sticky: true\"></tr>\r\n      <tr mat-row *matRowDef=\"let row; columns: tableColumns; let i = index\"\r\n          (click)=\"emulateMatOptionClick($event)\"\r\n          [ngClass]=\"{active: i === tableActiveRow}\"></tr>\r\n    </table>\r\n\r\n  </mat-select>\r\n</mat-form-field>\r\n\r\n<ng-template #filterTypeString\r\n             let-column='column'>\r\n  <mat-form-field\r\n    (click)=\"$event.stopPropagation()\"\r\n    class=\"filter\">\r\n    <input matInput\r\n           [formControl]=\"filterFormControl(column.key)\"\r\n           (keydown)=\"$event.stopPropagation()\"\r\n           (keyup)=\"$event.stopPropagation()\"\r\n           (keypress)=\"$event.stopPropagation()\"\r\n           [placeholder]=\"column.name\"/>\r\n  </mat-form-field>\r\n</ng-template>\r\n\r\n<ng-template #filterTypeNumber\r\n             let-column='column'>\r\n  <mat-form-field\r\n    (click)=\"$event.stopPropagation()\"\r\n    class=\"filter\">\r\n    <input matInput\r\n           [formControl]=\"filterFormControl(column.key)\"\r\n           (keydown)=\"$event.stopPropagation()\"\r\n           (keyup)=\"$event.stopPropagation()\"\r\n           (keypress)=\"$event.stopPropagation()\"\r\n           [placeholder]=\"column.name\"\r\n           type=\"number\"\r\n           appInputRestriction=\"integer\"/>\r\n  </mat-form-field>\r\n</ng-template>\r\n",
                exportAs: 'ngx-mat-select-table',
                changeDetection: core.ChangeDetectionStrategy.OnPush,
                providers: [
                    {
                        provide: forms.NG_VALUE_ACCESSOR,
                        useExisting: core.forwardRef(function () { return MatSelectTableComponent_1; }),
                        multi: true
                    }
                ],
                styles: [":host{display:block}:host mat-form-field{width:100%}::ng-deep .mat-select-panel.mat-select-search-table-panel{overflow-x:auto!important}::ng-deep .mat-select-panel.mat-select-search-table-panel .overall-search-toggle{z-index:102;position:absolute;left:13px;top:17px;cursor:pointer}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search{position:absolute;z-index:101}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search.hidden{display:none}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search .mat-select-search-inner{height:56px}::ng-deep .mat-select-panel.mat-select-search-table-panel ngx-mat-select-search .mat-select-search-inner .mat-select-search-input{margin-left:26px;width:calc(100% - 26px)}::ng-deep .mat-select-panel.mat-select-search-table-panel table{width:100%}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr{cursor:pointer;height:48px;max-height:48px}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr mat-option{height:48px;max-height:48px}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr.active{background:rgba(0,0,0,.04)}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td{-webkit-user-select:none;user-select:none;border-bottom:0!important;box-shadow:inset 0 -1px 0 0 rgba(0,0,0,.12)}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th ::ng-deep .mat-sort-header-container{height:55px}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th ::ng-deep .mat-sort-header-container mat-form-field .mat-form-field-infix{width:initial}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th[aria-sort] ::ng-deep .mat-sort-header-arrow{opacity:1!important}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td mat-option,::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th mat-option{background:0 0!important}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td.selection,::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th.selection{width:56px;padding:0;margin:0}::ng-deep .mat-select-panel.mat-select-search-table-panel table tr td.selection.hidden mat-option,::ng-deep .mat-select-panel.mat-select-search-table-panel table tr th.selection.hidden mat-option{visibility:hidden}"]
            }),
            __metadata("design:paramtypes", [core.ChangeDetectorRef])
        ], MatSelectTableComponent);
        return MatSelectTableComponent;
    }());

    var MatSelectTableInputRestrictionDirective = /** @class */ (function () {
        function MatSelectTableInputRestrictionDirective() {
        }
        MatSelectTableInputRestrictionDirective.prototype.onKeyPress = function (event) {
            if (this.appInputRestriction === 'integer') {
                this.integerOnly(event);
            }
        };
        MatSelectTableInputRestrictionDirective.prototype.integerOnly = function (event) {
            var e = event;
            if (['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].indexOf(e.key) === -1) {
                e.preventDefault();
            }
        };
        MatSelectTableInputRestrictionDirective.prototype.onPaste = function (event) {
            var regex;
            if (this.appInputRestriction === 'integer') {
                regex = /^[0-9]*$/;
            }
            var e = event;
            var pasteData = e.clipboardData.getData('text/plain');
            if (!pasteData.match(regex)) {
                e.preventDefault();
            }
        };
        __decorate([
            core.Input(),
            __metadata("design:type", String)
        ], MatSelectTableInputRestrictionDirective.prototype, "appInputRestriction", void 0);
        __decorate([
            core.HostListener('keypress', ['$event']),
            __metadata("design:type", Function),
            __metadata("design:paramtypes", [Object]),
            __metadata("design:returntype", void 0)
        ], MatSelectTableInputRestrictionDirective.prototype, "onKeyPress", null);
        __decorate([
            core.HostListener('paste', ['$event']),
            __metadata("design:type", Function),
            __metadata("design:paramtypes", [Object]),
            __metadata("design:returntype", void 0)
        ], MatSelectTableInputRestrictionDirective.prototype, "onPaste", null);
        MatSelectTableInputRestrictionDirective = __decorate([
            core.Directive({
                selector: '[appInputRestriction]'
            })
        ], MatSelectTableInputRestrictionDirective);
        return MatSelectTableInputRestrictionDirective;
    }());

    var NgxMatSelectTableModule = /** @class */ (function () {
        function NgxMatSelectTableModule() {
        }
        NgxMatSelectTableModule = __decorate([
            core.NgModule({
                declarations: [
                    MatSelectTableComponent,
                    MatSelectTableInputRestrictionDirective
                ],
                imports: [
                    common.CommonModule,
                    forms.FormsModule,
                    forms.ReactiveFormsModule,
                    select.MatSelectModule,
                    sort.MatSortModule,
                    core$1.MatOptionModule,
                    core$1.MatCommonModule,
                    table.MatTableModule,
                    input.MatInputModule,
                    icon.MatIconModule,
                    ngxMatSelectSearch.NgxMatSelectSearchModule
                ],
                providers: [],
                bootstrap: [MatSelectTableComponent],
                exports: [MatSelectTableComponent]
            })
        ], NgxMatSelectTableModule);
        return NgxMatSelectTableModule;
    }());

    exports.MatSelectTableComponent = MatSelectTableComponent;
    exports.NgxMatSelectTableModule = NgxMatSelectTableModule;
    exports.ɵa = MatSelectTableInputRestrictionDirective;

    Object.defineProperty(exports, '__esModule', { value: true });

})));
//# sourceMappingURL=ngx-mat-select-table.umd.js.map
