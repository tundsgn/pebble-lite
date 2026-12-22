import { useState } from 'react';
import { Check, Lock } from 'lucide-react';
import { Card, PageHeader } from '@/ui';
import { useTheme } from '@/lib/theme';
import { PRO_URL } from '@/lib/pro';
import type { PageProps } from './types';

const FEATURES = [
  '30+ finished screens: analytics, calendar, invoices, inventory, roles, billing and more',
  'Sign in, sign up and reset password pages',
  'Full UI kit page with every component',
  'Commercial licence option and free updates',
];

export default function ProPage({ section, item }: PageProps) {
  const { resolved } = useTheme();
  const [hasShot, setHasShot] = useState(true);
  const src = `${import.meta.env.BASE_URL}pro/${resolved}-${section.id}-${item.id}.jpg`;
  return (
    <div className="pg-stack">
      <PageHeader title={item.label} description={`${section.label} · included in Pebble Pro`} />
      <Card elevation="inset">
        <div className="lite-pro">
          {hasShot && (
            <div className="lite-pro__shot">
              <img src={src} alt={`${item.label} screen in Pebble Pro`} onError={() => setHasShot(false)} />
            </div>
          )}
          <div className="lite-pro__body">
            <span className="lite-pro__tag"><Lock size={13} aria-hidden /> Pebble Pro</span>
            <h2 className="lite-pro__title">This screen is part of the full version</h2>
            <ul className="lite-pro__list">
              {FEATURES.map((f) => (
                <li key={f}><Check size={15} aria-hidden /> {f}</li>
              ))}
            </ul>
            <a className="pb-btn pb-btn--primary" href={PRO_URL} target="_blank" rel="noopener">Get Pebble Pro · from $39</a>
          </div>
        </div>
      </Card>
    </div>
  );
}
