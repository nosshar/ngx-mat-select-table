import {MatSelectTableColumn} from './MatSelectTableColumn';
import {MatSelectTableFilter} from './MatSelectTableFilter';
import {MatSelectTableRow} from './MatSelectTableRow';
import {filterRows, formatLabel, sortRows} from './table-utils';

function column(key: string, filter: MatSelectTableFilter): MatSelectTableColumn {
  return {key, name: key, sortable: true, filter};
}

function ids(rows: MatSelectTableRow[]) {
  return rows.map(row => row.id);
}

describe('filterRows', () => {
  const data = [
    {id: 0, name: 'Ada', city: 'Rome', active: true},
    {id: 1, name: 'Adam', city: 'Paris', active: false},
    {id: 2, name: 'ADAM', city: 'Rome', active: true},
    {id: 3, name: 'Madam', city: null, active: false},
    {id: '1', name: null, city: 'Bath', active: true}
  ];

  function filtered(key: string, filter: MatSelectTableFilter, value: any) {
    return ids(filterRows(data, [column(key, filter)], new Map([[key, value]])));
  }

  it('uses case-insensitive equality for strings unless overridden', () => {
    expect(filtered('name', {type: 'string'}, 'Adam')).toEqual([1, 2]);
    expect(filtered('name', {type: 'string', comparator: 'equals'}, 'Adam')).toEqual([1]);
    expect(filtered('name', {type: 'string', comparator: 'equalsIgnoreCase'}, 'adam')).toEqual([1, 2]);
    expect(filtered('name', {type: 'string', comparator: 'startsWith'}, 'Ada')).toEqual([0, 1]);
    expect(filtered('name', {type: 'string', comparator: 'startsWithIgnoreCase'}, 'aDa')).toEqual([0, 1, 2]);
    expect(filtered('name', {type: 'string', comparator: 'contains'}, 'ada')).toEqual([3]);
    expect(filtered('name', {type: 'string', comparator: 'containsIgnoreCase'}, 'ada')).toEqual([0, 1, 2, 3]);
  });

  it('keeps zero and false as filters and preserves the type of each identifier', () => {
    expect(filtered('id', {type: 'number'}, 0)).toEqual([0]);
    expect(filtered('id', {type: 'number'}, 1)).toEqual([1]);
    expect(filtered('id', {type: 'select'}, '1')).toEqual(['1']);
    expect(filtered('active', {type: 'select-binary'}, false)).toEqual([1, 3]);
    expect(filtered('id', {type: 'select-multiple'}, [2, '1'])).toEqual([2, '1']);
    expect(filtered('id', {type: 'string'}, '1')).toEqual(['1']);
    expect(filtered('name', {type: 'string'}, 1)).toEqual([]);
  });

  it('combines filters and gives the custom comparator the value, query and full row', () => {
    const columns = [
      column('name', {
        type: 'string', comparator: 'equals',
        comparatorFn: (cell, query, row) => cell.toLowerCase().includes(query) && row.id !== 0
      }),
      column('city', {type: 'string'})
    ];
    const values = new Map([['city', 'ROME'], ['name', 'da']]);
    expect(ids(filterRows(data, columns, values))).toEqual([2]);
    expect(data[2].name).toBe('ADAM');
    expect(values.get('city')).toBe('ROME');
  });

  it('ignores disabled, absent and empty filters', () => {
    const all = ids(data);
    expect(filtered('name', {type: 'string', enabled: false}, 'absent')).toEqual(all);
    expect(filtered('name', {type: 'string'}, '   ')).toEqual(all);
    expect(filtered('name', {type: 'string'}, null)).toEqual(all);
    expect(filtered('name', {type: 'string'}, undefined)).toEqual(all);
    expect(filtered('id', {type: 'select-multiple'}, [])).toEqual(all);
    expect(filterRows(data, [{key: 'id', name: 'ID'}], new Map([['id', 2]]))).toEqual(data);
    expect(filterRows(data, [], new Map([['removed', 2]]))).toEqual(data);
  });

  it('searches only displayed columns and suspends column filters during overall search', () => {
    const columns = [column('city', {type: 'string'}), column('id', {type: 'number'})];
    const values = new Map([['id', 0]]);
    expect(ids(filterRows(data, columns, values, 'aRI'))).toEqual([1]);
    expect(ids(filterRows(data, columns, values, '1'))).toEqual([1, '1']);
    expect(filterRows(data, columns, values, 'adam')).toEqual([]);
    expect(filterRows(data, columns, values, 'null')).toEqual([]);
    expect(filterRows(data, columns, values, '  ')).toEqual(data);
    expect(ids(filterRows(data, columns, values))).toEqual([0]);
  });
});

