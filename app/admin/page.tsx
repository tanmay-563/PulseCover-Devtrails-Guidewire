import { Activity, AlertTriangle, BrainCircuit, MapPinned, ShieldAlert } from "lucide-react";

import { HeatmapGrid } from "@/components/charts/heatmap-grid";
import { LiveRiskMap } from "@/components/charts/live-risk-map";
import { RiskSparkline } from "@/components/charts/risk-sparkline";
import { Reveal } from "@/components/reveal";
import { Badge, GlassCard, StatCard } from "@/components/ui";
import { getAdminOverview } from "@/lib/services/platform-service";
import { formatCurrency, formatTriggerLabel } from "@/lib/utils";

export default function AdminDashboardPage() {
  const overview = getAdminOverview();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 md:py-14">
      <Reveal>
        <GlassCard className="overflow-hidden p-0">
          <div className="grid gap-8 p-8 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <Badge tone="amber">Admin command center</Badge>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
                See disruption risk, loss ratio, and fraud pressure before the week closes
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
                This console helps operations teams monitor live parametric triggers, payout exposure, anomaly detection, and next-week reserve planning across India&apos;s gig workforce.
              </p>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-slate-950 p-6 text-white shadow-[0_24px_80px_rgba(4,6,18,0.5)]">
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-cyan-300" />
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Loss ratio trend</p>
              </div>
              <RiskSparkline values={overview.lossRatioSeries} className="mt-6 border-white/10 bg-white/5" />
              <p className="mt-4 text-sm leading-7 text-slate-300">
                The payout curve is rising because Mumbai monsoon intensity and Delhi AQI are both sitting in active trigger zones.
              </p>
            </div>
          </div>
        </GlassCard>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {overview.metrics.map((metric, index) => (
          <Reveal key={metric.label} delay={index * 0.06}>
            <StatCard label={metric.label} value={metric.value} detail={metric.detail} />
          </Reveal>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <Reveal>
          <GlassCard>
            <div className="flex items-center gap-3">
              <MapPinned className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">Live risk map</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Metro corridors with the highest probability of disruption-led payouts.</p>
              </div>
            </div>
            <div className="mt-6">
              <LiveRiskMap zones={overview.zones} />
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="h-full">
            <div className="flex items-center gap-3">
              <BrainCircuit className="h-5 w-5 text-cyan-400" />
              <p className="text-lg font-semibold text-slate-900 dark:text-white">Next-week AI reserve view</p>
            </div>
            <div className="mt-6 space-y-4">
              {overview.nextWeekNarrative.map((line) => (
                <div key={line} className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{line}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>

      <Reveal>
        <GlassCard>
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">Trigger heatmap</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Severity grid across rain, pollution, curfews, strikes, outages, and heat.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <HeatmapGrid rows={overview.heatmap} />
          </div>
        </GlassCard>
      </Reveal>

      <div className="grid gap-6 xl:grid-cols-[0.98fr_1.02fr]">
        <Reveal>
          <GlassCard className="h-full">
            <div className="flex items-center gap-3">
              <ShieldAlert className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">Fraud alerts</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">GPS spoofing, device duplication, and impossible route patterns.</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {overview.fraudAlerts.map((alert) => (
                <div key={alert.id} className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{alert.title}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{alert.description}</p>
                    </div>
                    <Badge tone={alert.severity === "critical" ? "red" : alert.severity === "high" ? "amber" : "blue"}>
                      {alert.score}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm text-cyan-500">{alert.suggestedAction}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="h-full">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">Auto-triggered claims</p>
            <div className="mt-6 space-y-4">
              {overview.triggeredClaims.map((claim) => (
                <div key={claim.id} className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{formatTriggerLabel(claim.triggerType)}</p>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{claim.eventSummary}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-cyan-500">{formatCurrency(claim.payoutAmount)}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        {claim.status}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
