export type MatSelectTableId = string | number;
export type MatSelectTableValue = MatSelectTableId | MatSelectTableId[] | null;

/** A null ID denotes the synthetic "no value" row in single-selection mode. */
export interface MatSelectTableRow {
  id: MatSelectTableId | null;
}
