import type { DimensionScore } from '@/lib/types';

export function ScoreBar({ label, score, maxScore = 100, color }: { label: string; score: number; maxScore?: number; color?: string }) {
  const pct = Math.round((score / maxScore) * 100);
  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-ink-700">{label}</span>
        <span className="font-semibold text-ink-900">{pct}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%`, backgroundColor: color ?? '#176ff5' }}
        />
      </div>
    </div>
  );
}

export function ScoreRing({ score, size = 120, label }: { score: number; size?: number; label?: string }) {
  const radius = (size - 14) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#eceef2" strokeWidth="10" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ringGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2f8eff" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-bold text-ink-900">{score}</span>
        {label && <span className="text-xs font-medium text-ink-500">{label}</span>}
      </div>
    </div>
  );
}

export function DimensionChart({ dimensions }: { dimensions: DimensionScore[] }) {
  const maxVal = 100;
  const barWidth = 28;
  const gap = 16;
  const chartHeight = 220;
  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-end justify-center gap-4" style={{ height: chartHeight, minWidth: dimensions.length * (barWidth + gap) }}>
        {dimensions.map((d, i) => {
          const h = (d.score / maxVal) * (chartHeight - 40);
          return (
            <div key={d.dimension} className="flex flex-col items-center" style={{ width: barWidth }}>
              <span className="mb-2 text-xs font-semibold text-ink-700">{d.score}</span>
              <div
                className="origin-bottom rounded-t-lg bg-gradient-to-t from-primary-600 to-secondary-400 transition-all duration-700 ease-out"
                style={{ height: h, width: barWidth, animationDelay: `${i * 80}ms` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex justify-center gap-4">
        {dimensions.map((d) => (
          <div key={d.dimension} className="w-7 text-center">
            <span className="text-[10px] font-medium leading-tight text-ink-500">{d.label.split(' ')[0]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RadarChart({ dimensions }: { dimensions: DimensionScore[] }) {
  const size = 300;
  const center = size / 2;
  const maxRadius = 110;
  const angleStep = (2 * Math.PI) / dimensions.length;

  const points = dimensions.map((d, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (d.score / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
      labelX: center + (maxRadius + 20) * Math.cos(angle),
      labelY: center + (maxRadius + 20) * Math.sin(angle),
      label: d.label,
      score: d.score,
    };
  });

  const polygon = points.map((p) => `${p.x},${p.y}`).join(' ');
  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <div className="flex justify-center">
      <svg width={size + 80} height={size + 40} className="max-w-full">
        {gridLevels.map((level) => {
          const r = level * maxRadius;
          const gridPoints = dimensions.map((_, i) => {
            const angle = i * angleStep - Math.PI / 2;
            return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
          }).join(' ');
          return <polygon key={level} points={gridPoints} fill="none" stroke="#eceef2" strokeWidth="1" />;
        })}
        {dimensions.map((_, i) => {
          const angle = i * angleStep - Math.PI / 2;
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={center + maxRadius * Math.cos(angle)}
              y2={center + maxRadius * Math.sin(angle)}
              stroke="#eceef2"
              strokeWidth="1"
            />
          );
        })}
        <polygon points={polygon} fill="rgba(47,142,255,0.15)" stroke="#2f8eff" strokeWidth="2" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill="#176ff5" />
        ))}
        {points.map((p, i) => (
          <text
            key={`l${i}`}
            x={p.labelX}
            y={p.labelY}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-ink-500 text-[9px] font-medium"
          >
            {p.label.split(' ')[0]}
          </text>
        ))}
      </svg>
    </div>
  );
}
