import { useMemo, useState } from 'react';
import { Download, Search, Star, UserPlus, Users } from 'lucide-react';
import { Badge, Button, Input, PageHeader, Pagination, PersonCell, Segmented, StatCard, Table, usePageSlice, type Column } from '@/ui';
import { customers, type Customer, type Segment } from '@/data/customers';
import { fmtDate, fmtMoney } from '@/lib/format';
import { segmentTone } from './tones';

export default function CustomersPage() {
  const [seg, setSeg] = useState<'all' | Segment>('all');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const size = 8;
  const filtered = useMemo(
    () => customers.filter((c) => (seg === 'all' || c.segment === seg) && `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q.toLowerCase())),
    [seg, q],
  );
  const cols: Column<Customer>[] = [
    { key: 'n', header: 'Customer', render: (c) => <PersonCell name={c.name} meta={c.email} size={28} /> },
    { key: 'city', header: 'City', render: (c) => c.city },
    { key: 'seg', header: 'Segment', render: (c) => <Badge tone={segmentTone[c.segment]}>{c.segment}</Badge> },
    { key: 'o', header: 'Orders', align: 'right', render: (c) => c.orders },
    { key: 's', header: 'Spent', align: 'right', render: (c) => <span className="pg-strong">{fmtMoney(c.spent)}</span> },
    { key: 'l', header: 'Last order', render: (c) => fmtDate(c.lastOrder) },
    { key: 'm', header: 'Marketing', render: (c) => (c.marketing ? <Badge tone="green" dot>Subscribed</Badge> : <span className="pg-muted">No</span>) },
  ];
  return (
    <div className="pg-stack">
      <PageHeader title="Customers" description="People who bought from your shop." actions={<><Button icon={<Download size={16} />}>Export</Button><Button variant="primary" icon={<UserPlus size={16} />}>Add customer</Button></>} />
      <div className="pg-grid-3">
        <StatCard label="Customers" value={customers.length} trend={9.5} hint="this month" icon={<Users size={16} />} />
        <StatCard label="VIP" value={customers.filter((c) => c.segment === 'VIP').length} hint="spent over $1,500" icon={<Star size={16} />} />
        <StatCard label="Avg. lifetime value" value={fmtMoney(customers.reduce((s, c) => s + c.spent, 0) / customers.length)} hint="all customers" />
      </div>
      <div className="pg-toolbar">
        <Input aria-label="Search customers" icon={<Search size={16} />} placeholder="Search name, email or city" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <Segmented label="Segment" value={seg} onChange={(v) => { setSeg(v); setPage(1); }} options={[{ value: 'all', label: 'All' }, { value: 'New', label: 'New' }, { value: 'Returning', label: 'Returning' }, { value: 'VIP', label: 'VIP' }]} />
      </div>
      <Table caption="Customers" columns={cols} rows={usePageSlice(filtered, page, size)} rowKey={(c) => c.id} footer={<Pagination page={page} pageSize={size} total={filtered.length} onPageChange={setPage} />} />
    </div>
  );
}
