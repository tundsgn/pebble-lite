import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

/** Glow colour first, then tints of the primary colour (black & white by default). */
export const CHART_COLORS = ['var(--pb-blob-ink)', 'var(--pb-primary)', 'color-mix(in srgb, var(--pb-primary) 50%, var(--pb-well))', 'color-mix(in srgb, var(--pb-primary) 24%, var(--pb-well))', 'var(--pb-outline)'];

export interface DonutSlice { label: string; value: number; color?: string }

/** Donut chart. Slices sweep in when the page opens (skipped with reduced motion). */
export function Donut({ data, label, center, size = 168, thickness = 24, format = (v: number) => String(v) }: {
  data: DonutSlice[]; label: string; center?: { value: string; caption: string }; size?: number; thickness?: number; format?: (v: number) => string;
}) {
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  let acc = 0;
  return (
    <div className="pb-donut">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(', ')}`}>
        <circle className="pb-donut__track" cx={size / 2} cy={size / 2} r={r} strokeWidth={thickness} />
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          {data.map((d, i) => {
            const frac = d.value / total;
            const start = acc / total;
            acc += d.value;
            return (
              <circle
                key={d.label}
                className="pb-donut__slice"
                cx={size / 2} cy={size / 2} r={r}
                pathLength={1}
                strokeWidth={thickness}
                stroke={d.color ?? CHART_COLORS[i % CHART_COLORS.length]}
                strokeDasharray={`${Math.max(0, frac - 0.006)} 1`}
                strokeDashoffset={-start}
                style={{ '--i': i } as CSSProperties}
              />
            );
          })}
        </g>
        {center && (
          <>
            <text className="pb-donut__value" x="50%" y="48%" textAnchor="middle" dominantBaseline="middle">{center.value}</text>
            <text className="pb-donut__cap" x="50%" y="62%" textAnchor="middle" dominantBaseline="middle">{center.caption}</text>
          </>
        )}
      </svg>
      <ul className="pb-legend">
        {data.map((d, i) => (
          <li key={d.label}>
            <span className="pb-legend__dot" style={{ background: d.color ?? CHART_COLORS[i % CHART_COLORS.length] }} aria-hidden />
            <span className="pb-legend__label">{d.label}</span>
            <span className="pb-legend__value">{format(d.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Draw at the real pixel width, so text, corners and strokes are never stretched. */
function useChartWidth(fallback = 640) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

const H = 208, PAD = 24;

function Grid({ w }: { w: number }) {
  return <>{[0.25, 0.5, 0.75].map((f) => <line key={f} className="pg-chart__grid" x1={PAD} x2={w - PAD} y1={H - PAD - (H - PAD * 2) * f} y2={H - PAD - (H - PAD * 2) * f} />)}</>;
}

/** Bar chart. Bars grow from the baseline one after another; the highest bar is highlighted. */
export function BarChart({ data, labels, label, format = (n: number) => n.toLocaleString('en-US') }: {
  data: number[]; labels?: string[]; label: string; format?: (n: number) => string;
}) {
  const [ref, w] = useChartWidth();
  const max = Math.max(...data) * 1.1;
  const bw = (w - PAD * 2) / data.length;
  const peak = data.indexOf(Math.max(...data));
  return (
    <div ref={ref} className="pg-chart-wrap">
      <svg className="pg-chart" width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={`${label}. Highest ${format(data[peak])}${labels ? ` on ${labels[peak]}` : ''}.`}>
        <Grid w={w} />
        {data.map((v, i) => {
          const bh = ((H - PAD * 2) * v) / max;
          return (
            <g key={i}>
              <rect className={i === peak ? 'pg-chart__bar pg-chart__bar--hi' : 'pg-chart__bar'} x={PAD + i * bw + bw * 0.2} y={H - PAD - bh} width={bw * 0.6} height={bh} rx={Math.min(8, bw * 0.3)} style={{ animationDelay: `${i * 32}ms` }}>
                <title>{`${labels?.[i] ?? ''} ${format(v)}`.trim()}</title>
              </rect>
              {labels && i % 2 === 0 && <text className="pg-chart__label" x={PAD + i * bw + bw / 2} y={H - 4} textAnchor="middle">{labels[i]}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Line + area chart. The line draws itself when the page opens. */
export function LineChart({ data, labels, label, format = (n: number) => n.toLocaleString('en-US') }: {
  data: number[]; labels?: string[]; label: string; format?: (n: number) => string;
}) {
  const [ref, w] = useChartWidth();
  const max = Math.max(...data) * 1.1, min = Math.min(...data) * 0.8;
  const x = (i: number) => PAD + (i * (w - PAD * 2)) / Math.max(1, data.length - 1);
  const y = (v: number) => H - PAD - ((v - min) / (max - min || 1)) * (H - PAD * 2);
  const pts = data.map((v, i) => [x(i), y(v)] as const);
  // Smooth curve through the points (Catmull-Rom → cubic Bézier).
  const d = pts.reduce((acc, [px, py], i) => {
    if (i === 0) return `M${px},${py}`;
    const [x0, y0] = pts[i - 2] ?? pts[i - 1];
    const [x1, y1] = pts[i - 1];
    const [x3, y3] = pts[i + 1] ?? [px, py];
    return `${acc} C${x1 + (px - x0) / 6},${y1 + (py - y0) / 6} ${px - (x3 - x1) / 6},${py - (y3 - y1) / 6} ${px},${py}`;
  }, '');
  const peak = data.indexOf(Math.max(...data));
  const step = (w - PAD * 2) / Math.max(1, data.length - 1);
  return (
    <div ref={ref} className="pg-chart-wrap">
      <svg className="pg-chart pb-line" width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={`${label}. Peak ${format(data[peak])}${labels ? ` on ${labels[peak]}` : ''}.`}>
        <Grid w={w} />
        <path className="pb-line__area" d={`${d} L${x(data.length - 1)},${H - PAD} L${x(0)},${H - PAD} Z`} />
        <path className="pb-line__path" d={d} pathLength={1} />
        <line className="pb-line__peak" x1={pts[peak][0]} x2={pts[peak][0]} y1={pts[peak][1]} y2={H - PAD} />
        <circle className="pb-line__dot" cx={pts[peak][0]} cy={pts[peak][1]} r={4} />
        {pts.map(([px], i) => (
          <rect key={i} className="pb-line__hit" x={px - step / 2} y={PAD} width={step} height={H - PAD * 2}>
            <title>{`${labels?.[i] ?? ''} ${format(data[i])}`.trim()}</title>
          </rect>
        ))}
        {labels?.map((l, i) => i % 2 === 0 && <text key={l} className="pg-chart__label" x={x(i)} y={H - 4} textAnchor="middle">{l}</text>)}
      </svg>
    </div>
  );
}
