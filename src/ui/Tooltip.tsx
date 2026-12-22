import { cloneElement, useEffect, useId, useState, type ReactElement } from 'react';

export interface TooltipProps {
  content: string;
  side?: 'top' | 'right' | 'bottom';
  children: ReactElement;
}

/** WAI-ARIA tooltip: shows on hover and keyboard focus, hides on Esc. Supplements (never replaces) an accessible name. */
export function Tooltip({ content, side = 'top', children }: TooltipProps) {
  const [show, setShow] = useState(false);
  const id = useId();
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShow(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);
  const child = children as ReactElement<Record<string, unknown>>;
  return (
    <span className="pb-tip" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
      {cloneElement(child, { 'aria-describedby': show ? id : undefined })}
      {show && (
        <span role="tooltip" id={id} className="pb-tip__bubble" data-side={side}>
          {content}
        </span>
      )}
    </span>
  );
}
