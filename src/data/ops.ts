// Sample data for the operations pages. Replace with your API.

/* ---------- Analytics ---------- */
export const traffic = [
  { source: 'Organic search', visits: 8420, conv: 3.1 },
  { source: 'Instagram', visits: 5210, conv: 2.4 },
  { source: 'Direct', visits: 3980, conv: 4.6 },
  { source: 'Newsletter', visits: 2160, conv: 6.2 },
  { source: 'Marketplace', visits: 1730, conv: 5.0 },
];
export const visits14d = [1180, 1320, 1240, 1510, 1460, 1720, 1980, 1390, 1300, 1580, 1650, 1820, 2140, 1760];
export const funnel = [
  { step: 'Visited store', value: 21500 },
  { step: 'Viewed product', value: 9800 },
  { step: 'Added to cart', value: 2350 },
  { step: 'Started checkout', value: 1140 },
  { step: 'Purchased', value: 742 },
];
export const devices = [
  { name: 'Mobile', share: 64 },
  { name: 'Desktop', share: 31 },
  { name: 'Tablet', share: 5 },
];

/* ---------- Reports ---------- */
export type ReportKind = 'Sales' | 'Inventory' | 'Customers' | 'Tax';
export interface Report { id: string; name: string; kind: ReportKind; period: string; created: string; size: string; schedule: 'Weekly' | 'Monthly' | 'Once'; }
export const reports: Report[] = [
  { id: 'r1', name: 'Sales by product', kind: 'Sales', period: 'Nov 2026', created: '2026-12-01', size: '84 KB', schedule: 'Monthly' },
  { id: 'r2', name: 'Low stock summary', kind: 'Inventory', period: 'Week 51', created: '2026-12-21', size: '12 KB', schedule: 'Weekly' },
  { id: 'r3', name: 'New vs returning', kind: 'Customers', period: 'Q4 2026', created: '2026-12-15', size: '40 KB', schedule: 'Once' },
  { id: 'r4', name: 'VAT / sales tax', kind: 'Tax', period: 'Nov 2026', created: '2026-12-02', size: '22 KB', schedule: 'Monthly' },
  { id: 'r5', name: 'Sales by channel', kind: 'Sales', period: 'Week 51', created: '2026-12-21', size: '18 KB', schedule: 'Weekly' },
  { id: 'r6', name: 'Stock valuation', kind: 'Inventory', period: 'Nov 2026', created: '2026-12-01', size: '57 KB', schedule: 'Monthly' },
];

/* ---------- Fulfilment ---------- */
export type ShipStage = 'To pack' | 'Packed' | 'Label printed' | 'In transit' | 'Delivered';
export interface Shipment { id: string; order: string; customer: string; city: string; carrier: string; items: number; stage: ShipStage; due: string; }
export const SHIP_STAGES: ShipStage[] = ['To pack', 'Packed', 'Label printed', 'In transit', 'Delivered'];
export const shipments: Shipment[] = [
  { id: 's1', order: '#10482', customer: 'Nora Lindqvist', city: 'Stockholm', carrier: 'PostNord', items: 3, stage: 'To pack', due: '2026-12-22' },
  { id: 's2', order: '#10481', customer: 'Samuel Okafor', city: 'Lagos', carrier: 'DHL Express', items: 1, stage: 'To pack', due: '2026-12-22' },
  { id: 's3', order: '#10474', customer: 'Felix Bauer', city: 'Berlin', carrier: 'DHL', items: 3, stage: 'Packed', due: '2026-12-21' },
  { id: 's4', order: '#10471', customer: 'Isla Murphy', city: 'Galway', carrier: 'An Post', items: 1, stage: 'Label printed', due: '2026-12-21' },
  { id: 's5', order: '#10480', customer: 'Linh Pham', city: 'Da Nang', carrier: 'EMS', items: 4, stage: 'In transit', due: '2026-12-26' },
  { id: 's6', order: '#10479', customer: 'Ethan Brooks', city: 'Portland', carrier: 'USPS', items: 2, stage: 'In transit', due: '2026-12-23' },
  { id: 's7', order: '#10477', customer: 'Clara Weiss', city: 'Vienna', carrier: 'Austrian Post', items: 5, stage: 'Delivered', due: '2026-12-20' },
  { id: 's8', order: '#10475', customer: 'Bea Santos', city: 'Lisbon', carrier: 'CTT', items: 1, stage: 'Delivered', due: '2026-12-20' },
];

