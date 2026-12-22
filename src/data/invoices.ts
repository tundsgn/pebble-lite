export type InvoiceStatus = 'Paid' | 'Due' | 'Overdue' | 'Draft';
export interface Invoice { id: string; customer: string; issued: string; due: string; amount: number; status: InvoiceStatus; }

export const invoices: Invoice[] = [
  { id: 'INV-2026-118', customer: 'Clara Weiss', issued: '2026-12-19', due: '2027-01-02', amount: 341, status: 'Due' },
  { id: 'INV-2026-117', customer: 'Kenji Watanabe', issued: '2026-12-18', due: '2027-01-01', amount: 402, status: 'Paid' },
  { id: 'INV-2026-116', customer: 'Nora Lindqvist', issued: '2026-12-15', due: '2026-12-29', amount: 168, status: 'Paid' },
  { id: 'INV-2026-115', customer: 'Omar Haddad', issued: '2026-12-01', due: '2026-12-15', amount: 117, status: 'Overdue' },
  { id: 'INV-2026-114', customer: 'Linh Pham', issued: '2026-11-28', due: '2026-12-12', amount: 212, status: 'Paid' },
  { id: 'INV-2026-113', customer: 'Studio Fern (wholesale)', issued: '2026-11-20', due: '2026-12-20', amount: 2480, status: 'Overdue' },
  { id: 'INV-2026-112', customer: 'Bea Santos', issued: '2026-11-18', due: '2026-12-02', amount: 89, status: 'Paid' },
  { id: 'INV-2026-119', customer: 'Corner Café (wholesale)', issued: '2026-12-21', due: '2027-01-20', amount: 1320, status: 'Draft' },
];
