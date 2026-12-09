/**
 * رسوم SVG صغيرة خفيفة (بدون مكتبة): أعمدة ودائرة توزيع.
 * نستعملها للقوائم المالية وتوزيع المحفظة.
 */
export function BarsChart({
  data,
  color = "#d4a53a",
  height = 160,
}: {
  data: { label: string; value: number }[];
  color?: string;
  height?: number;
}) {
  const max = Math.max(...data.map((d) => Math.abs(d.value)), 1);
  const barW = 100 / (data.length * 1.6);
  const gap = barW * 0.6;

  return (
    <svg width="100%" height={height} viewBox="0 0 100 60" preserveAspectRatio="none" role="img">
      {data.map((d, i) => {
        const h = (Math.abs(d.value) / max) * 44;
        const x = gap / 2 + i * (barW + gap);
        return (
          <g key={i}>
            <rect
              x={x}
              y={50 - h}
              width={barW}
              height={h}
              rx={1}
              fill={color}
              opacity={0.35 + (i / data.length) * 0.6}
            />
          </g>
        );
      })}
    </svg>
  );
}

/** تسميات أسفل الأعمدة (منفصلة حتى تبقى نصوصاً واضحة لا ممطوطة). */
export function BarsLegend({
  data,
  format = (v) => String(v),
}: {
  data: { label: string; value: number }[];
  format?: (v: number) => string;
}) {
  return (
    <div className="mt-2 grid grid-cols-4 gap-1 text-center">
      {data.map((d, i) => (
        <div key={i}>
          <p className="num text-xs font-bold">{format(d.value)}</p>
          <p className="num text-[10px] text-muted">{d.label}</p>
        </div>
      ))}
    </div>
  );
}

/** دائرة توزيع (donut) بسيطة. */
export function Donut({
  slices,
  size = 180,
}: {
  slices: { label: string; value: number; color: string }[];
  size?: number;
}) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg width={size} height={size} viewBox="0 0 180 180" className="shrink-0">
        <g transform="rotate(-90 90 90)">
          {slices.map((s, i) => {
            const frac = s.value / total;
            const len = frac * c;
            const circle = (
              <circle
                key={i}
                cx="90"
                cy="90"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="22"
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return circle;
          })}
        </g>
      </svg>
      <ul className="grid gap-2 text-sm">
        {slices.map((s, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} />
            <span className="flex-1">{s.label}</span>
            <span className="num text-muted">{Math.round((s.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
