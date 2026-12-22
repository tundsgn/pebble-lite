import { useMemo, useState } from 'react';
import { AlertTriangle, Box, DollarSign, Plus, Search, TrendingUp } from 'lucide-react';
import { Badge, Button, Input, PageHeader, Pagination, Progress, Select, StatCard, Table, usePageSlice, type Column } from '@/ui';
import { products, type Product } from '@/data/products';
import { fmtMoney } from '@/lib/format';
import { productStatusTone } from './tones';

const CATS = ['Ceramics', 'Textiles', 'Lighting', 'Kitchen', 'Decor'] as const;

export default function ProductsPage() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string>('all');
  const [page, setPage] = useState(1);
  const size = 6;
  const filtered = useMemo(() => {
    const t = q.toLowerCase();
    return products.filter((p) => (cat === 'all' || p.category === cat) && `${p.name} ${p.sku}`.toLowerCase().includes(t));
  }, [q, cat]);
  const low = products.filter((p) => p.stock <= p.reorderAt).length;
  const value = products.reduce((s, p) => s + p.price * p.stock, 0);

  const columns: Column<Product>[] = [
    { key: 'name', header: 'Product', render: (p) => <div><div className="pg-strong">{p.name}</div><div className="pg-muted">{p.sku}</div></div> },
    { key: 'cat', header: 'Category', render: (p) => <Badge>{p.category}</Badge> },
    { key: 'price', header: 'Price', align: 'right', render: (p) => <span className="pg-strong">{fmtMoney(p.price)}</span> },
    {
      key: 'stock', header: 'Stock', width: 170,
      render: (p) => (
        <div style={{ display: 'grid', gap: 4 }}>
          <span className={p.stock <= p.reorderAt ? 'pg-strong' : ''} style={p.stock <= p.reorderAt ? { color: 'var(--pb-danger)' } : undefined}>
            {p.stock === 0 ? 'Out of stock' : `${p.stock} units`}
          </span>
          <Progress label={`${p.name} stock level`} value={(p.stock / 250) * 100} color={p.stock <= p.reorderAt ? 'var(--pb-danger)' : undefined} />
        </div>
      ),
    },
    { key: 'sold', header: 'Sold (30d)', align: 'right', render: (p) => p.sold30d },
    { key: 'status', header: 'Status', render: (p) => <Badge tone={productStatusTone[p.status]} dot>{p.status}</Badge> },
  ];

  return (
    <div className="pg-stack">
      <PageHeader title="Products" description="Your catalogue, prices and stock at a glance." actions={<Button variant="primary" icon={<Plus size={16} />}>New product</Button>} />
      <div className="pg-grid-3">
        <StatCard label="Products" value={products.length} hint={`${products.filter((p) => p.status === 'Active').length} live`} icon={<Box size={16} />} />
        <StatCard label="Low stock" value={low} hint="At or below reorder point" icon={<AlertTriangle size={16} />} />
        <StatCard label="Stock value" value={fmtMoney(value)} trend={6.2} hint="vs last month" icon={<DollarSign size={16} />} />
      </div>
      <div className="pg-toolbar">
        <Input aria-label="Search products" icon={<Search size={16} />} placeholder="Search name or SKU" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <Select label="Category" value={cat} onChange={(v) => { setCat(v); setPage(1); }} options={[{ value: 'all', label: 'All' }, ...CATS.map((c) => ({ value: c, label: c }))]} />
        <Button icon={<TrendingUp size={16} />}>Best sellers</Button>
      </div>
      <Table caption="Products" columns={columns} rows={usePageSlice(filtered, page, size)} rowKey={(p) => p.id} footer={<Pagination page={page} pageSize={size} total={filtered.length} onPageChange={setPage} />} />
    </div>
  );
}
