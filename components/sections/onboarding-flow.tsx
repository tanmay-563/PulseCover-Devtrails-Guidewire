"use client";

import { startTransition, useState } from "react";

import { CheckCircle2, LoaderCircle, ShieldCheck, Sparkles, WalletCards } from "lucide-react";

import { Badge, GlassCard } from "@/components/ui";
import type { Platform, QuoteOutput, Zone } from "@/lib/types";
import { formatCurrency, formatPercent, formatTriggerLabel } from "@/lib/utils";

interface CheckoutResponse {
  amount: number;
  provider: string;
  reference: string;
  status: string;
}

export function OnboardingFlow({
  zones,
  platforms
}: {
  zones: Zone[];
  platforms: Platform[];
}) {
  const [form, setForm] = useState({
    platform: platforms[0],
    zoneId: zones[0]?.id ?? "",
    weeklyIncome: 7000,
    workingHours: 50,
    coveragePercent: 0.7
  });
  const [quote, setQuote] = useState<QuoteOutput | null>(null);
  const [checkout, setCheckout] = useState<CheckoutResponse | null>(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedZone = zones.find((zone) => zone.id === form.zoneId) ?? zones[0];

  async function generateQuote() {
    setLoadingQuote(true);
    setError(null);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Unable to generate quote right now.");
      }

      const data = (await response.json()) as { quote: QuoteOutput };
      setQuote(data.quote);
      setCheckout(null);
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Unable to generate quote.");
    } finally {
      setLoadingQuote(false);
    }
  }

  async function simulateCheckout() {
    if (!quote) {
      return;
    }

    setLoadingCheckout(true);
    setError(null);

    try {
      const response = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: quote.premium,
          platform: form.platform,
          zoneId: form.zoneId
        })
      });

      if (!response.ok) {
        throw new Error("Checkout simulation failed.");
      }

      const data = (await response.json()) as CheckoutResponse;
      setCheckout(data);
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Checkout simulation failed.");
    } finally {
      setLoadingCheckout(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <GlassCard className="p-0">
        <div className="border-b border-border p-6">
          <Badge>Worker onboarding</Badge>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">Set up weekly income protection</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            This quote engine only protects loss of income caused by disruption events like weather, pollution, curfew, strikes, or partner-system outages.
          </p>
        </div>

        <form
          className="grid gap-5 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            startTransition(() => {
              void generateQuote();
            });
          }}
        >
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Platform</span>
            <select
              value={form.platform}
              onChange={(event) => setForm((current) => ({ ...current, platform: event.target.value as Platform }))}
              className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-cyan-400 dark:bg-white/5 dark:text-white"
            >
              {platforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Operating zone</span>
            <select
              value={form.zoneId}
              onChange={(event) => setForm((current) => ({ ...current, zoneId: event.target.value }))}
              className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 dark:bg-white/5 dark:text-white"
            >
              {zones.map((zone) => (
                <option key={zone.id} value={zone.id}>
                  {zone.label}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Weekly income estimate</span>
              <input
                type="number"
                min={2000}
                step={100}
                value={form.weeklyIncome}
                onChange={(event) =>
                  setForm((current) => ({ ...current, weeklyIncome: Number(event.target.value) }))
                }
                className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 dark:bg-white/5 dark:text-white"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Weekly working hours</span>
              <input
                type="number"
                min={12}
                max={90}
                step={1}
                value={form.workingHours}
                onChange={(event) =>
                  setForm((current) => ({ ...current, workingHours: Number(event.target.value) }))
                }
                className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 dark:bg-white/5 dark:text-white"
              />
            </label>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Income coverage</span>
              <span className="text-sm font-semibold text-cyan-500">{formatPercent(form.coveragePercent * 100)}</span>
            </div>
            <input
              type="range"
              min={0.45}
              max={0.85}
              step={0.01}
              value={form.coveragePercent}
              onChange={(event) =>
                setForm((current) => ({ ...current, coveragePercent: Number(event.target.value) }))
              }
              className="accent-cyan-400"
            />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Higher coverage protects more weekly income, but it raises the premium and reserve requirement.
            </p>
          </div>

          <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/10 p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-cyan-400" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">Live zone signal</p>
            </div>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
              {selectedZone.label} has {selectedZone.liveSignals.rainfallMm} mm rain, AQI {selectedZone.liveSignals.aqi}, and
              confidence {Math.round(selectedZone.liveSignals.confidence * 100)}%.
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.01]"
            disabled={loadingQuote}
          >
            {loadingQuote ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate weekly quote
          </button>
        </form>
      </GlassCard>

      <div className="space-y-6">
        <GlassCard className="overflow-hidden p-0" glow>
          <div className="border-b border-border p-6">
            <Badge tone="green">AI quote preview</Badge>
            <h3 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">Weekly protection summary</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Dynamic pricing updates every week based on disruption intensity, route exposure, and safe-zone behaviour.
            </p>
          </div>

          {quote ? (
            <div className="grid gap-5 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Weekly premium</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{formatCurrency(quote.premium)}</p>
                  <p className="mt-2 text-sm text-cyan-500">{quote.premiumDeltaLabel}</p>
                </div>
                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Protected income</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
                    {formatCurrency(quote.coverageAmount)}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Payout cap {formatCurrency(quote.payoutCap)}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Risk score</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{quote.riskScore}</p>
                </div>
                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Volatility band</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{quote.volatilityBand}</p>
                </div>
                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Auto triggers active</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                    {quote.triggerStatus.filter((trigger) => trigger.active).length}
                  </p>
                </div>
              </div>

              <div className="rounded-[28px] border border-border bg-white/60 p-5 dark:bg-white/5">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-500">Why pricing moved</p>
                <div className="mt-4 grid gap-3">
                  {quote.explanation.map((line) => (
                    <div key={line} className="flex gap-3">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                      <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">{line}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Main drivers</p>
                  <div className="mt-4 space-y-3">
                    {quote.riskDrivers.map((driver) => (
                      <div key={driver.label} className="flex items-center justify-between gap-4 text-sm">
                        <span className="text-slate-600 dark:text-slate-300">{driver.label}</span>
                        <span className={driver.tone === "positive" ? "text-emerald-400" : "text-rose-400"}>
                          {driver.tone === "positive" ? "-" : "+"}
                          {driver.impact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] border border-border bg-white/60 p-4 dark:bg-white/5">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Forecast triggers</p>
                  <div className="mt-4 space-y-3">
                    {quote.forecast.map((item) => (
                      <div key={item.trigger} className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-600 dark:text-slate-300">{formatTriggerLabel(item.trigger)}</span>
                        <span className="font-semibold text-cyan-500">{item.probability}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  startTransition(() => {
                    void simulateCheckout();
                  });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-cyan-300 hover:bg-white dark:bg-white/5 dark:text-white"
                disabled={loadingCheckout}
              >
                {loadingCheckout ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <WalletCards className="h-4 w-4" />}
                Simulate wallet checkout
              </button>
            </div>
          ) : (
            <div className="p-6 text-sm text-slate-600 dark:text-slate-300">
              Generate a quote to see weekly premium, AI explanation, and auto-trigger readiness.
            </div>
          )}
        </GlassCard>

        {checkout ? (
          <GlassCard className="border-emerald-400/20 bg-emerald-400/10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-400" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Checkout simulation created</p>
                <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                  {checkout.provider} accepted {formatCurrency(checkout.amount)} with reference {checkout.reference}. Coverage would become active immediately for this week.
                </p>
              </div>
            </div>
          </GlassCard>
        ) : null}

        {error ? (
          <GlassCard className="border-rose-400/20 bg-rose-400/10">
            <p className="text-sm font-medium text-rose-100">{error}</p>
          </GlassCard>
        ) : null}
      </div>
    </div>
  );
}
