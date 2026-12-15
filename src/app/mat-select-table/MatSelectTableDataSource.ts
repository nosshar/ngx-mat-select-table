import {MatSelectTableColumn} from './MatSelectTableColumn';
import {MatSelectTableRow} from './MatSelectTableRow';

export interface MatSelectTableDataSource<T extends MatSelectTableRow = MatSelectTableRow> {
  columns: MatSelectTableColumn[];
  data: T[];
}
