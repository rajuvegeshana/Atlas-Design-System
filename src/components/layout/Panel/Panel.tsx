import { useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/utilities/cx';
import './Panel.css';

export interface PanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  /** Header actions (filters, menu). */
  actions?: ReactNode;
  footer?: ReactNode;
  /** Let users collapse the body (disclosure pattern). */
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  /** Remove body padding for edge-to-edge content (tables, lists). */
  flush?: boolean;
  headingLevel?: 2 | 3 | 4;
  children: ReactNode;
}

/**
 * Bordered container with a header bar, for grouping tools and data on
 * dashboards and settings pages. Differs from Card: a Panel frames a workspace
 * region; a Card represents a single object.
 */
export function Panel({ title, actions, footer, collapsible, defaultCollapsed = false, flush, headingLevel = 3, className, children, ...rest }: PanelProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const id = useId();
  const H = `h${headingLevel}` as const;
  return (
    <div className={cx('nova-panel', className)} {...rest}>
      <div className="nova-panel__header">
        <H className="nova-panel__title">
          {collapsible ? (
            <button type="button" className="nova-panel__toggle" aria-expanded={!collapsed} aria-controls={`${id}-body`} onClick={() => setCollapsed(!collapsed)}>
              <ChevronDown aria-hidden="true" className={cx('nova-panel__chevron', collapsed && 'nova-panel__chevron--collapsed')} />
              {title}
            </button>
          ) : (
            title
          )}
        </H>
        {actions && <div className="nova-panel__actions">{actions}</div>}
      </div>
      <div id={`${id}-body`} className={cx('nova-panel__body', flush && 'nova-panel__body--flush')} hidden={collapsed}>
        {children}
      </div>
      {footer && !collapsed && <div className="nova-panel__footer">{footer}</div>}
    </div>
  );
}