/* ---------- Returns ---------- */
export type ReturnStatus = 'Requested' | 'Approved' | 'Received' | 'Refunded' | 'Rejected';
export interface ReturnItem { id: string; order: string; customer: string; product: string; reason: string; amount: number; status: ReturnStatus; opened: string; }
export const returns: ReturnItem[] = [
  { id: 'RMA-2041', order: '#10478', customer: 'Aiko Mori', product: 'Speckled Stoneware Mug', reason: 'Arrived chipped', amount: 24, status: 'Refunded', opened: '2026-12-20' },
  { id: 'RMA-2040', order: '#10466', customer: 'Omar Haddad', product: 'Washed Linen Throw', reason: 'Colour not as shown', amount: 89, status: 'Requested', opened: '2026-12-20' },
  { id: 'RMA-2039', order: '#10459', customer: 'Kenji Watanabe', product: 'Rattan Pendant Lamp', reason: 'Changed mind', amount: 149, status: 'Approved', opened: '2026-12-18' },
  { id: 'RMA-2038', order: '#10451', customer: 'Clara Weiss', product: 'Olive Wood Board', reason: 'Wrong size', amount: 56, status: 'Received', opened: '2026-12-16' },
  { id: 'RMA-2037', order: '#10440', customer: 'Yara Costa', product: 'Paper Lantern, Large', reason: 'Outside 30 days', amount: 59, status: 'Rejected', opened: '2026-12-12' },
  { id: 'RMA-2036', order: '#10433', customer: 'Felix Bauer', product: 'Waffle Cotton Towel Set', reason: 'Arrived damp', amount: 45, status: 'Refunded', opened: '2026-12-10' },
];

/* ---------- Stock movements ---------- */
export type MoveType = 'Received' | 'Sold' | 'Adjusted' | 'Returned' | 'Transfer';
export interface Movement { id: string; date: string; sku: string; product: string; type: MoveType; qty: number; by: string; note: string; }
export const movements: Movement[] = [
  { id: 'mv1', date: '2026-12-21T09:20:00', sku: 'CER-1021', product: 'Speckled Stoneware Mug', type: 'Sold', qty: -3, by: 'Web order #10482', note: '' },
  { id: 'mv2', date: '2026-12-21T08:05:00', sku: 'TEX-2251', product: 'Waffle Cotton Towel Set', type: 'Received', qty: 120, by: 'Lucas Moreau', note: 'PO-318' },
  { id: 'mv3', date: '2026-12-20T17:40:00', sku: 'CER-1021', product: 'Speckled Stoneware Mug', type: 'Returned', qty: 1, by: 'Hana Sato', note: 'RMA-2041' },
  { id: 'mv4', date: '2026-12-20T15:10:00', sku: 'LGT-3310', product: 'Rattan Pendant Lamp', type: 'Adjusted', qty: -1, by: 'Lucas Moreau', note: 'Broken in storage' },
  { id: 'mv5', date: '2026-12-20T11:00:00', sku: 'KIT-4102', product: 'Olive Wood Board', type: 'Transfer', qty: -10, by: 'Mai Tran', note: 'To pop-up shop' },
  { id: 'mv6', date: '2026-12-19T18:48:00', sku: 'TEX-2208', product: 'Washed Linen Throw', type: 'Sold', qty: -2, by: 'Web order #10477', note: '' },
  { id: 'mv7', date: '2026-12-19T10:30:00', sku: 'KIT-4130', product: 'Enamel Pour-over Kettle', type: 'Received', qty: 24, by: 'Lucas Moreau', note: 'PO-316' },
  { id: 'mv8', date: '2026-12-18T16:44:00', sku: 'LGT-3344', product: 'Paper Lantern, Large', type: 'Sold', qty: -1, by: 'In-store #10473', note: '' },
  { id: 'mv9', date: '2026-12-18T09:15:00', sku: 'CER-1045', product: 'Hand-thrown Bud Vase', type: 'Adjusted', qty: -2, by: 'Mai Tran', note: 'Stock count' },
  { id: 'mv10', date: '2026-12-17T14:02:00', sku: 'DEC-5007', product: 'Travertine Candle Holder', type: 'Received', qty: 52, by: 'Lucas Moreau', note: 'PO-315' },
];

