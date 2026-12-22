import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';
import { cx } from '@/lib/cx';

export interface ModalProps {
  open: boolean;
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  /** 'dialog' (centred) or 'drawer' (slides from the right) */
  variant?: 'dialog' | 'drawer';
  description?: ReactNode;
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** WAI-ARIA APG modal dialog: focus moves in, Tab is trapped, Esc closes, focus returns to the opener. */
export function Modal({ open, title, onClose, children, footer, variant = 'dialog', description }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const openerRef = useRef<HTMLElement | null>(null);
  // Capture the opener during render, before autoFocus inside the dialog moves focus.
  if (open && !openerRef.current && typeof document !== 'undefined') openerRef.current = document.activeElement as HTMLElement | null;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const node = ref.current!;
    const first = node.querySelector<HTMLElement>('[autofocus],[data-autofocus]') ?? node.querySelectorAll<HTMLElement>(FOCUSABLE)[1] ?? node;
    first.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); onCloseRef.current(); }
      if (e.key !== 'Tab') return;
      const list = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!list.length) return;
      const a = list[0], z = list[list.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Restore focus to the element that opened the dialog once it is gone.
  useEffect(() => {
    if (open) return;
    const el = openerRef.current;
    openerRef.current = null;
    if (el && el.isConnected) el.focus();
  }, [open]);

  if (!open) return null;
  return createPortal(
    <div className={cx('pb-modal-backdrop', variant === 'drawer' && 'pb-modal-backdrop--drawer')} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={ref}
        className={cx('pb-modal', variant === 'drawer' && 'pb-modal--drawer')}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
      >
        <div className="pb-modal__head">
          <div>
            <h2 className="pb-modal__title" id={titleId}>{title}</h2>
            {description && <p id={descId} className="pb-card__sub">{description}</p>}
          </div>
          <IconButton label="Close" icon={<X size={16} />} onClick={onClose} />
        </div>
        <div className="pb-modal__body">{children}</div>
        {footer && <div className="pb-modal__foot">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
