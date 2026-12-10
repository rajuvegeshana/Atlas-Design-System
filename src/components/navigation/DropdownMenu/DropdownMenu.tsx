import {
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cx } from '@/utilities/cx';
import { composeRefs } from '@/utilities/composeRefs';
import { useDismiss } from '@/hooks/useDismiss';
import './DropdownMenu.css';

export interface MenuAction {
  type?: 'item';
  id: string;
  label: string;
  icon?: ReactNode;
  /** Keyboard shortcut hint, display only (e.g. "⌘D"). */
  shortcut?: string;
  description?: string;
  disabled?: boolean;
  /** Renders in the error colour. Pair with a confirmation for irreversible actions. */
  destructive?: boolean;
  onSelect?: () => void;
}
export interface MenuSeparator {
  type: 'separator';
  id: string;
}
export interface MenuGroupLabel {
  type: 'label';
  id: string;
  label: string;
}
export type MenuEntry = MenuAction | MenuSeparator | MenuGroupLabel;

type TriggerProps = {
  ref?: unknown;
  onClick?: (e: React.MouseEvent) => void;
  onKeyDown?: (e: KeyboardEvent) => void;
  'aria-haspopup'?: string;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
};

export interface DropdownMenuProps {
  /** Any focusable element, usually a Button or IconButton. Receives ARIA wiring automatically. */
  trigger: ReactElement<TriggerProps>;
  items: MenuEntry[];
  /** Horizontal alignment relative to the trigger. */
  align?: 'start' | 'end';
  /** Accessible name for the menu; defaults to the trigger's label. */
  'aria-label'?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * WAI-ARIA menu button. Keyboard: Enter/Space/ArrowDown open on first item,
 * ArrowUp opens on last, arrows move, Home/End jump, typing a letter jumps to
 * the next matching item, Escape closes and returns focus to the trigger.
 */
export function DropdownMenu({ trigger, items, align = 'start', open: openProp, onOpenChange, className, ...rest }: DropdownMenuProps) {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const menuId = useId();
  const triggerId = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef<'first' | 'last'>('first');
  const typeahead = useRef({ buffer: '', timer: 0 });

  const menuItems = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []);

  useEffect(() => {
    if (!open) return;
    const list = menuItems();
    (focusOnOpen.current === 'last' ? list[list.length - 1] : list[0])?.focus();
  }, [open]);

  const close = useCallback(
    (returnFocus = true) => {
      setOpen(false);
      if (returnFocus) triggerRef.current?.focus();
    },
    [setOpen],
  );
  const dismissRefs = useRef([wrapperRef]).current;
  const onDismiss = useCallback(() => close(false), [close]);
  useDismiss(dismissRefs, { enabled: open, onDismiss, escape: false });

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = menuItems();
    const i = list.indexOf(document.activeElement as HTMLElement);
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        list[(i + 1) % list.length]?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        list[(i - 1 + list.length) % list.length]?.focus();
        break;
      case 'Home':
        e.preventDefault();
        list[0]?.focus();
        break;
      case 'End':
        e.preventDefault();
        list[list.length - 1]?.focus();
        break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        close();
        break;
      case 'Tab':
        close(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const t = typeahead.current;
          window.clearTimeout(t.timer);
          t.buffer += e.key.toLowerCase();
          t.timer = window.setTimeout(() => (t.buffer = ''), 500);
          const ordered = [...list.slice(i + 1), ...list.slice(0, i + 1)];
          ordered.find((el) => el.textContent?.trim().toLowerCase().startsWith(t.buffer))?.focus();
        }
    }
  };

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    trigger.props.onKeyDown?.(e);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      focusOnOpen.current = e.key === 'ArrowUp' ? 'last' : 'first';
      setOpen(true);
    }
  };

  const select = (item: MenuAction) => {
    if (item.disabled) return;
    item.onSelect?.();
    close();
  };

  return (
    <div ref={wrapperRef} className={cx('atlas-menu-anchor', className)}>
      {cloneElement(trigger, {
        ref: composeRefs(triggerRef, (trigger as unknown as { ref?: React.Ref<HTMLElement> }).ref),
        id: triggerId,
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        'aria-controls': open ? menuId : undefined,
        onClick: (e: React.MouseEvent) => {
          trigger.props.onClick?.(e);
          focusOnOpen.current = 'first';
          setOpen(!open);
        },
        onKeyDown: onTriggerKeyDown,
      } as TriggerProps & { id: string })}
      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-labelledby={rest['aria-label'] ? undefined : triggerId}
          aria-label={rest['aria-label']}
          tabIndex={-1}
          className={cx('atlas-menu', `atlas-menu--align-${align}`)}
          onKeyDown={onMenuKeyDown}
        >
          {items.map((item) => {
            if (item.type === 'separator') return <div key={item.id} role="separator" className="atlas-menu__separator" />;
            if (item.type === 'label')
              return (
                <div key={item.id} className="atlas-menu__label" role="presentation">
                  {item.label}
                </div>
              );
            return (
              <div
                key={item.id}
                role="menuitem"
                tabIndex={-1}
                aria-disabled={item.disabled || undefined}
                className={cx('atlas-menu__item', item.destructive && 'atlas-menu__item--destructive')}
                onClick={() => select(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    select(item);
                  }
                }}
              >
                {item.icon && (
                  <span className="atlas-menu__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className="atlas-menu__text">
                  <span>{item.label}</span>
                  {item.description && <span className="atlas-menu__description">{item.description}</span>}
                </span>
                {item.shortcut && (
                  <kbd className="atlas-menu__shortcut" aria-hidden="true">
                    {item.shortcut}
                  </kbd>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
