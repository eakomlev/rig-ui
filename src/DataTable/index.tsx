import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ReactNode } from 'react';

export type DataTableRow = { id: string; cells: ReactNode[] };
export type DataTableProps = { className?: string; label: string; columns: readonly string[]; rows: readonly DataTableRow[] };
export function DataTable({ className, label, columns, rows }: DataTableProps) {
  useRigTheme();
  return <div className={rootClass('rig-scroll', className)}><table className="rig-table" aria-label={label}><thead><tr>{columns.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.id}>{row.cells.map((c,i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>;
}
