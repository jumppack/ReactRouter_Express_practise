import React, { ReactNode } from 'react';
import styles from './Table.module.css';

// Demonstrates: Generic Component Interface
export interface ColumnDef<T> {
  key: Extract<keyof T, string> | string;
  header: string;
  render?: (item: T) => ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  keyExtractor: (item: T) => string;
}

/**
 * Demonstrates: Generic Components, React.memo
 * 
 * We use `<T extends unknown>` to allow the table to render any shape of data
 * as long as we provide columns mapping to it.
 */
function TableComponent<T>({ data, columns, keyExtractor }: TableProps<T>) {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.empty}>
                No data available
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={keyExtractor(item)}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {/* If a custom render function is provided, use it. Otherwise, assume the value is renderable. */}
                    {col.render 
                      ? col.render(item) 
                      : (item[col.key as keyof T] as unknown as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// 💡 INTERVIEW: React.memo prevents the Table from re-rendering if props haven't changed.
// Because it's generic, we have to cast the memoized component back to a generic function signature.
export const Table = React.memo(TableComponent) as typeof TableComponent;
