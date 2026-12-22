import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from './Avatar';
import { useDragScroll } from '@/lib/useDragScroll';

export function PageHeader({ title, description, actions }: { title: ReactNode; description?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="pb-page-head">
      <div>
        <h1 className="pb-page-head__title" id="page-title">{title}</h1>
        {description && <p className="pb-page-head__desc">{description}</p>}
      </div>
      {actions && <div className="pb-page-head__actions">{actions}</div>}
    </header>
  );
}

export function EmptyState({ icon, title, children, action, headingLevel = 2 }: { icon: ReactNode; title: ReactNode; children?: ReactNode; action?: ReactNode; headingLevel?: 1 | 2 | 3 }) {
  const H = `h${headingLevel}` as 'h1' | 'h2' | 'h3';
  return (
    <div className="pb-empty">
      <div className="pb-empty__icon" aria-hidden>{icon}</div>
      <H className="pb-empty__title">{title}</H>
      {children && <p style={{ maxWidth: 360 }}>{children}</p>}
      {action}
    </div>
  );
}

export function PersonCell({ name, meta, size = 32 }: { name: string; meta?: ReactNode; size?: number }) {
  return (
    <div className="pb-person">
      <Avatar name={name} size={size} decorative />
      <div style={{ minWidth: 0 }}>
        <div className="pb-person__name">{name}</div>
        {meta && <div className="pb-person__meta">{meta}</div>}
      </div>
    </div>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  const ref = useDragScroll<HTMLDivElement>(undefined, [value]);
  return (
    <div ref={ref} className="pb-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} className="pb-switch" onClick={() => onChange(!checked)} />;
}

export function Progress({ value, color, label }: { value: number; color?: string; label: string }) {
  return (
    <div className="pb-progress" role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%`, ...(color ? ({ '--bar': color } as CSSProperties) : {}) }} />
    </div>
  );
}
