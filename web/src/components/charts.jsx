// Small hand-drawn SVG charts for the carer dashboard.
export function TrendChart({ series, baseline, spread, alertDay }) {
  if (series.length < 2) return <p className="muted">Charts appear after a few days of play.</p>;
  const W = 1040, H = 300, L = 60, R = 16, T = 18, B = 34;
  const ys = series.map((d) => d.score);
  const lo = Math.min(...ys, baseline != null ? baseline - 2.5 * spread : Infinity) - 0.2;
  const hi = Math.max(...ys, baseline != null ? baseline + 2 * spread : -Infinity) + 0.2;
  const t0 = Date.parse(series[0].day), t1 = Date.parse(series.at(-1).day);
  const X = (day) => L + ((Date.parse(day) - t0) / Math.max(1, t1 - t0)) * (W - L - R);
  const Y = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  // 7-day rolling mean for the line; dots for single days
  const roll = series.map((d, i) => { const w = series.slice(Math.max(0, i - 6), i + 1); return { day: d.day, v: w.reduce((a, x) => a + x.score, 0) / w.length }; });
  const path = roll.map((d, i) => `${i ? 'L' : 'M'}${X(d.day).toFixed(1)},${Y(d.v).toFixed(1)}`).join('');
  const months = [];
  for (let d = new Date(series[0].day); d <= new Date(series.at(-1).day); d.setDate(d.getDate() + 1)) if (d.getDate() === 1) months.push(new Date(d));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Daily game score with the personal normal range">
      {baseline != null && (
        <g>
          <rect x={L} y={Y(baseline + spread)} width={W - L - R} height={Y(baseline - spread) - Y(baseline + spread)} className="band" />
          <line x1={L} x2={W - R} y1={Y(baseline)} y2={Y(baseline)} className="base" />
          <text x={W - R} y={Y(baseline + spread) - 6} textAnchor="end" className="axis">usual range</text>
        </g>
      )}
      {series.map((d) => <circle key={d.day} cx={X(d.day)} cy={Y(d.score)} r="3" className="dot" />)}
      <path d={path} className="line" fill="none" />
      {alertDay && (
        <g>
          <line x1={X(alertDay)} x2={X(alertDay)} y1={T} y2={H - B} className="alert-line" />
          <text x={X(alertDay) - 6} y={T + 12} textAnchor="end" className="axis alert-text">lasting drop noticed</text>
        </g>
      )}
      {months.map((m) => {
        const k = m.toISOString().slice(0, 10);
        return <text key={k} x={X(k)} y={H - 12} textAnchor="middle" className="axis">{m.toLocaleDateString('en-IN', { month: 'short' })}</text>;
      })}
      <text x={L - 8} y={Y(hi - 0.2) + 4} textAnchor="end" className="axis">higher</text>
      <text x={L - 8} y={Y(lo + 0.2) + 4} textAnchor="end" className="axis">lower</text>
    </svg>
  );
}

export function Meter({ value, label }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="meter" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(v * 100)} aria-label={label}>
      <i style={{ width: `${v * 100}%` }} className={v >= 1 ? 'full' : v >= 0.6 ? 'mid' : ''} />
    </div>
  );
}
