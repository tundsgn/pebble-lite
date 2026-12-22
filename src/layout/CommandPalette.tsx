import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, Search } from 'lucide-react';
import { Input, Kbd } from '@/ui';
import { NAV } from './nav';

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const nav = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const all = useMemo(() => NAV.flatMap((s) => s.items.map((it) => ({ ...it, section: s, path: `/${s.id}/${it.id}` }))), []);
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return term ? all.filter((r) => `${r.label} ${r.section.label}`.toLowerCase().includes(term)) : all;
  }, [q, all]);

  useEffect(() => {
    if (open) {
      setQ('');
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 0);
      opener.current = document.activeElement as HTMLElement | null;
    } else if (opener.current?.isConnected) {
      opener.current.focus();
      opener.current = null;
    }
  }, [open]);
  useEffect(() => setIdx(0), [q]);

  if (!open) return null;
  const go = (path: string) => {
    nav(path);
    onClose();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(results.length - 1, i + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(0, i - 1)); }
    if (e.key === 'Enter' && results[idx]) go(results[idx].path);
    if (e.key === 'Escape') onClose();
  };

  return createPortal(
    <div className="pb-modal-backdrop pb-modal-backdrop--top" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pb-cmd" role="dialog" aria-modal="true" aria-label="Search pages" onKeyDown={onKey}>
        <Input ref={inputRef} pill icon={<Search size={16} />} placeholder="Jump to a page…" role="combobox" aria-label="Search pages" aria-expanded="true" aria-controls="pb-cmd-list" aria-activedescendant={results[idx] ? `cmd-${idx}` : undefined} aria-autocomplete="list" value={q} onChange={(e) => setQ(e.target.value)} trailing={<Kbd>esc</Kbd>} />
        <ul className="pb-cmd__list" role="listbox" id="pb-cmd-list" aria-label="Pages">
          {results.map((r, i) => (
            <li key={r.path} id={`cmd-${i}`} role="option" aria-selected={i === idx} className="pb-cmd__item" onMouseEnter={() => setIdx(i)} onClick={() => go(r.path)}>
              <r.icon size={16} aria-hidden />
              {r.label}
              <small>{r.section.label}</small>
              {i === idx && <CornerDownLeft size={14} aria-hidden />}
            </li>
          ))}
          {results.length === 0 && <li className="pb-cmd__item" role="option" aria-selected="false" aria-disabled="true">No matches</li>}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
