import { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { Badge, Button, Input, PageHeader, Pagination, PersonCell, Segmented, Table, usePageSlice, type Column } from '@/ui';
import { orders, type Order, type OrderStatus } from '@/data/orders';
import { fmtDateTime, fmtMoney } from '@/lib/format';
import { orderStatusTone } from './tones';

type Filter = 'all' | OrderStatus;

export default function OrdersPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const size = 8;
  const filtered = useMemo(
    () => orders.filter((o) => (filter === 'all' || o.status === filter) && `${o.id} ${o.customer} ${o.email}`.toLowerCase().includes(q.toLowerCase())),
    [filter, q],
  );
  const columns: Column<Order>[] = [
    { key: 'id', header: 'Order', render: (o) => <span className="pg-strong">{o.id}</span> },
    { key: 'customer', header: 'Customer', render: (o) => <PersonCell name={o.customer} meta={o.email} size={28} /> },
    { key: 'date', header: 'Placed', render: (o) => fmtDateTime(o.date) },
    { key: 'channel', header: 'Channel', render: (o) => o.channel },
    { key: 'items', header: 'Items', align: 'center', render: (o) => o.items },
    { key: 'status', header: 'Status', render: (o) => <Badge tone={orderStatusTone[o.status]} dot>{o.status}</Badge> },
    { key: 'total', header: 'Total', align: 'right', render: (o) => <span className="pg-strong">{fmtMoney(o.total)}</span> },
  ];
  return (
    <div className="pg-stack">
      <PageHeader title="Orders" description="Everything customers bought, newest first." actions={<Button icon={<Download size={16} />}>Export CSV</Button>} />
      <div className="pg-toolbar">
        <Input aria-label="Search orders" icon={<Search size={16} />} placeholder="Search order, customer or email" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <Segmented<Filter>
          label="Order status"
          value={filter}
          onChange={(v) => { setFilter(v); setPage(1); }}
          options={[{ value: 'all', label: 'All' }, { value: 'Paid', label: 'Paid' }, { value: 'Processing', label: 'Processing' }, { value: 'Shipped', label: 'Shipped' }, { value: 'Refunded', label: 'Refunded' }]}
        />
      </div>
      <Table caption="Orders" columns={columns} rows={usePageSlice(filtered, page, size)} rowKey={(o) => o.id} footer={<Pagination page={page} pageSize={size} total={filtered.length} onPageChange={setPage} />} />
    </div>
  );
}
