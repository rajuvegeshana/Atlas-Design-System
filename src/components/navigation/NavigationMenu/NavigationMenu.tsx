import { useCallback, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { useDismiss } from '@/hooks/useDismiss';
import './NavigationMenu.css';

export interface NavLink {
  id: string;
  label: string;
  href?: string;
  description?: string;
  /** Sub-links open in a disclosure panel. */
  children?: NavLink[];
}

export interface NavigationMenuProps {
  /** Brand / logo slot (left). */
  brand: ReactNode;
  links: NavLink[];
  activeId?: string;
  /** Right-aligned utilities (search, theme toggle, avatar). */
  actions?: ReactNode;
  onNavigate?: (link: NavLink, event: React.MouseEvent) => void;
  'aria-label'?: string;
}

/**
 * Top-level site/product navigation bar. Sub-navigation uses the disclosure
 * pattern (not role="menu"), which is the WAI-recommended approach for site
 * navigation. Below the desktop breakpoint, links collapse behind a toggle.
 */
export function NavigationMenu({ brand, links, activeId, actions, onNavigate, ...rest }: NavigationMenuProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);
  const refs = useRef([barRef]).current;
  const listId = useId();
  const closeAll = useCallback(() => setOpenId(null), []);
  useDismiss(refs, { enabled: openId !== null, onDismiss: closeAll });

  const activate = (link: NavLink, e: React.MouseEvent) => {
    onNavigate?.(link, e);
    setOpenId(null);
    setMobileOpen(false);
  };

  return (
    <header ref={barRef} className="atlas-navbar">
      <div className="atlas-navbar__inner">
        <div className="atlas-navbar__brand">{brand}</div>
        <button type="button" className="atlas-navbar__toggle" aria-expanded={mobileOpen} aria-controls={listId} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav aria-label={rest['aria-label'] ?? 'Primary'} className={cx('atlas-navbar__nav', mobileOpen && 'atlas-navbar__nav--open')}>
          <ul id={listId} className="atlas-navbar__list">
            {links.map((link) => {
              const active = link.id === activeId || link.children?.some((c) => c.id === activeId);
              if (link.children?.length) {
                const panelId = `${listId}-${link.id}`;
                const open = openId === link.id;
                return (
                  <li key={link.id} className="atlas-navbar__entry">
                    <button type="button" className={cx('atlas-navbar__link', active && 'atlas-navbar__link--active')} aria-expanded={open} aria-controls={panelId} onClick={() => setOpenId(open ? null : link.id)}>
                      {link.label}
                      <ChevronDown aria-hidden="true" className={cx('atlas-navbar__chevron', open && 'atlas-navbar__chevron--open')} />
                    </button>
                    <ul id={panelId} className="atlas-navbar__panel" hidden={!open}>
                      {link.children.map((child) => (
                        <li key={child.id}>
                          <a href={child.href ?? `#${child.id}`} className="atlas-navbar__panel-link" aria-current={child.id === activeId ? 'page' : undefined} onClick={(e) => activate(child, e)}>
                            <span className="atlas-navbar__panel-title">{child.label}</span>
                            {child.description && <span className="atlas-navbar__panel-desc">{child.description}</span>}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }
              return (
                <li key={link.id} className="atlas-navbar__entry">
                  <a href={link.href ?? `#${link.id}`} className={cx('atlas-navbar__link', active && 'atlas-navbar__link--active')} aria-current={link.id === activeId ? 'page' : undefined} onClick={(e) => activate(link, e)}>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        {actions && <div className="atlas-navbar__actions">{actions}</div>}
      </div>
    </header>
  );
}
