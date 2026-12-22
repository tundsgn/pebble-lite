import { useEffect, useState, type ReactNode } from 'react';
import { Card } from './Card';
import { cx } from '@/lib/cx';

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  /** e.g. +12.4 renders a green "+12.4%" trend */
  trend?: number;
  /** Hero style: mesh gradient in the glow colour. Use once per page. */
  featured?: boolean;
}

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Counts a number up from 0 when it first shows, keeping its prefix, suffix and format
 * ("$36,300.00", "38%", "2m 48s" → only the first number moves). Screen readers get the final value.
 */
export function CountUp({ value, duration = 900 }: { value: string | number; duration?: number }) {
  const text = String(value);
  const m = text.match(/^(\D*?)(-?[\d,]*\.?\d+)(.*)$/);
  const [p, setP] = useState(() => (m && !reduceMotion() ? 0 : 1));
  useEffect(() => {
    if (!m || reduceMotion()) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / duration);
      setP(1 - Math.pow(1 - k, 3));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  if (!m) return <>{text}</>;
  const [, pre, num, post] = m;
  const decimals = num.includes('.') ? num.split('.')[1].length : 0;
  const target = parseFloat(num.replace(/,/g, ''));
  const shown = (target * p).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: num.includes(',') });
  return (
    <>
      <span aria-hidden className="pb-countup">{pre}{shown}{post}</span>
      <span className="pb-sr-only">{text}</span>
    </>
  );
}

export function StatCard({ label, value, hint, icon, trend, featured }: StatCardProps) {
  return (
    <Card elevation={featured ? 'glow' : 'soft'}>
      <div className="pb-stat">
        <span className="pb-stat__label">{label}</span>
        {icon && <span className="pb-stat__icon" aria-hidden>{icon}</span>}
        <span className="pb-stat__value">{typeof value === 'string' || typeof value === 'number' ? <CountUp value={value} /> : value}</span>
        {(hint || trend !== undefined) && (
          <span className="pb-stat__hint">
            {trend !== undefined && (
              <span className={cx('pb-trend', trend >= 0 ? 'pb-trend--up' : 'pb-trend--down')}>
                {trend >= 0 ? '+' : '−'}
                {Math.abs(trend)}%
              </span>
            )}
            {hint}
          </span>
        )}
      </div>
    </Card>
  );
}
