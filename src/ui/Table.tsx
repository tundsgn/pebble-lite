import type { ReactNode } from 'react';

export interface Column<T> {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
}

export interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  empty?: ReactNode;
  footer?: ReactNode;
  /** Visually hidden caption describing the table (WCAG 1.3.1). */
  caption?: string;
  /** On compact screens (< 600px) render rows as cards instead of scrolling. Default true. */
  stackOnMobile?: boolean;
}

export function Table<T>({ columns, rows, rowKey, empty = 'No results', footer, caption, stackOnMobile = true }: TableProps<T>) {
  return (
    <div className={stackOnMobile ? 'pb-table-wrap pb-table-wrap--stack' : 'pb-table-wrap'}>
      <div className="pb-table-scroll">
        <table className="pb-table">
          {caption && <caption className="pb-sr-only">{caption}</caption>}
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" data-align={c.align} style={{ width: c.width }}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="pb-table__empty" colSpan={columns.length}>
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={rowKey(row)}>
                  {columns.map((c) => (
                    <td key={c.key} data-align={c.align} data-label={typeof c.header === 'string' ? c.header : undefined}>
                      {c.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {footer && <div className="pb-table-foot">{footer}</div>}
    </div>
  );
}
