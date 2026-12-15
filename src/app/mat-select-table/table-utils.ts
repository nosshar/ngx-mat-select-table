import {Sort} from '@angular/material/sort';
import {MatSelectTableColumn} from './MatSelectTableColumn';
import {MatSelectTableFilter} from './MatSelectTableFilter';
import {MatSelectTableRow} from './MatSelectTableRow';

export function cellValue(row: MatSelectTableRow, key: string): any {
  return Object.prototype.hasOwnProperty.call(row, key) ? (row as any)[key] : undefined;
}

function hasValue(value: any): boolean {
  if (value == null) { return false; }
  if (Array.isArray(value)) { return value.length > 0; }
  return typeof value !== 'string' || value.trim().length > 0;
}

function matches(row: MatSelectTableRow, key: string, filter: MatSelectTableFilter, value: any): boolean {
  const cell = cellValue(row, key);
  if (cell == null) { return false; }
  if (filter.comparatorFn) { return filter.comparatorFn(cell, value, row); }
  if (filter.type === 'select-multiple' && Array.isArray(value)) { return value.includes(cell); }
  const comparator = filter.comparator || (filter.type === 'string' ? 'equalsIgnoreCase' : 'equals');
  if (comparator === 'equals') { return cell === value; }
  if (typeof cell !== 'string' || typeof value !== 'string') { return false; }
  const ignoreCase = comparator.endsWith('IgnoreCase');
  const text = ignoreCase ? cell.toLowerCase() : cell;
  const query = ignoreCase ? value.toLowerCase() : value;
  if (comparator === 'equalsIgnoreCase') { return text === query; }
  return comparator.startsWith('contains') ? text.includes(query) : text.startsWith(query);
}

/** A visible global search takes precedence over the column controls, even when empty. */
export function filterRows<T extends MatSelectTableRow>(
  rows: T[], columns: MatSelectTableColumn[], values: Map<string, any>, search?: string
): T[] {
  if (search != null) {
    const query = search.trim().toLowerCase();
    if (!query) { return rows.slice(); }
    return rows.filter(row => columns.some(column => {
      const cell = cellValue(row, column.key);
      return cell != null && String(cell).toLowerCase().includes(query);
    }));
  }
  const active = columns.filter(c => c.filter && c.filter.enabled !== false && hasValue(values.get(c.key)));
  return rows.filter(row => active.every(c => matches(row, c.key, c.filter!, values.get(c.key))));
}

function sortValue(value: any): string | number {
  if (value instanceof Date) { return value.getTime(); }
  if (typeof value === 'number') { return value; }
  if (typeof value === 'string' && value.trim() && Math.abs(Number(value)) <= Number.MAX_SAFE_INTEGER) {
    return Number(value);
  }
  return String(value);
}

/** Preserve source order for ties, including on engines predating stable Array.sort. */
export function sortRows<T extends MatSelectTableRow>(rows: T[], sort?: Sort): T[] {
  if (!sort || !sort.active || !sort.direction) { return rows.slice(); }
  const {active, direction} = sort;
  const factor = direction === 'desc' ? -1 : 1;
  return rows.map((row, index) => {
    const cell = cellValue(row, active);
    return {row, index, value: cell == null ? null : sortValue(cell)};
  }).sort((a, b) => {
    if ((a.row.id == null) !== (b.row.id == null)) { return a.row.id == null ? -1 : 1; }
    if (a.value === b.value) { return a.index - b.index; }
    if (a.value == null || b.value == null) { return a.value == null ? -1 : 1; }
    if (typeof a.value !== typeof b.value) { return typeof a.value === 'number' ? -factor : factor; }
    const order = typeof a.value === 'string'
      ? a.value.localeCompare(b.value as string)
      : a.value - (b.value as number);
    return order * factor || a.index - b.index;
  }).map(entry => entry.row);
}

export function formatLabel(rows: MatSelectTableRow[], template?: string, sort?: Sort): string {
  return sortRows(rows, sort).filter(row => row.id != null).map(row => {
    if (!template || !template.trim()) { return String(row.id); }
    let found = false;
    const label = template.replace(/[$][{]([^{}]+)[}]/g, (_, key) => {
      const value = cellValue(row, key);
      if (value == null) { return ''; }
      found = true;
      return String(value);
    });
    return found ? label.trim() : String(row.id);
  }).join(', ');
}
