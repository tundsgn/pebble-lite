import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

export type BadgeTone = 'neutral' | 'violet' | 'blue' | 'green' | 'amber' | 'red' | 'teal';

export interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = 'neutral', dot, children, className }: BadgeProps) {
  return (
    <span className={cx('pb-badge', `pb-badge--${tone}`, className)}>
      {dot && <span className="pb-badge__dot" aria-hidden />}
      {children}
    </span>
  );
}
