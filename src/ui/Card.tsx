import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@/lib/cx';

/** 'glow' = dark mesh gradient in the theme's glow colour, for one hero card per page. */
export type CardElevation = 'raised' | 'soft' | 'inset' | 'flat' | 'glow';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  elevation?: CardElevation;
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  padding?: number | string;
}

export function Card({ elevation = 'soft', title, subtitle, actions, padding, className, style, children, ...rest }: CardProps) {
  return (
    <div className={cx('pb-card', `pb-card--${elevation}`, className)} style={padding !== undefined ? { padding, ...style } : style} {...rest}>
      {(title || actions) && (
        <div className="pb-card__head">
          <div>
            {title && <div className="pb-card__title">{title}</div>}
            {subtitle && <div className="pb-card__sub">{subtitle}</div>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </div>
  );
}
