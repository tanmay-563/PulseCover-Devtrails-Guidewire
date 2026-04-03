import { Badge } from "@/components/ui";
import type { AdminOverview } from "@/lib/types";
import { formatTriggerLabel } from "@/lib/utils";

function riskTone(score: number) {
  if (score >= 82) {
    return "from-rose-400 to-orange-400";
  }

  if (score >= 68) {
    return "from-amber-300 to-orange-400";
  }

  return "from-emerald-300 to-cyan-400";
}

export function LiveRiskMap({ zones }: { zones: AdminOverview["zones"] }) {
  const connectors = [
    [zones[0], zones[1]],
    [zones[0], zones[3]],
    [zones[3], zones[4]],
    [zones[0], zones[2]]
  ].filter((pair) => pair[0] && pair[1]);

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-border bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.14),transparent_34%),radial-gradient(circle_at_bottom,rgba(139,92,246,0.18),transparent_34%)] p-6">
      <div className="absolute inset-0 bg-hero-grid bg-[size:56px_56px] opacity-10" />
      <div className="relative h-[380px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full opacity-60">
          {connectors.map(([from, to]) => (
            <line
              key={`${from.zone.id}-${to.zone.id}`}
              x1={from.zone.coordinates.x}
              y1={from.zone.coordinates.y}
              x2={to.zone.coordinates.x}
              y2={to.zone.coordinates.y}
              stroke="rgba(148,163,184,0.28)"
              strokeWidth="0.8"
              strokeDasharray="3 4"
            />
          ))}
        </svg>

        {zones.map((item) => (
          <div
            key={item.zone.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${item.zone.coordinates.x}%`, top: `${item.zone.coordinates.y}%` }}
          >
            <div className="animate-pulse-glow">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${riskTone(item.score)} shadow-lg shadow-cyan-400/20`}
              />
            </div>
            <div className="mt-3 min-w-[180px] rounded-2xl border border-white/10 bg-slate-950/75 p-4 text-white shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{item.zone.city}</p>
                <Badge tone={item.score >= 82 ? "red" : item.score >= 68 ? "amber" : "green"} className="tracking-[0.18em]">
                  {item.score}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-slate-300">{item.zone.locality}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.activeTriggers.length === 0 ? (
                  <span className="text-xs text-slate-400">No live trigger</span>
                ) : (
                  item.activeTriggers.map((trigger) => (
                    <span key={trigger.trigger} className="rounded-full bg-white/10 px-2 py-1 text-[11px] text-cyan-100">
                      {formatTriggerLabel(trigger.trigger)}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
