import { Fragment } from "react";

import type { HeatmapRow } from "@/lib/types";
import { formatTriggerLabel } from "@/lib/utils";

function cellTone(score: number) {
  if (score >= 80) {
    return "bg-rose-400/80 text-white";
  }

  if (score >= 60) {
    return "bg-amber-300/80 text-slate-950";
  }

  if (score >= 35) {
    return "bg-cyan-300/70 text-slate-950";
  }

  return "bg-white/10 text-slate-300";
}

export function HeatmapGrid({ rows }: { rows: HeatmapRow[] }) {
  const columns = rows[0]?.cells ?? [];

  return (
    <div className="overflow-hidden rounded-[28px] border border-border">
      <div className="grid grid-cols-[180px_repeat(5,minmax(0,1fr))] bg-slate-950/80 text-sm text-slate-200">
        <div className="border-b border-white/10 px-4 py-3 font-semibold">Trigger</div>
        {columns.map((cell) => (
          <div key={cell.zoneId} className="border-b border-l border-white/10 px-4 py-3 text-center font-semibold">
            {cell.label}
          </div>
        ))}
        {rows.map((row) => (
          <Fragment key={row.trigger}>
            <div key={`${row.trigger}-label`} className="border-b border-white/10 px-4 py-4 text-sm text-slate-300">
              {formatTriggerLabel(row.trigger)}
            </div>
            {row.cells.map((cell) => (
              <div key={`${row.trigger}-${cell.zoneId}`} className="border-b border-l border-white/10 p-3">
                <div className={`rounded-2xl px-3 py-4 text-center text-sm font-semibold ${cellTone(cell.score)}`}>
                  {cell.score}
                </div>
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
