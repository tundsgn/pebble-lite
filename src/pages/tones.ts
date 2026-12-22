import type { BadgeTone } from '@/ui';
import type { MemberStatus, Role } from '@/data/team';
import type { OrderStatus } from '@/data/orders';
import type { ProductStatus } from '@/data/products';

export const roleTone: Record<Role, BadgeTone> = { Owner: 'neutral', Manager: 'violet', Sales: 'blue', Warehouse: 'teal', Support: 'amber' };
export const memberStatusTone: Record<MemberStatus, BadgeTone> = { Active: 'green', Pending: 'amber', Suspended: 'red' };
export const orderStatusTone: Record<OrderStatus, BadgeTone> = { Paid: 'blue', Processing: 'amber', Shipped: 'green', Refunded: 'violet', Cancelled: 'red' };
export const productStatusTone: Record<ProductStatus, BadgeTone> = { Active: 'green', Draft: 'amber', Archived: 'neutral' };
import type { Segment } from '@/data/customers';
import type { InvoiceStatus } from '@/data/invoices';
import type { EventKind } from '@/data/events';
export const segmentTone: Record<Segment, BadgeTone> = { New: 'blue', Returning: 'teal', VIP: 'violet' };
export const invoiceTone: Record<InvoiceStatus, BadgeTone> = { Paid: 'green', Due: 'amber', Overdue: 'red', Draft: 'neutral' };
export const eventTone: Record<EventKind, BadgeTone> = { launch: 'violet', restock: 'teal', meeting: 'blue', promo: 'amber' };
