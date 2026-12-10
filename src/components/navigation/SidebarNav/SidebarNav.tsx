import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/utilities/cx';
import './SidebarNav.css';

export interface SidebarNavItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  /** Trailing count or status badge. */
  badge?: ReactNode;
  /** Nested items make this a collapsible group (one level deep by design). */
  children?: SidebarNavItem[];
}

export interface SidebarNavSection {
  id: string;
  /** Optional section heading. */
  title?: string;
  items: SidebarNavItem[];
}

export interface SidebarNavProps {
  sections: SidebarNavSection[];
  /** id of the current page. */
  activeId?: string;
  /** Called with the item when it is activated; prevent default navigation in SPAs. */
  onNavigate?: (item: SidebarNavItem, event: React.MouseEvent) => void;
  /** Icon-only rail (desktop). Labels remain available to AT. */
  collapsed?: boolean;
  'aria-label'?: string;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

const containsActive = (item: SidebarNavItem, activeId?: string): boolean =>
  item.id === activeId || Boolean(item.children?.some((c) => containsActive(c, activeId)));

/**
 * Persistent app navigation. Groups use the disclosure pattern (button +
 * aria-expanded) rather than a menu, so it is navigated with Tab like any
 * list of links. On mobile, place it inside a Drawer.
 */
export function SidebarNav({ sections, activeId, onNavigate, collapsed = false, header, footer, className, ...rest }: SidebarNavProps) {
  return (
    <nav aria-label={rest['aria-label'] ?? 'Main'} className={cx('atlas-sidebar', collapsed && 'atlas-sidebar--collapsed', className)}>
      {header && <div className="atlas-sidebar__header">{header}</div>}
      <div className="atlas-sidebar__scroll">
        {sections.map((section) => (
          <div key={section.id} className="atlas-sidebar__section">
            {section.title && !collapsed && (
              <h2 className="atlas-sidebar__section-title" id={`sb-${section.id}`}>
                {section.title}
              </h2>
            )}
            <ul className="atlas-sidebar__list" aria-labelledby={section.title && !collapsed ? `sb-${section.id}` : undefined}>
              {section.items.map((item) => (
                <SidebarEntry key={item.id} item={item} activeId={activeId} onNavigate={onNavigate} collapsed={collapsed} />
              ))}
            </ul>
          </div>
        ))}
      </div>
      {footer && <div className="atlas-sidebar__footer">{footer}</div>}
    </nav>
  );
}

function SidebarEntry({ item, activeId, onNavigate, collapsed, depth = 0 }: { item: SidebarNavItem; activeId?: string; onNavigate?: SidebarNavProps['onNavigate']; collapsed: boolean; depth?: number }) {
  const [open, setOpen] = useState(() => containsActive(item, activeId));
  const isActive = item.id === activeId;
  const label = (
    <>
      {item.icon && (
        <span className="atlas-sidebar__icon" aria-hidden="true">
          {item.icon}
        </span>
      )}
      <span className={cx('atlas-sidebar__label', collapsed && 'atlas-visually-hidden')}>{item.label}</span>
      {item.badge && !collapsed && <span className="atlas-sidebar__badge">{item.badge}</span>}
    </>
  );

  if (item.children?.length && !collapsed) {
    const groupId = `sb-group-${item.id}`;
    return (
      <li>
        <button type="button" className={cx('atlas-sidebar__item', containsActive(item, activeId) && 'atlas-sidebar__item--ancestor')} aria-expanded={open} aria-controls={groupId} onClick={() => setOpen(!open)}>
          {label}
          <ChevronDown className={cx('atlas-sidebar__chevron', open && 'atlas-sidebar__chevron--open')} aria-hidden="true" />
        </button>
        <ul id={groupId} className="atlas-sidebar__list atlas-sidebar__list--nested" hidden={!open}>
          {item.children.map((child) => (
            <SidebarEntry key={child.id} item={child} activeId={activeId} onNavigate={onNavigate} collapsed={collapsed} depth={depth + 1} />
          ))}
        </ul>
      </li>
    );
  }

  return (
    <li>
      <a
        href={item.href ?? `#${item.id}`}
        className={cx('atlas-sidebar__item', isActive && 'atlas-sidebar__item--active')}
        aria-current={isActive ? 'page' : undefined}
        title={collapsed ? item.label : undefined}
        onClick={(e) => onNavigate?.(item, e)}
      >
        {label}
      </a>
    </li>
  );
}
