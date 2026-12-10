import { useControllableState } from '@/hooks';
import { useMemo, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { Checkbox } from '../../forms/Checkbox';
import { Spinner } from '../../feedback/Spinner';
import './Table.css';

export interface TableColumn<Row> {
  key: string;
  header: string;
  /** Cell renderer. Defaults to row[key]. */
  render?: (row: Row) => ReactNode;
  /** Enables sorting. Return a comparable primitive. */
  sortValue?: (row: Row) => string | number;
  align?: 'start' | 'end' | 'center';
  /** Hide on mobile in `scroll` mode; still shown in `stack` mode. */
  priority?: 'high' | 'low';
  width?: string;
}

export type SortDirection = 'ascending' | 'descending';

export interface TableProps<Row> {
  /** Visible or visually-hidden caption: required so the table is identifiable. */
  caption: string;
  hideCaption?: boolean;
  columns: TableColumn<Row>[];
  rows: Row[];
  getRowId: (row: Row) => string;
  /** Enable row checkboxes. Controlled with selected + onSelectionChange, or uncontrolled with defaultSelected. */
  selectable?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  density?: 'compact' | 'default';
  /**
   * Small-screen strategy. `scroll`: horizontal scroll with sticky first column.
   * `stack`: each row becomes a labelled card below the tablet breakpoint.
   */
  responsive?: 'scroll' | 'stack';
  loading?: boolean;
  emptyState?: ReactNode;
  defaultSort?: { key: string; direction: SortDirection };
}

/** Data table with sorting, selection, density and two responsive strategies. */
export function Table<Row>({
  caption,
  hideCaption,
  columns,
  rows,
  getRowId,
  selectable,
  selected: selectedProp,
  defaultSelected = [],
  onSelectionChange,
  density = 'default',
  responsive = 'scroll',
  loading,
  emptyState,
  defaultSort,
}: TableProps<Row>) {
  const [sort, setSort] = useState(defaultSort);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const dir = sort.direction === 'ascending' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      return av < bv ? -dir : av > bv ? dir : 0;
    });
  }, [rows, columns, sort]);

  const [selected, setSelected] = useControllableState(selectedProp, defaultSelected, onSelectionChange);
  const ids = rows.map(getRowId);
  const allSelected = ids.length > 0 && ids.every((id) => selected.includes(id));
  const someSelected = !allSelected && ids.some((id) => selected.includes(id));
  const toggleAll = () => setSelected(allSelected ? [] : ids);
  const toggle = (id: string) => setSelected(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);

  const toggleSort = (key: string) =>
    setSort((s) => (s?.key === key ? { key, direction: s.direction === 'ascending' ? 'descending' : 'ascending' } : { key, direction: 'ascending' }));

  return (
    <div className={cx('atlas-table-wrap', `atlas-table-wrap--${responsive}`)} tabIndex={responsive === 'scroll' ? 0 : undefined} role={responsive === 'scroll' ? 'region' : undefined} aria-label={responsive === 'scroll' ? caption : undefined}>
      <table className={cx('atlas-table', `atlas-table--${density}`)} aria-busy={loading || undefined}>
        <caption className={cx('atlas-table__caption', hideCaption && 'atlas-visually-hidden')}>{caption}</caption>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className="atlas-table__select">
                <Checkbox aria-label="Select all rows" checked={allSelected} indeterminate={someSelected} onChange={toggleAll} />
              </th>
            )}
            {columns.map((col) => {
              const active = sort?.key === col.key;
              return (
                <th
                  key={col.key}
                  scope="col"
                  style={col.width ? { width: col.width } : undefined}
                  className={cx(`atlas-table__cell--${col.align ?? 'start'}`, col.priority === 'low' && 'atlas-table__cell--low')}
                  aria-sort={col.sortValue ? (active ? sort!.direction : 'none') : undefined}
                >
                  {col.sortValue ? (
                    <button type="button" className="atlas-table__sort" onClick={() => toggleSort(col.key)}>
                      {col.header}
                      {active ? sort!.direction === 'ascending' ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" /> : <ArrowUpDown aria-hidden="true" className="atlas-table__sort-idle" />}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="atlas-table__status">
                <Spinner label="Loading rows" />
              </td>
            </tr>
          ) : sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="atlas-table__status">
                {emptyState ?? 'No results'}
              </td>
            </tr>
          ) : (
            sorted.map((row) => {
              const id = getRowId(row);
              const isSelected = selected.includes(id);
              return (
                <tr key={id} className={cx(isSelected && 'atlas-table__row--selected')} aria-selected={selectable ? isSelected : undefined}>
                  {selectable && (
                    <td className="atlas-table__select">
                      <Checkbox aria-label={`Select row ${id}`} checked={isSelected} onChange={() => toggle(id)} />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} data-label={col.header} className={cx(`atlas-table__cell--${col.align ?? 'start'}`, col.priority === 'low' && 'atlas-table__cell--low')}>
                      {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
