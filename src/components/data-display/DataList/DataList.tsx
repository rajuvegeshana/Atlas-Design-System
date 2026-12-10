import type { ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './DataList.css';

export interface DataListItem {
  label: ReactNode;
  value: ReactNode;
  /** Optional trailing action, e.g. a "Copy" IconButton or "Edit" Link. */
  action?: ReactNode;
}

export interface DataListProps {
  items: DataListItem[];
  /** `horizontal`: label left / value right (desktop details). `vertical`: label above value. `auto`: vertical on mobile. */
  orientation?: 'horizontal' | 'vertical' | 'auto';
  dividers?: boolean;
  className?: string;
}

/** Key–value pairs (record details, metadata). Semantic <dl> so pairs are announced together. */
export function DataList({ items, orientation = 'auto', dividers = true, className }: DataListProps) {
  return (
    <dl className={cx('nova-data-list', `nova-data-list--${orientation}`, dividers && 'nova-data-list--dividers', className)}>
      {items.map((item, i) => (
        <div className="nova-data-list__row" key={i}>
          <dt className="nova-data-list__label">{item.label}</dt>
          <dd className="nova-data-list__value">{item.value}</dd>
          {item.action && <dd className="nova-data-list__action">{item.action}</dd>}
        </div>
      ))}
    </dl>
  );
}
