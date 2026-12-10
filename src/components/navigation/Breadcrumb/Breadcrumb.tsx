import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { cx } from '@/utilities/cx';
import './Breadcrumb.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  /** Ordered from root to current page. The last item is the current page. */
  items: BreadcrumbItem[];
  /** Collapse middle items behind "…" when there are more than this many. */
  maxItems?: number;
  className?: string;
}

/**
 * Shows location within a hierarchy. nav landmark + ordered list + aria-current.
 * On mobile only the parent is shown as a back link (handled in CSS).
 */
export function Breadcrumb({ items, maxItems = 4, className }: BreadcrumbProps) {
  const [expanded, setExpanded] = useState(false);
  const collapse = !expanded && items.length > maxItems;
  const visible = collapse ? [items[0], null, ...items.slice(-(maxItems - 2))] : items;
  return (
    <nav aria-label="Breadcrumb" className={cx('atlas-breadcrumb', className)}>
      <ol className="atlas-breadcrumb__list">
        {visible.map((item, i) => {
          const isLast = i === visible.length - 1;
          const isParent = i === visible.length - 2;
          if (item === null) {
            return (
              <li key="ellipsis" className="atlas-breadcrumb__item">
                <button type="button" className="atlas-breadcrumb__ellipsis" aria-label={`Show ${items.length - maxItems + 1} more`} onClick={() => setExpanded(true)}>
                  …
                </button>
                <ChevronRight className="atlas-breadcrumb__separator" aria-hidden="true" />
              </li>
            );
          }
          return (
            <li key={`${item.label}-${i}`} className={cx('atlas-breadcrumb__item', isParent && 'atlas-breadcrumb__item--parent', isLast && 'atlas-breadcrumb__item--current')}>
              {isLast || !item.href ? (
                <span aria-current={isLast ? 'page' : undefined} className="atlas-breadcrumb__current">
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className="atlas-breadcrumb__link">
                  {item.label}
                </a>
              )}
              {!isLast && <ChevronRight className="atlas-breadcrumb__separator" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
