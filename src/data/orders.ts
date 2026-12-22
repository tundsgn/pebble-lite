export type OrderStatus = 'Paid' | 'Processing' | 'Shipped' | 'Refunded' | 'Cancelled';
export interface Order {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
  channel: 'Web' | 'Marketplace' | 'In-store';
}

export const orders: Order[] = [
  { id: '#10482', customer: 'Nora Lindqvist', email: 'nora.l@mail.test', items: 3, total: 168, status: 'Processing', date: '2026-12-21T09:12:00', channel: 'Web' },
  { id: '#10481', customer: 'Samuel Okafor', email: 'sam.okafor@mail.test', items: 1, total: 149, status: 'Paid', date: '2026-12-21T08:40:00', channel: 'Marketplace' },
  { id: '#10480', customer: 'Linh Pham', email: 'linh.p@mail.test', items: 4, total: 212, status: 'Shipped', date: '2026-12-20T19:02:00', channel: 'Web' },
  { id: '#10479', customer: 'Ethan Brooks', email: 'ebrooks@mail.test', items: 2, total: 80, status: 'Shipped', date: '2026-12-20T15:33:00', channel: 'In-store' },
  { id: '#10478', customer: 'Aiko Mori', email: 'aiko.m@mail.test', items: 1, total: 24, status: 'Refunded', date: '2026-12-20T11:10:00', channel: 'Web' },
  { id: '#10477', customer: 'Clara Weiss', email: 'clara.w@mail.test', items: 5, total: 341, status: 'Shipped', date: '2026-12-19T18:48:00', channel: 'Web' },
  { id: '#10476', customer: 'Omar Haddad', email: 'omar.h@mail.test', items: 2, total: 117, status: 'Cancelled', date: '2026-12-19T13:21:00', channel: 'Marketplace' },
  { id: '#10475', customer: 'Bea Santos', email: 'bea.s@mail.test', items: 1, total: 89, status: 'Shipped', date: '2026-12-19T09:05:00', channel: 'Web' },
  { id: '#10474', customer: 'Felix Bauer', email: 'felix.b@mail.test', items: 3, total: 133, status: 'Paid', date: '2026-12-18T20:17:00', channel: 'Web' },
  { id: '#10473', customer: 'Yara Costa', email: 'yara.c@mail.test', items: 2, total: 104, status: 'Shipped', date: '2026-12-18T16:44:00', channel: 'In-store' },
  { id: '#10472', customer: 'Kenji Watanabe', email: 'kenji.w@mail.test', items: 6, total: 402, status: 'Shipped', date: '2026-12-18T10:30:00', channel: 'Web' },
  { id: '#10471', customer: 'Isla Murphy', email: 'isla.m@mail.test', items: 1, total: 56, status: 'Processing', date: '2026-12-17T14:02:00', channel: 'Marketplace' },
];

/** Revenue per day for the last 14 days (sample). */
export const revenue14d = [1820, 2140, 1960, 2480, 2310, 2890, 3420, 2210, 2050, 2620, 2740, 3080, 3610, 2970];