describe('sortRows', () => {
  const data = [
    {id: 3, name: 'Ben', value: '10', date: new Date(10)},
    {id: 2, name: 'Ana', value: '2', date: new Date(20)},
    {id: 1, name: 'Ana', value: 9, date: new Date(30)}
  ];

  it('preserves source order, including ties, without changing the caller data', () => {
    expect(ids(sortRows(data, {active: 'name', direction: 'asc'}))).toEqual([2, 1, 3]);
    expect(ids(sortRows(data, {active: 'name', direction: 'desc'}))).toEqual([3, 2, 1]);
    expect(ids(data)).toEqual([3, 2, 1]);
  });

  it('sorts numeric strings, dates and mixed values', () => {
    expect(ids(sortRows(data, {active: 'value', direction: 'asc'}))).toEqual([2, 1, 3]);
    expect(ids(sortRows(data, {active: 'date', direction: 'desc'}))).toEqual([1, 2, 3]);
    const mixed = [{id: 'z'}, {id: 2}, {id: 'a'}, {id: 3}];
    expect(ids(sortRows(mixed, {active: 'id', direction: 'asc'}))).toEqual([2, 3, 'a', 'z']);
    expect(ids(sortRows(mixed, {active: 'id', direction: 'desc'}))).toEqual(['z', 'a', 3, 2]);
  });

  it('does not round large integer strings to the same number', () => {
    const huge = [{id: '9007199254740993'}, {id: '9007199254740992'}];
    expect(ids(sortRows(huge, {active: 'id', direction: 'asc'}))).toEqual(['9007199254740992', '9007199254740993']);
  });

  it('keeps missing cells first in either direction', () => {
    const rows = [{id: 3, name: 'Z'}, {id: 2, name: null}, {id: 1, name: 'A'}, {id: 0}];
    expect(ids(sortRows(rows, {active: 'name', direction: 'asc'}))).toEqual([2, 0, 1, 3]);
    expect(ids(sortRows(rows, {active: 'name', direction: 'desc'}))).toEqual([2, 0, 3, 1]);
  });

  it('pins the synthetic null option ahead of every real identifier', () => {
    const sort = {active: 'id', direction: 'desc' as const};
    expect(ids(sortRows([{id: 0}, {id: null}, {id: 1}], sort))).toEqual([null, 1, 0]);
    expect(ids(sortRows([{id: null}, {id: 1}], sort))).toEqual([null, 1]);
  });

  it('preserves the order when sorting is cleared or the key is missing', () => {
    expect(sortRows(data)).toEqual(data);
    expect(sortRows(data, {active: '', direction: 'asc'})).toEqual(data);
    expect(sortRows(data, {active: 'name', direction: ''})).toEqual(data);
    expect(sortRows(data, {active: 'removed', direction: 'asc'})).toEqual(data);
  });
});

describe('formatLabel', () => {
  const rows = [{id: 1, name: 'Jane', count: 0}, {id: 2, name: 'Ana', count: 3}];

  it('substitutes every matching token including zero, omitting missing values', () => {
    expect(formatLabel(rows, ' #${id} ${name} (${count}) ${name} ${field} ')).toBe('#1 Jane (0) Jane, #2 Ana (3) Ana');
  });

  it('falls back to the identifier for missing, empty or case-mismatched templates', () => {
    expect(formatLabel([])).toBe('');
    expect(formatLabel(rows)).toBe('1, 2');
    expect(formatLabel(rows, '  ')).toBe('1, 2');
    expect(formatLabel(rows, '${Name}')).toBe('1, 2');
    expect(formatLabel([{id: null}, {id: 0}], '${constructor}')).toBe('0');
  });

  it('sorts the label independently from the selection order', () => {
    expect(formatLabel(rows, '${name}', {active: 'name', direction: 'asc'})).toBe('Ana, Jane');
    expect(ids(rows)).toEqual([1, 2]);
  });
});
