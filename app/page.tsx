import { ArrowUpRight, Shield, Sparkles, TimerReset, WalletCards } from "lucide-react";

import { LiveRiskMap } from "@/components/charts/live-risk-map";
import { RiskSparkline } from "@/components/charts/risk-sparkline";
import { Reveal } from "@/components/reveal";
import { Badge, ButtonLink, GlassCard, SectionHeading, StatCard } from "@/components/ui";
import { zones } from "@/lib/mock/data";
import { getAdminOverview, getWorkerDashboard } from "@/lib/services/platform-service";
import { formatCurrency, formatTriggerLabel } from "@/lib/utils";

export default function HomePage() {
  const admin = getAdminOverview();
  const worker = getWorkerDashboard();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 py-10 md:py-14">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal className="space-y-8">
          <Badge>India gig income protection</Badge>
          <div className="space-y-6">
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-7xl">
              Protect gig workers when the city
              <span className="text-gradient"> shuts down income</span>.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              PulseCover is an AI-powered parametric insurance platform built for delivery partners across Zomato, Swiggy, Zepto, Blinkit, and Amazon Flex. It only covers loss of income from disruption events, prices weekly, and triggers payouts automatically.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <ButtonLink href="/onboarding">Launch onboarding</ButtonLink>
            <ButtonLink href="/worker" variant="secondary">
              Explore worker dashboard
            </ButtonLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Cities live" value={`${zones.length}`} detail="Multi-city risk zones mapped for weather, AQI, and outages" />
            <StatCard label="Weekly premium" value={formatCurrency(worker.quote.premium)} detail="Dynamic pricing recalculated every 7 days" />
            <StatCard label="Auto trigger rate" value={admin.metrics[3]?.value ?? "0%"} detail="Claims triggered without manual filing" />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <GlassCard className="relative overflow-hidden p-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.24),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.24),transparent_32%)]" />
            <div className="relative grid gap-5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-500">Live quote pulse</p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{worker.worker.name}</h2>
                </div>
                <Badge tone="green">{worker.worker.platform}</Badge>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-5 text-white">
                  <p className="text-sm text-slate-300">Protected this week</p>
                  <p className="mt-3 text-4xl font-semibold">{formatCurrency(worker.activePolicy.protectedIncome)}</p>
                  <p className="mt-2 text-sm text-slate-300">Coverage only applies to disruption-led income loss.</p>
                </div>
                <div className="rounded-[28px] border border-border bg-white/70 p-5 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Why premium moved</p>
                  <div className="mt-4 space-y-3">
                    {worker.quote.explanation.slice(0, 2).map((line) => (
                      <p key={line} className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <GlassCard className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-500">Seven-day volatility</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Risk score {worker.quote.riskScore}</p>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{worker.quote.volatilityBand} band</div>
                </div>
                <RiskSparkline values={worker.trend} className="mt-5" />
              </GlassCard>
            </div>
          </GlassCard>
        </Reveal>
      </section>

      <section className="section-frame space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Built like a startup product, grounded in insurance logic"
            description="PulseCover combines live disruption feeds, AI risk scoring, anomaly detection, and payout automation so the demo feels practical rather than speculative."
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-4">
          {[
            {
              icon: Shield,
              title: "Income-only cover",
              body: "No accident or repair coverage. Only lost weekly earning capacity from weather, AQI, curfew, strike, or partner-system disruption."
            },
            {
              icon: Sparkles,
              title: "AI risk engine",
              body: "Quotes adapt to rain intensity, location sensitivity, safe-zone behaviour, working hours, and platform-specific exposure."
            },
            {
              icon: TimerReset,
              title: "Automatic triggers",
              body: "When a disruption threshold is crossed, a payout is created automatically without asking the rider to file a claim."
            },
            {
              icon: WalletCards,
              title: "Instant payout simulation",
              body: "Mock wallet settlement through RazorpayX-style flows makes the product easy to demo in two minutes."
            }
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <GlassCard className="h-full">
                <item.icon className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-violet-500/15 p-2 text-cyan-400" />
                <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <Reveal>
          <SectionHeading
            eyebrow="Live Risk Grid"
            title="A national control surface for gig-work disruption"
            description="The map highlights which city clusters are most likely to trigger payouts next, based on current live signals and AI-adjusted zone risk."
          />
        </Reveal>
        <Reveal delay={0.08}>
          <LiveRiskMap zones={admin.zones} />
        </Reveal>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full">
            <Badge tone="green">Worker experience</Badge>
            <h3 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Protection designed for trust</h3>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-[24px] border border-border bg-white/60 px-4 py-4 dark:bg-white/5">
                <span className="text-sm text-slate-600 dark:text-slate-300">Active weekly premium</span>
                <span className="font-semibold text-cyan-500">{formatCurrency(worker.quote.premium)}</span>
              </div>
              <div className="flex items-center justify-between rounded-[24px] border border-border bg-white/60 px-4 py-4 dark:bg-white/5">
                <span className="text-sm text-slate-600 dark:text-slate-300">Auto payouts received</span>
                <span className="font-semibold text-cyan-500">{worker.claims.length}</span>
              </div>
              <div className="flex items-center justify-between rounded-[24px] border border-border bg-white/60 px-4 py-4 dark:bg-white/5">
                <span className="text-sm text-slate-600 dark:text-slate-300">Safe-zone gamification tier</span>
                <span className="font-semibold text-cyan-500">{worker.safeZoneReward.tier}</span>
              </div>
            </div>
            <ButtonLink href="/worker" className="mt-6">
              Open worker dashboard
            </ButtonLink>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.12}>
          <GlassCard className="h-full">
            <Badge tone="amber">Admin controls</Badge>
            <h3 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Operations dashboard for loss ratio and fraud</h3>
            <div className="mt-6 grid gap-4">
              {admin.metrics.map((metric) => (
                <div key={metric.label} className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300">{metric.label}</p>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">{metric.value}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{metric.detail}</p>
                </div>
              ))}
            </div>
            <ButtonLink href="/admin" variant="secondary" className="mt-6">
              Open admin dashboard
            </ButtonLink>
          </GlassCard>
        </Reveal>
      </section>

      <section className="rounded-[36px] border border-border bg-slate-950 px-8 py-10 text-white shadow-[0_28px_120px_rgba(4,6,18,0.48)]">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <Badge tone="blue">Demo talking points</Badge>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight">Built to win a 2 to 5 minute hackathon demo</h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Start with the onboarding quote, switch to the worker dashboard for AI explanations and payout history, then close on the admin console with fraud alerts and heatmap views.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {worker.quote.triggerStatus.slice(0, 4).map((trigger) => (
              <div key={trigger.trigger} className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold">{formatTriggerLabel(trigger.trigger)}</p>
                  <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                </div>
                <p className="mt-3 text-sm text-slate-300">{trigger.threshold}</p>
                <p className="mt-2 text-sm text-cyan-200">{trigger.observedValue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
