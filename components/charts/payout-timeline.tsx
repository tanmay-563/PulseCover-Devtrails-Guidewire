import type { WalletTransaction } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function PayoutTimeline({ items }: { items: WalletTransaction[] }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.id} className="relative rounded-[24px] border border-border bg-white/50 p-4 dark:bg-white/5">
          {index !== items.length - 1 ? <span className="absolute left-6 top-14 h-10 w-px bg-border" /> : null}
          <div className="flex items-start gap-4">
            <div
              className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                item.kind === "claim_credit" ? "bg-emerald-400" : "bg-slate-400"
              }`}
            />
            <div className="flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-semibold text-slate-900 dark:text-white">{item.note}</p>
                <p className="text-sm font-semibold text-cyan-500">{formatCurrency(item.amount)}</p>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.provider}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                {new Date(item.occurredAt).toLocaleString("en-IN", {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit"
                })}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
