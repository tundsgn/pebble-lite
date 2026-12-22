import { Logo } from './Logo';
import { NavLink, useParams } from 'react-router-dom';
import { Moon, Palette, Sun } from 'lucide-react';
import { Tooltip } from '@/ui';
import { NAV, type NavSection } from './nav';

export function Rail({ theme, onToggleTheme, onOpenTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void; onOpenTheme: () => void }) {
  const { section } = useParams();
  const main = NAV.filter((s) => s.id !== 'settings');
  const settings = NAV.find((s) => s.id === 'settings')!;
  const item = (s: NavSection) => (
    <li key={s.id}>
      <Tooltip content={s.label} side="right">
        <NavLink to={`/${s.id}/${s.items[0].id}`} className="pb-rail__item" aria-current={section === s.id ? 'page' : undefined} aria-label={s.label}>
          <s.icon size={18} strokeWidth={1.8} aria-hidden />
        </NavLink>
      </Tooltip>
    </li>
  );
  return (
    <nav className="pb-rail" aria-label="Main">
      <div className="pb-rail__logo" aria-hidden><Logo size={32} /></div>
      <ul className="pb-rail__list">
        {main.map(item)}
        <li className="pb-rail__sep" aria-hidden />
        {item(settings)}
        <li className="pb-rail__extra">
          <Tooltip content="Appearance" side="right">
            <button className="pb-rail__item" onClick={onOpenTheme} aria-label="Appearance settings">
              <Palette size={18} strokeWidth={1.8} aria-hidden />
            </button>
          </Tooltip>
        </li>
        <li className="pb-rail__extra">
          <Tooltip content={theme === 'light' ? 'Dark mode' : 'Light mode'} side="right">
            <button className="pb-rail__item" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
              {theme === 'light' ? <Moon size={18} strokeWidth={1.8} aria-hidden /> : <Sun size={18} strokeWidth={1.8} aria-hidden />}
            </button>
          </Tooltip>
        </li>
      </ul>
    </nav>
  );
}
