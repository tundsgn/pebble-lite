import { useRef, useState, type FormEvent } from 'react';
import { Bell, Palette, Store } from 'lucide-react';
import { Button, Card, Checkbox, Field, Input, PageHeader, Select, Switch, Tabs, Textarea, useToast } from '@/ui';
import { ThemeControls } from '@/layout/ThemePanel';
import { email, focusFirstInvalid, required, validate, type Errors } from '@/lib/validate';

interface StoreDetails { name: string; email: string; phone: string; currency: string; about: string; }
const initial: StoreDetails = { name: 'Linen & Clay', email: 'hello@linenclay.shop', phone: '', currency: 'USD', about: 'Small-batch homeware made by independent makers.' };

function StoreForm() {
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState<Errors<StoreDetails>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const set = (k: keyof StoreDetails) => (val: string) => setV((s) => ({ ...s, [k]: val }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      name: required('Store name is required'),
      email,
      phone: (p) => (p && !/^[+\d][\d\s-]{6,}$/.test(p) ? 'Use digits, spaces or dashes, e.g. +1 555 0100' : undefined),
    });
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast({ tone: 'error', title: 'Check the highlighted fields', description: `${Object.keys(errs).length} field(s) need attention.` });
      focusFirstInvalid(formRef.current);
      return;
    }
    toast({ tone: 'success', title: 'Store details saved' });
  };

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="pg-form">
      <div className="pg-form__grid">
        <Field label="Store name" required error={errors.name}><Input value={v.name} onChange={(e) => set('name')(e.target.value)} autoComplete="organization" /></Field>
        <Field label="Contact email" required error={errors.email}><Input type="email" value={v.email} onChange={(e) => set('email')(e.target.value)} autoComplete="email" /></Field>
        <Field label="Phone" hint="Optional. Shown on invoices." error={errors.phone}><Input type="tel" value={v.phone} onChange={(e) => set('phone')(e.target.value)} autoComplete="tel" /></Field>
        <Field label="Currency">
          <Select value={v.currency} onChange={set('currency')} options={[{ value: 'USD', label: 'USD — US Dollar' }, { value: 'EUR', label: 'EUR — Euro' }, { value: 'GBP', label: 'GBP — Pound' }, { value: 'VND', label: 'VND — Đồng' }]} />
        </Field>
      </div>
      <Field label="About the store" hint="Up to 280 characters."><Textarea maxLength={280} value={v.about} onChange={(e) => set('about')(e.target.value)} /></Field>
      <div className="pg-form__actions">
        <Button variant="ghost" onClick={() => { setV(initial); setErrors({}); }}>Discard</Button>
        <Button variant="primary" type="submit">Save changes</Button>
      </div>
    </form>
  );
}

function NotificationsForm() {
  const [prefs, setPrefs] = useState({ orders: true, stock: true, reviews: false, digest: true });
  const { toast } = useToast();
  const rows: { k: keyof typeof prefs; label: string; desc: string }[] = [
    { k: 'orders', label: 'New orders', desc: 'Get an email for every order.' },
    { k: 'stock', label: 'Low stock alerts', desc: 'When a product hits its reorder point.' },
    { k: 'reviews', label: 'Product reviews', desc: 'When a customer leaves a review.' },
    { k: 'digest', label: 'Weekly digest', desc: 'Summary every Monday morning.' },
  ];
  return (
    <div className="pg-stack">
      <ul className="pg-settings-list">
        {rows.map((r) => (
          <li key={r.k}>
            <div>
              <div className="pg-strong" id={`n-${r.k}`}>{r.label}</div>
              <div className="pg-muted">{r.desc}</div>
            </div>
            <Switch label={r.label} checked={prefs[r.k]} onChange={(val) => setPrefs((p) => ({ ...p, [r.k]: val }))} />
          </li>
        ))}
      </ul>
      <Checkbox label="Also send to all managers" checked={false} onChange={() => toast({ tone: 'info', title: 'Demo only' })} />
      <div className="pg-form__actions"><Button variant="primary" onClick={() => toast({ tone: 'success', title: 'Notification settings saved' })}>Save</Button></div>
    </div>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState<'store' | 'notifications' | 'appearance'>('store');
  return (
    <div className="pg-stack">
      <PageHeader title="Settings" description="Shop details, alerts and how the dashboard looks." />
      <Card>
        <Tabs
          label="Settings sections"
          value={tab}
          onChange={setTab}
          items={[
            { id: 'store', label: 'Store', icon: <Store size={14} aria-hidden />, content: <StoreForm /> },
            { id: 'notifications', label: 'Notifications', icon: <Bell size={14} aria-hidden />, content: <NotificationsForm /> },
            { id: 'appearance', label: 'Appearance', icon: <Palette size={14} aria-hidden />, content: <ThemeControls /> },
          ]}
        />
      </Card>
    </div>
  );
}
