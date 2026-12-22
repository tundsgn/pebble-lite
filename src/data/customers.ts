export type Segment = 'New' | 'Returning' | 'VIP';
export interface Customer { id: string; name: string; email: string; city: string; orders: number; spent: number; lastOrder: string; segment: Segment; marketing: boolean; }

export const customers: Customer[] = [
  { id: 'c1', name: 'Nora Lindqvist', email: 'nora.l@mail.test', city: 'Stockholm', orders: 12, spent: 1840, lastOrder: '2026-12-21', segment: 'VIP', marketing: true },
  { id: 'c2', name: 'Samuel Okafor', email: 'sam.okafor@mail.test', city: 'Lagos', orders: 3, spent: 402, lastOrder: '2026-12-21', segment: 'Returning', marketing: false },
  { id: 'c3', name: 'Linh Pham', email: 'linh.p@mail.test', city: 'Da Nang', orders: 7, spent: 990, lastOrder: '2026-12-20', segment: 'Returning', marketing: true },
  { id: 'c4', name: 'Ethan Brooks', email: 'ebrooks@mail.test', city: 'Portland', orders: 1, spent: 80, lastOrder: '2026-12-20', segment: 'New', marketing: true },
  { id: 'c5', name: 'Aiko Mori', email: 'aiko.m@mail.test', city: 'Osaka', orders: 2, spent: 118, lastOrder: '2026-12-20', segment: 'New', marketing: false },
  { id: 'c6', name: 'Clara Weiss', email: 'clara.w@mail.test', city: 'Vienna', orders: 18, spent: 3120, lastOrder: '2026-12-19', segment: 'VIP', marketing: true },
  { id: 'c7', name: 'Omar Haddad', email: 'omar.h@mail.test', city: 'Amman', orders: 4, spent: 377, lastOrder: '2026-12-19', segment: 'Returning', marketing: false },
  { id: 'c8', name: 'Bea Santos', email: 'bea.s@mail.test', city: 'Lisbon', orders: 1, spent: 89, lastOrder: '2026-12-19', segment: 'New', marketing: true },
  { id: 'c9', name: 'Kenji Watanabe', email: 'kenji.w@mail.test', city: 'Tokyo', orders: 9, spent: 1655, lastOrder: '2026-12-18', segment: 'VIP', marketing: true },
  { id: 'c10', name: 'Isla Murphy', email: 'isla.m@mail.test', city: 'Galway', orders: 2, spent: 141, lastOrder: '2026-12-17', segment: 'New', marketing: false },
];
