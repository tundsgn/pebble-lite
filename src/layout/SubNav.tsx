import { NavLink } from 'react-router-dom';
import type { NavSection } from './nav';
import { useDragScroll } from '@/lib/useDragScroll';
import { isPro } from '@/lib/pro';

export function SubNav({ section, active }: { section: NavSection; active?: string }) {
  const ref = useDragScroll<HTMLElement>(undefined, [section.id, active]);
  return (
    <nav ref={ref} className="pb-subnav" aria-label={`${section.label} pages`}>
      <div className="pb-subnav__heading" aria-hidden>{section.label}</div>
      {section.items.map((it) => (
        <NavLink
          key={it.id}
          to={`/${section.id}/${it.id}`}
          className="pb-subnav__item"
          aria-current={active === it.id ? 'page' : undefined}
        >
          <it.icon size={16} strokeWidth={1.8} aria-hidden />
          {it.label}
          {isPro(section.id, it.id) && <span className="lite-tag">Pro</span>}
        </NavLink>
      ))}
    </nav>
  );
}
