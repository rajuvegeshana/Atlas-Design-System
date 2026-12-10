import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { useControllableState } from '@/hooks/useControllableState';
import './Pagination.css';

export interface PaginationProps {
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  /** Pages shown on each side of the current page before collapsing to "…". */
  siblingCount?: number;
  /** Optional "Showing 21–40 of 312" summary; pass totals to enable. */
  totalItems?: number;
  pageSize?: number;
  className?: string;
}

/** Builds [1, '…', 4, 5, 6, '…', 20]-style ranges. Exported for unit testing. */
export function getPageRange(current: number, total: number, siblings = 1): Array<number | 'ellipsis'> {
  const size = siblings * 2 + 5;
  if (total <= size) return Array.from({ length: total }, (_, i) => i + 1);
  const left = Math.max(current - siblings, 1);
  const right = Math.min(current + siblings, total);
  const showLeft = left > 3;
  const showRight = right < total - 2;
  if (!showLeft && showRight) return [...Array.from({ length: 3 + siblings * 2 }, (_, i) => i + 1), 'ellipsis', total];
  if (showLeft && !showRight) return [1, 'ellipsis', ...Array.from({ length: 3 + siblings * 2 }, (_, i) => total - (2 + siblings * 2) + i)];
  return [1, 'ellipsis', ...Array.from({ length: right - left + 1 }, (_, i) => left + i), 'ellipsis', total];
}

/** Page navigation for long collections. Collapses to "Page X of Y" + prev/next on mobile. */
export function Pagination({ totalPages, page, defaultPage = 1, onChange, siblingCount = 1, totalItems, pageSize, className }: PaginationProps) {
  const [current, setCurrent] = useControllableState(page, defaultPage, onChange);
  const range = getPageRange(current, totalPages, siblingCount);
  const go = (p: number) => setCurrent(Math.min(totalPages, Math.max(1, p)));
  return (
    <nav aria-label="Pagination" className={cx('atlas-pagination', className)}>
      {totalItems !== undefined && pageSize && (
        <p className="atlas-pagination__summary" aria-live="polite">
          Showing {(current - 1) * pageSize + 1}–{Math.min(current * pageSize, totalItems)} of {totalItems}
        </p>
      )}
      <ul className="atlas-pagination__list">
        <li>
          <button type="button" className="atlas-pagination__item atlas-pagination__step" onClick={() => go(current - 1)} disabled={current === 1} aria-label="Previous page">
            <ChevronLeft aria-hidden="true" />
            <span className="atlas-pagination__step-label">Previous</span>
          </button>
        </li>
        {range.map((p, i) =>
          p === 'ellipsis' ? (
            <li key={`e${i}`} className="atlas-pagination__ellipsis" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={p} className="atlas-pagination__page">
              <button type="button" className="atlas-pagination__item" aria-current={p === current ? 'page' : undefined} aria-label={`Page ${p}`} onClick={() => go(p)}>
                {p}
              </button>
            </li>
          ),
        )}
        <li className="atlas-pagination__mobile-status" aria-hidden="true">
          Page {current} of {totalPages}
        </li>
        <li>
          <button type="button" className="atlas-pagination__item atlas-pagination__step" onClick={() => go(current + 1)} disabled={current === totalPages} aria-label="Next page">
            <span className="atlas-pagination__step-label">Next</span>
            <ChevronRight aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
