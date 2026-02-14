"use client";

interface RadarChartProps {
  scores: {
    friendly: number;
    formal: number;
    humor: number;
    energy: number;
    sensitivity: number;
    uniqueness: number;
  };
}

const LABELS = [
  { key: "friendly", label: "친근함" },
  { key: "formal", label: "격식" },
  { key: "humor", label: "유머" },
  { key: "energy", label: "에너지" },
  { key: "sensitivity", label: "섬세함" },
  { key: "uniqueness", label: "독특함" },
] as const;

export default function RadarChart({ scores }: RadarChartProps) {
  const cx = 150;
  const cy = 150;
  const maxR = 100;
  const levels = 5;
  const angleStep = (2 * Math.PI) / LABELS.length;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const getLabelPoint = (index: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = maxR + 28;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  // Build polygon path
  const dataPoints = LABELS.map((item, i) => {
    const value = scores[item.key];
    return getPoint(i, value);
  });
  const polygonPath = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="flex justify-center">
      <svg viewBox="0 0 300 300" className="w-full max-w-[280px]">
        {/* Grid levels */}
        {Array.from({ length: levels }, (_, level) => {
          const r = (maxR / levels) * (level + 1);
          const points = LABELS.map((_, i) => {
            const angle = angleStep * i - Math.PI / 2;
            return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
          }).join(" ");
          return (
            <polygon
              key={level}
              points={points}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth={level === levels - 1 ? 1.5 : 0.8}
              opacity={0.6}
            />
          );
        })}

        {/* Axis lines */}
        {LABELS.map((_, i) => {
          const p = getPoint(i, 100);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke="#E5E7EB"
              strokeWidth={0.8}
              opacity={0.6}
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={polygonPath}
          fill="url(#radarGradient)"
          stroke="#8B5CF6"
          strokeWidth={2}
          opacity={0.8}
        />

        {/* Data points */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={4}
            fill="#8B5CF6"
            stroke="white"
            strokeWidth={2}
          />
        ))}

        {/* Labels */}
        {LABELS.map((item, i) => {
          const p = getLabelPoint(i);
          const value = scores[item.key];
          return (
            <text
              key={item.key}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="central"
              className="text-xs font-medium"
              fill="#4B5563"
            >
              <tspan x={p.x} dy="-0.4em">
                {item.label}
              </tspan>
              <tspan
                x={p.x}
                dy="1.2em"
                className="text-[10px]"
                fill="#8B5CF6"
                fontWeight="bold"
              >
                {value}
              </tspan>
            </text>
          );
        })}

        {/* Gradient definition */}
        <defs>
          <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEE500" stopOpacity={0.3} />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#EC4899" stopOpacity={0.3} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
