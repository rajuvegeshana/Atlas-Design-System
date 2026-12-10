import type { ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './EmptyState.css';

export interface EmptyStateProps {
  /** Decorative icon or illustration. */
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  /** Primary next step (usually a Button). */
  action?: ReactNode;
  /** Secondary next step (usually a Link). */
  secondaryAction?: ReactNode;
  /** first-use: nothing created yet; no-results: filters returned nothing; error: data failed to load. */
  kind?: 'first-use' | 'no-results' | 'error';
  size?: 'compact' | 'default';
  headingLevel?: 2 | 3 | 4;
}

/** Explains why there is nothing to show and what to do next. Never leave a blank region. */
export function EmptyState({ icon, title, description, action, secondaryAction, kind = 'first-use', size = 'default', headingLevel = 3 }: EmptyStateProps) {
  const H = `h${headingLevel}` as const;
  return (
    <div className={cx('atlas-empty', `atlas-empty--${kind}`, `atlas-empty--${size}`)}>
      {icon && (
        <div className="atlas-empty__icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <H className="atlas-empty__title">{title}</H>
      {description && <p className="atlas-empty__description">{description}</p>}
      {(action || secondaryAction) && (
        <div className="atlas-empty__actions">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
