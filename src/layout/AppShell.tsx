import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, Palette, Search, Settings, UserRound } from 'lucide-react';
import { Avatar, IconButton, Kbd, Menu, Tooltip, useToast } from '@/ui';
import { useTheme } from '@/lib/theme';
import { findSection } from './nav';
import { Rail } from './Rail';
import { SubNav } from './SubNav';
import { CommandPalette } from './CommandPalette';
import { ThemePanel } from './ThemePanel';
import { resolvePage } from '@/pages/registry';
import NotFoundPage from '@/pages/NotFoundPage';
import { currentUser } from '@/data/team';
import { PRO_URL } from '@/lib/pro';
import './layout.css';

export function AppShell() {
  const { section: sectionId, page } = useParams();
  const { resolved, toggle } = useTheme();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const nav = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const section = findSection(sectionId);
  const item = section && (page ? section.items.find((i) => i.id === page) : section.items[0]);

  useEffect(() => {
    if (section && item) document.title = `${item.label} · ${section.label} — Pebble`;
  }, [section, item]);

  if (!section || !item) return <NotFoundPage />;

  const Page = resolvePage(section.id, item.id);
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);

  return (
    <>
    <div className="pb-blobs" aria-hidden><i /><i /><i /><i /></div>
    <div className="pb-app">
      <a href="#main" className="pb-skip">Skip to content</a>
      <Rail theme={resolved} onToggleTheme={toggle} onOpenTheme={() => setThemeOpen(true)} />
      <div className="pb-main">
        <div className="lite-bar">You are viewing <strong>Pebble Lite</strong>, free and MIT licensed. <a href={PRO_URL} target="_blank" rel="noopener">Get Pebble Pro: 30+ screens →</a></div>
        <div className="pb-sheet">
          <header className="pb-topbar">
            <div className="pb-topbar__title">
              <section.icon size={16} strokeWidth={1.8} aria-hidden />
              <span>{section.label}</span>
            </div>
            <div className="pb-topbar__center">
              <button className="pb-search-trigger" onClick={() => setCmdOpen(true)} aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}>
                <Search size={16} aria-hidden />
                <span>Search pages…</span>
                <Kbd>{isMac ? '⌘' : 'Ctrl'} K</Kbd>
              </button>
            </div>
            <div className="pb-topbar__right">
              <Tooltip content="Notifications" side="bottom">
                <IconButton label="Notifications, 2 unread" icon={<Bell size={16} aria-hidden />} size={38} onClick={() => toast({ tone: 'info', title: '2 new notifications', description: 'Low stock on Rattan Pendant Lamp; 1 invite pending.' })} />
              </Tooltip>
              <Menu
                label="Account"
                trigger={
                  <button className="pb-user">
                    <Avatar name={currentUser.name} size={32} decorative />
                    <span className="pb-user__text">
                      <span className="pb-user__hello">Welcome back</span>
                      <span className="pb-user__name">{currentUser.name}</span>
                    </span>
                    <span className="pb-sr-only">, account menu</span>
                    <ChevronDown size={14} aria-hidden />
                  </button>
                }
                items={[
                  { label: 'Profile', icon: <UserRound size={14} aria-hidden />, onSelect: () => nav('/team/members') },
                  { label: 'Settings', icon: <Settings size={14} aria-hidden />, onSelect: () => nav('/settings/general') },
                  { label: 'Appearance', icon: <Palette size={14} aria-hidden />, onSelect: () => setThemeOpen(true) },
                  { type: 'separator' },
                  { label: 'Sign out', icon: <LogOut size={14} aria-hidden />, danger: true, onSelect: () => toast({ tone: 'info', title: 'Auth pages are in Pebble Pro', description: 'Sign in, sign up and reset password come with the full version.' }) },
                ]}
              />
            </div>
          </header>
          <div className="pb-sheet__shape">
            <div className="pb-sheet__tab" aria-hidden />
            <div className="pb-sheet__panel">
              <SubNav section={section} active={item.id} />
              <main id="main" className="pb-content" tabIndex={-1} aria-labelledby="page-title">
                <div className="pb-page" key={`${section.id}/${item.id}`}>
                  <Page section={section} item={item} />
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <ThemePanel open={themeOpen} onClose={() => setThemeOpen(false)} />
    </div>
    </>
  );
}
