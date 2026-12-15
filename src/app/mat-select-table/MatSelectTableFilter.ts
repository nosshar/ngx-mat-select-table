import {MatSelectTableRow} from './MatSelectTableRow';

export interface MatSelectTableFilter {
  enabled?: boolean;
  type: 'string' | 'number' | 'select' | 'select-binary' | 'select-multiple';
  /** Defaults to equalsIgnoreCase for strings and strict equality otherwise. */
  comparator?: 'equalsIgnoreCase' | 'equals' | 'containsIgnoreCase' | 'contains'
    | 'startsWithIgnoreCase' | 'startsWith';
  /** Overrides the built-in comparator. */
  comparatorFn?: (value: any, filterValue: any, row: MatSelectTableRow) => boolean;
}
