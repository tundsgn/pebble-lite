export type EventKind = 'launch' | 'restock' | 'meeting' | 'promo';
export interface CalEvent { id: string; date: string; title: string; kind: EventKind; time?: string; }

export const events: CalEvent[] = [
  { id: 'e1', date: '2026-12-02', title: 'Supplier call — Ceramics', kind: 'meeting', time: '10:00' },
  { id: 'e2', date: '2026-12-05', title: 'Winter linen restock', kind: 'restock' },
  { id: 'e3', date: '2026-12-09', title: 'Holiday gift guide live', kind: 'launch' },
  { id: 'e4', date: '2026-12-12', title: '15% off lighting', kind: 'promo' },
  { id: 'e5', date: '2026-12-12', title: 'Team stand-up', kind: 'meeting', time: '09:30' },
  { id: 'e6', date: '2026-12-16', title: 'Mug restock arrives', kind: 'restock' },
  { id: 'e7', date: '2026-12-21', title: 'Year-end inventory count', kind: 'meeting', time: '14:00' },
  { id: 'e8', date: '2026-12-24', title: 'Last shipping day', kind: 'promo' },
  { id: 'e9', date: '2026-12-28', title: 'New-year collection', kind: 'launch' },
  { id: 'e10', date: '2027-01-06', title: 'Q1 planning', kind: 'meeting', time: '11:00' },
];
