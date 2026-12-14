import { createContext } from 'react';

/**
 * What a `Table` tells the cells inside it, so `size` and `type="header"` are
 * not repeated on every `TableCell`. A prop on the cell still wins. Private to
 * the library: `Table` provides it, `TableCell` reads it.
 */
export interface TableCellDefaults {
  size?: 'md' | 'lg';
  type?: 'default' | 'header';
}

export const TableCellContext = createContext<TableCellDefaults>({});
