interface RadarProps {
  values: { label: string; value: number }[];
  secondaryValues?: { label: string; value: number }[];
}

export function RadarChart({ values, secondaryValues }: RadarProps) {
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 88;
  const count = values.length;

  const getPoint = (idx: number, pct: number) => {
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    const r = (pct / 100) * radius;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const toPolygon = (arr: { value: number }[]) =>
    arr.map((item, i) => getPoint(i, item.value).join(',')).join(' ');

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto h-64 w-64 select-none">
      {[25, 50, 75, 100].map((ring) => (
        <polygon
          key={ring}
          points={values.map((_, i) => getPoint(i, ring).join(',')).join(' ')}
          fill="none"
          stroke={ring === 50 ? '#A8A29E' : '#E7E5E4'}
          strokeWidth={ring === 50 ? '1.25' : '1'}
          strokeDasharray={ring === 50 ? '3 3' : undefined}
        />
      ))}

      {values.map((_, i) => {
        const [x, y] = getPoint(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#E7E5E4" />;
      })}

      <polygon
        points={toPolygon(values)}
        fill="rgba(15, 118, 110, 0.18)"
        stroke="#0F766E"
        strokeWidth="2"
      />

      {secondaryValues && (
        <polygon
          points={toPolygon(secondaryValues)}
          fill="rgba(180, 83, 9, 0.16)"
          stroke="#B45309"
          strokeWidth="2"
        />
      )}

      {values.map((item, i) => {
        const [x, y] = getPoint(i, 118);
        return (
          <text
            key={item.label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-stone-700 text-[10px] font-semibold"
          >
            {item.label}
          </text>
        );
      })}
    </svg>
  );
}