/* ---------- Suppliers & purchase orders ---------- */
export interface Supplier { id: string; name: string; contact: string; email: string; country: string; category: string; leadDays: number; rating: number; openPOs: number; }
export const suppliers: Supplier[] = [
  { id: 'sp1', name: 'Kiln & Co. Studio', contact: 'Ines Duarte', email: 'orders@kilnco.test', country: 'Portugal', category: 'Ceramics', leadDays: 21, rating: 4.8, openPOs: 1 },
  { id: 'sp2', name: 'Flax Mill Collective', contact: 'Rasa Vaitkus', email: 'rasa@flaxmill.test', country: 'Lithuania', category: 'Textiles', leadDays: 28, rating: 4.6, openPOs: 2 },
  { id: 'sp3', name: 'Bamboo Light Works', contact: 'Tran Minh', email: 'minh@bamboolight.test', country: 'Vietnam', category: 'Lighting', leadDays: 35, rating: 4.4, openPOs: 1 },
  { id: 'sp4', name: 'Olive Grove Crafts', contact: 'Nikos Pappas', email: 'nikos@olivegrove.test', country: 'Greece', category: 'Kitchen', leadDays: 18, rating: 4.9, openPOs: 0 },
  { id: 'sp5', name: 'Stone & Wick', contact: 'Selin Kaya', email: 'hello@stonewick.test', country: 'Türkiye', category: 'Decor', leadDays: 24, rating: 4.2, openPOs: 1 },
];
export type POStatus = 'Draft' | 'Sent' | 'Confirmed' | 'Partially received' | 'Received';
export interface PurchaseOrder { id: string; supplier: string; items: number; units: number; total: number; status: POStatus; ordered: string; eta: string; }
export const purchaseOrders: PurchaseOrder[] = [
  { id: 'PO-321', supplier: 'Bamboo Light Works', items: 2, units: 40, total: 2480, status: 'Draft', ordered: '2026-12-21', eta: '2027-01-25' },
  { id: 'PO-320', supplier: 'Flax Mill Collective', items: 3, units: 90, total: 3150, status: 'Sent', ordered: '2026-12-19', eta: '2027-01-16' },
  { id: 'PO-319', supplier: 'Kiln & Co. Studio', items: 4, units: 220, total: 2860, status: 'Confirmed', ordered: '2026-12-15', eta: '2027-01-05' },
  { id: 'PO-318', supplier: 'Flax Mill Collective', items: 1, units: 240, total: 4320, status: 'Partially received', ordered: '2026-11-24', eta: '2026-12-22' },
  { id: 'PO-317', supplier: 'Stone & Wick', items: 2, units: 60, total: 1140, status: 'Confirmed', ordered: '2026-12-10', eta: '2027-01-03' },
  { id: 'PO-316', supplier: 'Olive Grove Crafts', items: 2, units: 48, total: 1590, status: 'Received', ordered: '2026-12-01', eta: '2026-12-19' },
];

/* ---------- Team ---------- */
export const PERMISSIONS = ['View orders', 'Edit orders', 'Issue refunds', 'Edit products', 'Manage stock', 'View reports', 'Manage team', 'Billing'] as const;
export type Permission = (typeof PERMISSIONS)[number];
export const rolePermissions: Record<'Owner' | 'Manager' | 'Sales' | 'Warehouse' | 'Support', Permission[]> = {
  Owner: [...PERMISSIONS],
  Manager: ['View orders', 'Edit orders', 'Issue refunds', 'Edit products', 'Manage stock', 'View reports', 'Manage team'],
  Sales: ['View orders', 'Edit orders', 'View reports'],
  Warehouse: ['View orders', 'Manage stock'],
  Support: ['View orders', 'Edit orders', 'Issue refunds'],
};

export interface Invitation { id: string; email: string; role: 'Manager' | 'Sales' | 'Warehouse' | 'Support'; invitedBy: string; sent: string; expires: string; status: 'Pending' | 'Expired' | 'Accepted'; }
export const invitations: Invitation[] = [
  { id: 'i1', email: 'priya@linenclay.shop', role: 'Sales', invitedBy: 'Wren Ellis', sent: '2026-12-18', expires: '2026-12-25', status: 'Pending' },
  { id: 'i2', email: 'zoe@linenclay.shop', role: 'Support', invitedBy: 'Mai Tran', sent: '2026-12-20', expires: '2026-12-27', status: 'Pending' },
  { id: 'i3', email: 'tom.r@freelance.test', role: 'Warehouse', invitedBy: 'Wren Ellis', sent: '2026-12-01', expires: '2026-12-08', status: 'Expired' },
  { id: 'i4', email: 'hana@linenclay.shop', role: 'Support', invitedBy: 'Wren Ellis', sent: '2026-06-28', expires: '2026-07-05', status: 'Accepted' },
];

