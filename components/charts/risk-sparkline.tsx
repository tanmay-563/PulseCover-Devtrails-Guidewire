import { cn } from "@/lib/utils";

export function RiskSparkline({
  values,
  className
}: {
  values: number[];
  className?: string;
}) {
  const width = 320;
  const height = 120;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = Math.max(max - min, 1);

  const points = values.map((value, index) => {
    const x = (index / Math.max(values.length - 1, 1)) * width;
    const y = height - ((value - min) / range) * height;
    return `${x},${y}`;
  });

  return (
    <div className={cn("overflow-hidden rounded-[24px] border border-border bg-white/50 p-4 dark:bg-white/5", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-28 w-full">
        <defs>
          <linearGradient id="sparkline-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.45)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </linearGradient>
          <linearGradient id="sparkline-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path d={`M0,${height} ${points.map((point) => `L${point}`).join(" ")} L${width},${height} Z`} fill="url(#sparkline-fill)" />
        <polyline fill="none" stroke="url(#sparkline-line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" points={points.join(" ")} />
      </svg>
    </div>
  );
}
