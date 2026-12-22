import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { IconButton } from './IconButton';
import { cx } from '@/lib/cx';

export type ToastTone = 'success' | 'error' | 'info';
interface ToastItem { id: number; tone: ToastTone; title: string; description?: string; }
interface ToastApi { toast: (t: Omit<ToastItem, 'id'>) => void; }

const Ctx = createContext<ToastApi | null>(null);
let seq = 0;

/** Wrap the app once. Toasts are announced through an aria-live region and auto-dismiss after 5s. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const dismiss = useCallback((id: number) => setItems((l) => l.filter((t) => t.id !== id)), []);
  const toast = useCallback<ToastApi['toast']>((t) => {
    const id = ++seq;
    setItems((l) => [...l.slice(-3), { ...t, id }]);
    window.setTimeout(() => dismiss(id), 5000);
  }, [dismiss]);
  const api = useMemo(() => ({ toast }), [toast]);
  const Icon = { success: CheckCircle2, error: AlertCircle, info: Info };
  return (
    <Ctx.Provider value={api}>
      {children}
      {createPortal(
        <div className="pb-toasts" role="status" aria-live="polite" aria-atomic="false">
          {items.map((t) => {
            const I = Icon[t.tone];
            return (
              <div key={t.id} className={cx('pb-toast', `pb-toast--${t.tone}`)}>
                <I size={18} className="pb-toast__icon" aria-hidden />
                <div className="pb-toast__body">
                  <div className="pb-toast__title">{t.title}</div>
                  {t.description && <div className="pb-toast__desc">{t.description}</div>}
                </div>
                <IconButton label="Dismiss notification" icon={<X size={14} />} size={26} flat onClick={() => dismiss(t.id)} />
              </div>
            );
          })}
        </div>,
        document.body,
      )}
    </Ctx.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}
