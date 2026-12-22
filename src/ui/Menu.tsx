import { cloneElement, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { cx } from '@/lib/cx';

export type MenuEntry =
  | { type?: 'item'; label: ReactNode; icon?: ReactNode; onSelect: () => void; danger?: boolean }
  | { type: 'separator' };

export interface MenuProps {
  /** A button element; receives aria-haspopup / aria-expanded / onClick. */
  trigger: ReactElement;
  items: MenuEntry[];
  align?: 'left' | 'right';
  label?: string;
}

/** WAI-ARIA APG Menu Button: Enter/Space/↓ opens, ↑↓ Home End move, Esc closes and returns focus. */
export function Menu({ trigger, items, align = 'right', label }: MenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const getItems = () => Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []);

  const focusItem = (i: number) => {
    const list = getItems();
    if (!list.length) return;
    list[(i + list.length) % list.length].focus();
  };
  const close = useCallback((restore = true) => {
    setOpen(false);
    if (restore) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    focusItem(0);
    const onDown = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && close(false);
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, close]);

  const onListKey = (e: KeyboardEvent) => {
    const list = getItems();
    const cur = list.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); focusItem(cur + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); focusItem(cur - 1); }
    if (e.key === 'Home') { e.preventDefault(); focusItem(0); }
    if (e.key === 'End') { e.preventDefault(); focusItem(list.length - 1); }
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') close(false);
  };

  const t = trigger as ReactElement<Record<string, unknown>>;
  return (
    <div className="pb-menu" ref={wrap}>
      {cloneElement(t, {
        ref: (el: HTMLElement | null) => (triggerRef.current = el),
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        'aria-controls': open ? id : undefined,
        onClick: () => setOpen((o) => !o),
        onKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); }
        },
      })}
      {open && (
        <ul ref={listRef} className="pb-menu__list" role="menu" id={id} aria-label={label} data-align={align} onKeyDown={onListKey}>
          {items.map((it, i) =>
            it.type === 'separator' ? (
              <li key={i} role="separator" className="pb-menu__sep" />
            ) : (
              <li key={i} role="none">
                <button
                  role="menuitem"
                  type="button"
                  tabIndex={-1}
                  className={cx('pb-menu__item', it.danger && 'pb-menu__item--danger')}
                  onClick={() => { close(false); it.onSelect(); }}
                >
                  {it.icon}
                  {it.label}
                </button>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  );
}
