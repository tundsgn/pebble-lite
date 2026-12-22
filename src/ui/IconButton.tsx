import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/lib/cx';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name (required). Wrap in <Tooltip> to show it visually. */
  label: string;
  icon: ReactNode;
  flat?: boolean;
  size?: number;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, flat, size, className, style, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cx('pb-icon-btn', flat && 'pb-icon-btn--flat', className)}
      style={size ? { width: size, height: size, ...style } : style}
      {...rest}
    >
      {icon}
    </button>
  );
});
