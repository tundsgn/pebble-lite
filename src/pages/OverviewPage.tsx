import { ArrowUpRight, DollarSign, Repeat, ShoppingBag, Wallet } from 'lucide-react';
import { BarChart, Badge, Button, Card, Donut, PageHeader, PersonCell, Progress, Segmented, StatCard, Table, type Column } from '@/ui';
import { orders, revenue14d, type Order } from '@/data/orders';
import { products } from '@/data/products';
import { fmtMoney } from '@/lib/format';
import { orderStatusTone } from './tones';
import { useState } from 'react';

export default function OverviewPage() {
  const [range, setRange] = useState<'7' | '14' | '30'>('14');
  const total = revenue14d.reduce((a, b) => a + b, 0);
  const series = range === '7' ? revenue14d.slice(-7) : revenue14d;
  const channels = (['Web', 'Marketplace', 'In-store'] as const)
    .map((c) => ({ label: c, value: orders.filter((o) => o.channel === c && o.status !== 'Cancelled' && o.status !== 'Refunded').reduce((a, o) => a + o.total, 0) }))
    .sort((a, b) => b.value - a.value);
  const top = [...products].sort((a, b) => b.sold30d - a.sold30d).slice(0, 4);
  const cols: Column<Order>[] = [
    { key: 'c', header: 'Customer', render: (o) => <PersonCell name={o.customer} meta={o.id} size={28} /> },
    { key: 's', header: 'Status', render: (o) => <Badge tone={orderStatusTone[o.status]} dot>{o.status}</Badge> },
    { key: 't', header: 'Total', align: 'right', render: (o) => <span className="pg-strong">{fmtMoney(o.total)}</span> },
  ];
  return (
    <div className="pg-stack">
      <PageHeader title="Good morning, Wren" description="Here’s how Linen & Clay is doing today." actions={<Button variant="primary" icon={<ArrowUpRight size={16} />}>View store</Button>} />
      <div className="pg-grid-4">
        <StatCard featured label="Revenue" value={fmtMoney(total)} trend={12.4} hint="last 14 days" icon={<DollarSign size={16} />} />
        <StatCard label="Orders" value="186" trend={8.1} hint="last 14 days" icon={<ShoppingBag size={16} />} />
        <StatCard label="Avg. order" value={fmtMoney(181.6)} trend={-2.3} hint="vs prior period" icon={<Wallet size={16} />} />
        <StatCard label="Returning" value="38%" trend={4.0} hint="of customers" icon={<Repeat size={16} />} />
      </div>
      <div className="pg-split">
        <Card elevation="soft" title="Revenue" subtitle="Daily, sample data" actions={<Segmented label="Chart range" value={range} onChange={setRange} options={[{ value: '7', label: '7d' }, { value: '14', label: '14d' }, { value: '30', label: '30d' }]} />}>
          <BarChart key={range} data={series} labels={series.map((_, i) => `Dec ${21 - series.length + i + 1}`)} label={`Revenue, last ${range === '7' ? 7 : 14} days`} format={fmtMoney} />
        </Card>
        <Card elevation="soft" title="Top products" subtitle="Units sold, 30 days">
          <div className="pg-list">
            {top.map((p) => (
              <div className="pg-list__item" key={p.id}>
                <div className="pg-list__line"><span className="pg-strong">{p.name}</span><span className="pg-muted">{p.sold30d}</span></div>
                <Progress label={`${p.name}: ${p.sold30d} sold`} value={(p.sold30d / top[0].sold30d) * 100} />
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="pg-split">
        <section aria-label="Recent orders">
          <Table caption="Recent orders" columns={cols} rows={orders.slice(0, 5)} rowKey={(o) => o.id} />
        </section>
        <Card elevation="soft" title="Sales by channel" subtitle="Share of revenue">
          <Donut label="Sales by channel" data={channels} format={fmtMoney} center={{ value: `${Math.round((channels[0].value / channels.reduce((a, c) => a + c.value, 0)) * 100)}%`, caption: channels[0].label }} />
        </Card>
      </div>
    </div>
  );
}
