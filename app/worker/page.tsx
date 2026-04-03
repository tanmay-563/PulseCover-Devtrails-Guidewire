import { BellRing, Radar, Shield, TrendingUp, Wallet } from "lucide-react";

import { LiveRiskMap } from "@/components/charts/live-risk-map";
import { PayoutTimeline } from "@/components/charts/payout-timeline";
import { RiskSparkline } from "@/components/charts/risk-sparkline";
import { Reveal } from "@/components/reveal";
import { Badge, GlassCard, StatCard } from "@/components/ui";
import { getAdminOverview, getWorkerDashboard } from "@/lib/services/platform-service";
import { formatCurrency, formatTriggerLabel } from "@/lib/utils";

export default function WorkerDashboardPage() {
  const dashboard = getWorkerDashboard();
  const admin = getAdminOverview();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 md:py-14">
      <Reveal>
        <GlassCard className="overflow-hidden p-0">
          <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Badge tone="green">Worker dashboard</Badge>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-5xl">
                {dashboard.worker.name}
              </h1>
              <p className="mt-3 text-base leading-8 text-slate-600 dark:text-slate-300">
                {dashboard.worker.platform} rider in {dashboard.zone.label}. This policy protects income lost when disruption events interrupt earning time, with no manual claim filing.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <StatCard
                  label="Protected income"
                  value={formatCurrency(dashboard.activePolicy.protectedIncome)}
                  detail="Maximum income continuity shield for this active week"
                />
                <StatCard
                  label="Wallet balance"
                  value={formatCurrency(dashboard.worker.walletBalance + dashboard.payoutSimulation.amount)}
                  detail="Projected wallet after live simulated payout is released"
                />
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-slate-950 p-6 text-white shadow-[0_24px_80px_rgba(4,6,18,0.5)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Live protection pulse</p>
                  <p className="mt-3 text-4xl font-semibold">{dashboard.quote.riskScore}</p>
                </div>
                <Badge tone={dashboard.quote.riskScore >= 82 ? "red" : dashboard.quote.riskScore >= 67 ? "amber" : "green"}>
                  {dashboard.quote.volatilityBand}
                </Badge>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Weekly premium {formatCurrency(dashboard.quote.premium)}. {dashboard.quote.premiumDeltaLabel}.
              </p>
              <RiskSparkline values={dashboard.trend} className="mt-6 border-white/10 bg-white/5" />
            </div>
          </div>
        </GlassCard>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-4">
        <Reveal>
          <StatCard
            label="Weekly premium"
            value={formatCurrency(dashboard.quote.premium)}
            detail="Charged on a weekly model, never monthly or annual."
          />
        </Reveal>
        <Reveal delay={0.06}>
          <StatCard
            label="Auto claims"
            value={`${dashboard.claims.length}`}
            detail="Claims triggered by live signal thresholds without manual submission."
          />
        </Reveal>
        <Reveal delay={0.12}>
          <StatCard
            label="Safe-zone savings"
            value={formatCurrency(dashboard.safeZoneReward.savings)}
            detail={`${dashboard.safeZoneReward.tier} unlocked via consistent lower-risk routing.`}
          />
        </Reveal>
        <Reveal delay={0.18}>
          <StatCard
            label="Payout ETA"
            value={`${dashboard.payoutSimulation.etaMinutes} min`}
            detail={`Provider: ${dashboard.payoutSimulation.provider}`}
          />
        </Reveal>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <GlassCard className="h-full">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-cyan-400" />
              <p className="text-lg font-semibold text-slate-900 dark:text-white">Why your premium increased</p>
            </div>
            <div className="mt-6 space-y-4">
              {dashboard.quote.explanation.map((reason) => (
                <div key={reason} className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{reason}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="h-full">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-cyan-400" />
              <p className="text-lg font-semibold text-slate-900 dark:text-white">Coverage and trigger states</p>
            </div>
            <div className="mt-6 space-y-3">
              {dashboard.quote.triggerStatus.map((trigger) => (
                <div
                  key={trigger.trigger}
                  className="flex items-center justify-between gap-4 rounded-[24px] border border-border bg-white/60 px-4 py-4 dark:bg-white/5"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{formatTriggerLabel(trigger.trigger)}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{trigger.observedValue}</p>
                  </div>
                  <Badge tone={trigger.active ? "red" : "green"}>{trigger.active ? "Live" : "Watching"}</Badge>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <Reveal>
          <GlassCard>
            <div className="flex items-center gap-3">
              <Radar className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">Live national risk map</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Use this during the demo to explain why pricing changes week to week.</p>
              </div>
            </div>
            <div className="mt-6">
              <LiveRiskMap zones={admin.zones} />
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="h-full">
            <div className="flex items-center gap-3">
              <BellRing className="h-5 w-5 text-cyan-400" />
              <p className="text-lg font-semibold text-slate-900 dark:text-white">Risk alerts</p>
            </div>
            <div className="mt-6 space-y-4">
              {dashboard.notifications.map((notification) => (
                <div key={notification.id} className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium text-slate-900 dark:text-white">{notification.title}</p>
                    <Badge
                      tone={
                        notification.level === "critical"
                          ? "red"
                          : notification.level === "warning"
                            ? "amber"
                            : "green"
                      }
                    >
                      {notification.level}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{notification.body}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
        <Reveal>
          <GlassCard className="h-full">
            <div className="flex items-center gap-3">
              <Wallet className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">Instant payout simulation</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {dashboard.payoutSimulation.provider} reference {dashboard.payoutSimulation.reference}
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-[28px] border border-emerald-400/20 bg-emerald-400/10 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Wallet release</p>
              <p className="mt-3 text-4xl font-semibold text-slate-900 dark:text-white">
                {formatCurrency(dashboard.payoutSimulation.amount)}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
                Status: {dashboard.payoutSimulation.status}. Estimated settlement in {dashboard.payoutSimulation.etaMinutes} minutes to the in-app worker wallet.
              </p>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="h-full">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">Claims and wallet timeline</p>
            <div className="mt-6">
              <PayoutTimeline items={dashboard.wallet} />
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
