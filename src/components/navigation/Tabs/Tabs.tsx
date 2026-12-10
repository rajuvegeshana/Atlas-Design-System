import { useCallback, useId, useRef, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import { useControllableState } from '@/hooks/useControllableState';
import { useRovingFocus } from '@/hooks/useRovingFocus';
import './Tabs.css';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  icon?: ReactNode;
  /** Small count/badge after the label, e.g. number of issues. */
  count?: number;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** `automatic`: arrow keys select (fast panels). `manual`: arrows move focus, Enter/Space select (expensive panels). */
  activation?: 'automatic' | 'manual';
  variant?: 'line' | 'contained';
  /** Stretch tabs to fill the width. */
  fitted?: boolean;
  /** Accessible name for the tab list. */
  'aria-label': string;
  className?: string;
}

/** WAI-ARIA Tabs with roving tabindex. Panels are only for peer views of the same object. */
export function Tabs({ items, value, defaultValue, onChange, activation = 'automatic', variant = 'line', fitted, className, ...rest }: TabsProps) {
  const base = useId();
  const firstEnabled = items.find((i) => !i.disabled)?.id ?? '';
  const [selected, setSelected] = useControllableState(value, defaultValue ?? firstEnabled, onChange);
  const listRef = useRef<HTMLDivElement>(null);
  const onFocusItem = useCallback(
    (el: HTMLElement) => {
      if (activation === 'automatic' && el.dataset.tabId) setSelected(el.dataset.tabId);
    },
    [activation, setSelected],
  );
  const onKeyDown = useRovingFocus({ orientation: 'horizontal', itemSelector: '[role="tab"]', onFocusItem });

  return (
    <div className={cx('atlas-tabs', `atlas-tabs--${variant}`, fitted && 'atlas-tabs--fitted', className)}>
      {/* Tabs inside the list carry roving tabindex; the list itself is not a focus stop (APG tabs pattern). */}
      {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
      <div ref={listRef} role="tablist" aria-label={rest['aria-label']} className="atlas-tabs__list" onKeyDown={onKeyDown}>
        {items.map((item) => {
          const isSelected = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${base}-tab-${item.id}`}
              data-tab-id={item.id}
              aria-selected={isSelected}
              aria-controls={`${base}-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              className="atlas-tabs__tab"
              onClick={() => setSelected(item.id)}
            >
              {item.icon && (
                <span className="atlas-tabs__icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              {item.label}
              {item.count !== undefined && <span className="atlas-tabs__count">{item.count}</span>}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${base}-panel-${item.id}`}
          aria-labelledby={`${base}-tab-${item.id}`}
          hidden={item.id !== selected}
          tabIndex={0}
          className="atlas-tabs__panel"
        >
          {item.id === selected && item.content}
        </div>
      ))}
    </div>
  );
}