export type NoticeKind = 'order' | 'stock' | 'team' | 'billing' | 'review';
export interface Notice { id: string; kind: NoticeKind; title: string; body: string; at: string; read: boolean; }
export const notices: Notice[] = [
  { id: 'n1', kind: 'order', title: 'New order #10482', body: 'Nora Lindqvist · 3 items · $168.00', at: '2026-12-21T09:12:00', read: false },
  { id: 'n2', kind: 'stock', title: 'Hand-thrown Bud Vase is out of stock', body: 'Reorder point is 15. PO not yet created.', at: '2026-12-21T07:00:00', read: false },
  { id: 'n3', kind: 'team', title: 'Zoe Clarke was invited', body: 'Mai Tran invited zoe@linenclay.shop as Support.', at: '2026-12-20T11:20:00', read: false },
  { id: 'n4', kind: 'review', title: 'New 5★ review', body: '“The mug is even nicer in person.” — Linh P.', at: '2026-12-20T09:44:00', read: true },
  { id: 'n5', kind: 'billing', title: 'Invoice INV-0092 is overdue', body: 'Hearth Café · $1,240.00 · 6 days late', at: '2026-12-19T08:00:00', read: true },
  { id: 'n6', kind: 'order', title: 'Return requested RMA-2040', body: 'Omar Haddad · Washed Linen Throw', at: '2026-12-20T16:05:00', read: true },
  { id: 'n7', kind: 'stock', title: 'PO-316 received', body: 'Olive Grove Crafts · 48 units checked in', at: '2026-12-19T10:30:00', read: true },
];

/* ---------- Settings ---------- */
export const plan = { name: 'Growth', price: 49, cycle: 'month', renews: '2027-01-14', seats: { used: 8, total: 10 }, orders: { used: 1860, total: 5000 }, storage: { used: 6.2, total: 20 } };
export const paymentMethod = { brand: 'Visa', last4: '4242', exp: '08/28' };
export const billingHistory = [
  { id: 'B-2026-12', date: '2026-12-14', desc: 'Growth plan · Dec', amount: 49, status: 'Paid' as const },
  { id: 'B-2026-11', date: '2026-11-14', desc: 'Growth plan · Nov', amount: 49, status: 'Paid' as const },
  { id: 'B-2026-10b', date: '2026-10-22', desc: 'Extra seats ×2', amount: 18, status: 'Paid' as const },
  { id: 'B-2026-10', date: '2026-10-14', desc: 'Growth plan · Oct', amount: 49, status: 'Paid' as const },
  { id: 'B-2026-09', date: '2026-09-14', desc: 'Starter plan · Sep', amount: 19, status: 'Refunded' as const },
];

export interface Integration { id: string; name: string; desc: string; category: 'Payments' | 'Shipping' | 'Marketing' | 'Accounting' | 'Messaging'; connected: boolean; color: string; }
export const integrations: Integration[] = [
  { id: 'stripe', name: 'Payments', desc: 'Take card payments and payouts.', category: 'Payments', connected: true, color: '#6c63ff' },
  { id: 'ship', name: 'Shipping labels', desc: 'Buy and print labels for every carrier.', category: 'Shipping', connected: true, color: '#2a9d8f' },
  { id: 'mail', name: 'Email marketing', desc: 'Sync customers and send newsletters.', category: 'Marketing', connected: false, color: '#e9a23b' },
  { id: 'books', name: 'Accounting', desc: 'Push invoices and payouts to your ledger.', category: 'Accounting', connected: false, color: '#3a86ff' },
  { id: 'chat', name: 'Team chat', desc: 'Post new orders to a channel.', category: 'Messaging', connected: true, color: '#d6457a' },
  { id: 'sms', name: 'SMS updates', desc: 'Text customers when orders ship.', category: 'Messaging', connected: false, color: '#5c7cfa' },
];

export interface Session { id: string; device: string; location: string; lastSeen: string; current: boolean; }
export const sessions: Session[] = [
  { id: 'se1', device: 'Chrome on macOS', location: 'Da Nang, VN', lastSeen: '2026-12-21T09:40:00', current: true },
  { id: 'se2', device: 'Safari on iPhone', location: 'Da Nang, VN', lastSeen: '2026-12-20T22:10:00', current: false },
  { id: 'se3', device: 'Firefox on Windows', location: 'Hanoi, VN', lastSeen: '2026-12-12T14:02:00', current: false },
];
export const auditLog = [
  { id: 'a1', at: '2026-12-21T09:41:00', who: 'Wren Ellis', what: 'Signed in', where: 'Da Nang, VN' },
  { id: 'a2', at: '2026-12-20T11:20:00', who: 'Mai Tran', what: 'Invited zoe@linenclay.shop', where: 'Da Nang, VN' },
  { id: 'a3', at: '2026-12-19T16:02:00', who: 'Wren Ellis', what: 'Changed payout account', where: 'Da Nang, VN' },
  { id: 'a4', at: '2026-12-18T08:30:00', who: 'Diego Alvarez', what: 'Account suspended', where: '—' },
];
