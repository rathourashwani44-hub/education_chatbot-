// Small presentational pieces for the learning dashboard.

const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' });

export function timeAgo(iso) {
  if (!iso) return '';
  const seconds = (Date.now() - new Date(iso).getTime()) / 1000;
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} h ago`;
  const days = Math.floor(seconds / 86400);
  return days === 1 ? 'yesterday' : `${days} days ago`;
}

const WAVE = 'M0 44 C 30 30, 50 58, 80 40 S 140 22, 170 36 S 230 60, 260 40 S 320 18, 360 34 L 360 60 L 0 60 Z';

export function StatCard({ tone, icon, label, value, hint }) {
  return (
    <article className={`ld-stat ld-tone-${tone}`}>
      <div className="ld-stat-top">
        <span className="ld-stat-icon" aria-hidden="true"><i className={`bi ${icon}`} /></span>
        <span className="ld-stat-label">{label}</span>
      </div>
      <strong className="ld-stat-value">{value}</strong>
      <span className="ld-stat-hint">{hint}</span>
      <svg className="ld-wave" viewBox="0 0 360 60" preserveAspectRatio="none" aria-hidden="true">
        <path d={WAVE} />
      </svg>
    </article>
  );
}

export function Ring({ value, label, tone }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const v = Math.max(0, Math.min(100, Math.round(value || 0)));
  return (
    <div className="ld-ring">
      <div className="ld-ring-box" role="img" aria-label={`${label}: ${v}%`}>
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r={radius} className="ld-ring-track" />
          <circle
            cx="42"
            cy="42"
            r={radius}
            className={`ld-ring-fill ld-tone-${tone}`}
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - v / 100)}
            transform="rotate(-90 42 42)"
          />
        </svg>
        <span className="ld-ring-val">{v}%</span>
      </div>
      <span className="ld-ring-label">{label}</span>
    </div>
  );
}

/** Minutes studied per day as a line with an area fill. */
export function ActivityChart({ values, labels }) {
  const W = 640;
  const H = 240;
  const padL = 36;
  const padR = 12;
  const padT = 16;
  const padB = 30;
  const n = values.length;
  const niceMax = Math.max(60, Math.ceil(Math.max(0, ...values) / 30) * 30);
  const x = (i) => padL + (n <= 1 ? 0 : (i * (W - padL - padR)) / (n - 1));
  const y = (v) => padT + (H - padT - padB) * (1 - v / niceMax);
  const points = values.map((v, i) => [x(i), y(v)]);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = n ? `${line} L${x(n - 1)},${H - padB} L${x(0)},${H - padB} Z` : '';
  const labelEvery = Math.max(1, Math.ceil(n / 6));
  const ticks = [0, niceMax / 2, niceMax];
  const nothingYet = values.every((v) => v === 0);

  return (
    <div className="ld-chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="ld-chart" role="img" aria-label="Minutes studied per day">
        <defs>
          <linearGradient id="ld-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--gec-accent)', stopOpacity: 0.35 }} />
            <stop offset="1" style={{ stopColor: 'var(--gec-accent)', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W - padR} y1={y(t)} y2={y(t)} className="ld-grid" />
            <text x={padL - 8} y={y(t) + 4} className="ld-axis" textAnchor="end">{Math.round(t)}</text>
          </g>
        ))}
        {n > 0 && <path d={area} fill="url(#ld-area)" />}
        {n > 0 && <path d={line} className="ld-line" />}
        {points.map((p, i) =>
          values[i] > 0 ? (
            <circle key={labels[i]} cx={p[0]} cy={p[1]} r="3.5" className="ld-dot">
              <title>{`${fmtDate(labels[i])}: ${values[i]} min`}</title>
            </circle>
          ) : null
        )}
        {labels.map((l, i) =>
          i % labelEvery === 0 ? (
            <text key={l} x={x(i)} y={H - 8} className="ld-axis" textAnchor="middle">{fmtDate(l)}</text>
          ) : null
        )}
      </svg>
      {nothingYet && <p className="ld-chart-note">No study time recorded in this period yet.</p>}
    </div>
  );
}

export function ProgressBar({ percent }) {
  const v = Math.max(0, Math.min(100, percent || 0));
  return (
    <div className="ld-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}>
      <span style={{ width: `${v}%` }} />
    </div>
  );
}
