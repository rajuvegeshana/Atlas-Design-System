import type { CSSProperties } from 'react';
import { cx } from '@/utilities/cx';
import './Skeleton.css';

export interface SkeletonProps {
  shape?: 'text' | 'rectangle' | 'circle';
  /** CSS length. Defaults to 100% for text/rectangle. */
  width?: string;
  height?: string;
  /** Number of text lines; the last line is shortened for a natural look. */
  lines?: number;
  className?: string;
}

/**
 * Placeholder that mirrors the layout of loading content to reduce layout shift.
 * Hidden from AT: announce loading once on the container with aria-busy instead.
 */
export function Skeleton({ shape = 'text', width, height, lines = 1, className }: SkeletonProps) {
  if (shape === 'text' && lines > 1) {
    return (
      <span className={cx('atlas-skeleton-lines', className)} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className="atlas-skeleton atlas-skeleton--text" style={{ width: i === lines - 1 ? '60%' : width }} />
        ))}
      </span>
    );
  }
  const style: CSSProperties = { width, height };
  return <span className={cx('atlas-skeleton', `atlas-skeleton--${shape}`, className)} style={style} aria-hidden="true" />;
}
