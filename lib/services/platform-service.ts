import { claims, notifications, walletTransactions, workers, zones } from "@/lib/mock/data";
import type {
  AdminOverview,
  Claim,
  NotificationItem,
  PayoutSimulation,
  PolicyWindow,
  QuoteInput,
  TriggerType,
  WorkerDashboard,
  WorkerProfile
} from "@/lib/types";
import { buildFraudAlerts, fraudSummary } from "@/lib/services/fraud-engine";
import { detectTriggerStatus, getRiskQuote, scoreZone } from "@/lib/services/risk-engine";
import { formatCompactNumber } from "@/lib/utils";

function getWorker(workerId: string) {
  const worker = workers.find((item) => item.id === workerId);

  if (!worker) {
    throw new Error(`Unknown worker id: ${workerId}`);
  }

  return worker;
}

function getZone(zoneId: string) {
  const zone = zones.find((item) => item.id === zoneId);

  if (!zone) {
    throw new Error(`Unknown zone id: ${zoneId}`);
  }

  return zone;
}

export function createQuote(input: QuoteInput, previous?: { premium: number; riskScore: number }) {
  return getRiskQuote(input, previous);
}

function buildPolicy(worker: WorkerProfile): PolicyWindow {
  const quote = createQuote(
    {
      platform: worker.platform,
      zoneId: worker.zoneId,
      weeklyIncome: worker.weeklyIncome,
      workingHours: worker.workingHours,
      coveragePercent: worker.coveragePercent
    },
    {
      premium: worker.lastWeekPremium,
      riskScore: worker.lastWeekRisk
    }
  );

  return {
    id: `pol-${worker.id}`,
    workerId: worker.id,
    startsAt: "2026-04-01T00:00:00.000Z",
    endsAt: "2026-04-07T23:59:59.000Z",
    premium: quote.premium,
    coverageAmount: quote.coverageAmount,
    protectedIncome: quote.payoutCap,
    supportedTriggers: quote.triggerStatus.map((item) => item.trigger),
    status: "active"
  };
}

export function evaluateParametricTriggers(): Claim[] {
  const priorKeys = new Set(
    claims.map((claim) => `${claim.workerId}:${claim.triggerType}:${claim.triggeredAt.slice(0, 10)}`)
  );
  const fraudAlerts = buildFraudAlerts(claims);

  return workers.flatMap((worker) => {
      const quote = createQuote(
        {
          platform: worker.platform,
          zoneId: worker.zoneId,
          weeklyIncome: worker.weeklyIncome,
          workingHours: worker.workingHours,
          coveragePercent: worker.coveragePercent
        },
        {
          premium: worker.lastWeekPremium,
          riskScore: worker.lastWeekRisk
        }
      );

      return quote.triggerStatus
        .filter((trigger) => trigger.active)
        .reduce<Claim[]>((liveClaims, trigger) => {
          const key = `${worker.id}:${trigger.trigger}:2026-04-03`;

          if (priorKeys.has(key)) {
            return liveClaims;
          }

          const relatedAlert = fraudAlerts.find((alert) => alert.workerId === worker.id);

          liveClaims.push({
            id: `live-${worker.id}-${trigger.trigger}`,
            workerId: worker.id,
            zoneId: worker.zoneId,
            triggerType: trigger.trigger,
            triggeredAt: "2026-04-03T10:05:00.000Z",
            status: relatedAlert?.severity === "critical" ? "held" : "queued",
            payoutAmount: Math.round(quote.coverageAmount * trigger.payoutFactor),
            confidence: getZone(worker.zoneId).liveSignals.confidence,
            eventSummary: `${trigger.label} crossed threshold for ${worker.name} in ${getZone(worker.zoneId).locality}.`,
            source:
              trigger.trigger === "air_pollution"
                ? "aqi_feed"
                : trigger.trigger === "system_outage"
                  ? "ops_intel"
                  : "weather_api"
          });

          return liveClaims;
        }, []);
    })
    .slice(0, 5);
}

function buildPayoutSimulation(worker: WorkerProfile): PayoutSimulation {
  const autoClaim = evaluateParametricTriggers().find((claim) => claim.workerId === worker.id);
  const fallbackQuote = createQuote(
    {
      platform: worker.platform,
      zoneId: worker.zoneId,
      weeklyIncome: worker.weeklyIncome,
      workingHours: worker.workingHours,
      coveragePercent: worker.coveragePercent
    },
    {
      premium: worker.lastWeekPremium,
      riskScore: worker.lastWeekRisk
    }
  );

  return {
    provider: "RazorpayX Sandbox",
    reference: `rzp_sim_${worker.id.slice(-4)}_${fallbackQuote.riskScore}`,
    etaMinutes: autoClaim ? 3 : 8,
    status: autoClaim?.status === "held" ? "processing" : "paid",
    amount: autoClaim?.payoutAmount ?? Math.round(fallbackQuote.coverageAmount * 0.22),
    destination: "worker_wallet"
  };
}

export function getWorkerDashboard(workerId = workers[0].id): WorkerDashboard {
  const worker = getWorker(workerId);
  const zone = getZone(worker.zoneId);
  const quote = createQuote(
    {
      platform: worker.platform,
      zoneId: worker.zoneId,
      weeklyIncome: worker.weeklyIncome,
      workingHours: worker.workingHours,
      coveragePercent: worker.coveragePercent
    },
    {
      premium: worker.lastWeekPremium,
      riskScore: worker.lastWeekRisk
    }
  );

  return {
    worker,
    zone,
    quote,
    activePolicy: buildPolicy(worker),
    claims: [...evaluateParametricTriggers(), ...claims]
      .filter((claim) => claim.workerId === worker.id)
      .sort((left, right) => right.triggeredAt.localeCompare(left.triggeredAt)),
    notifications: notifications.filter(
      (item) => item.workerId === worker.id || item.level === "info"
    ),
    wallet: walletTransactions.filter((item) => item.workerId === worker.id),
    payoutSimulation: buildPayoutSimulation(worker),
    trend: [58, 62, 65, 61, worker.lastWeekRisk, quote.riskScore - 4, quote.riskScore],
    safeZoneReward: {
      streak: worker.safeZoneDays,
      savings: Math.round(worker.safeZoneDays * 22 + zone.safeZoneBoost * 160),
      tier: worker.safeZoneDays >= 7 ? "Platinum route saver" : worker.safeZoneDays >= 4 ? "Gold route saver" : "Starter saver"
    }
  };
}

export function getNotifications(workerId?: string): NotificationItem[] {
  if (!workerId) {
    return notifications;
  }

  return notifications.filter((item) => item.workerId === workerId || item.level === "info");
}

export function getAdminOverview(): AdminOverview {
  const triggeredClaims = evaluateParametricTriggers();
  const allClaims = [...triggeredClaims, ...claims].sort((left, right) =>
    right.triggeredAt.localeCompare(left.triggeredAt)
  );
  const fraud = fraudSummary(allClaims);
  const protectedIncome = workers.reduce((sum, worker) => sum + buildPolicy(worker).protectedIncome, 0);
  const premiumPool = workers.reduce((sum, worker) => sum + buildPolicy(worker).premium, 0);
  const paidClaims = allClaims.filter((claim) => claim.status !== "held");
  const payoutPool = paidClaims.reduce((sum, claim) => sum + claim.payoutAmount, 0);
  const lossRatio = Math.round((payoutPool / premiumPool) * 100);

  const triggerOrder: TriggerType[] = [
    "heavy_rain",
    "air_pollution",
    "curfew",
    "strike",
    "system_outage",
    "heatwave"
  ];

  return {
    metrics: [
      {
        label: "Protected income",
        value: `₹${formatCompactNumber(protectedIncome)}`,
        detail: "Weekly income shield currently active across all riders"
      },
      {
        label: "Live loss ratio",
        value: `${lossRatio}%`,
        detail: "Auto-updated using premiums collected vs triggered payouts"
      },
      {
        label: "Fraud queue",
        value: `${fraud.alerts.length}`,
        detail: `${fraud.criticalCount} critical patterns need manual review`
      },
      {
        label: "Auto trigger hit-rate",
        value: `${Math.round((triggeredClaims.length / workers.length) * 100)}%`,
        detail: "Portion of active workers currently intersecting a live trigger"
      }
    ],
    zones: zones
      .map((zone) => ({
        zone,
        score: scoreZone(zone.id, "Swiggy"),
        forecastLift: Math.round(zone.liveSignals.confidence * 18 + zone.baseRisk * 0.12),
        activeTriggers: detectTriggerStatus(zone).filter((item) => item.active)
      }))
      .sort((left, right) => right.score - left.score),
    fraudAlerts: fraud.alerts,
    historicalClaims: claims,
    triggeredClaims,
    heatmap: triggerOrder.map((trigger) => ({
      trigger,
      cells: zones.map((zone) => {
        const triggerStatus = detectTriggerStatus(zone).find((item) => item.trigger === trigger);
        const baseSignal =
          trigger === "heavy_rain"
            ? zone.liveSignals.rainfallMm
            : trigger === "air_pollution"
              ? zone.liveSignals.aqi / 4
              : trigger === "system_outage"
                ? zone.liveSignals.outageMinutes * 2
                : triggerStatus?.active
                  ? 85
                  : zone.baseRisk * 0.45;

        return {
          zoneId: zone.id,
          label: zone.city,
          score: Math.max(triggerStatus?.active ? 88 : 0, Math.min(Math.round(baseSignal), 96))
        };
      })
    })),
    lossRatioSeries: [41, 48, 53, 57, 62, 59, lossRatio],
    nextWeekNarrative: [
      "Mumbai and Chennai are most likely to stay monsoon-sensitive, so weather reserves should remain above baseline.",
      "Delhi NCR needs a larger pollution buffer next week because AQI persistence is still above the payout threshold.",
      "Hyderabad is low-risk on weather, but telemetry fraud sensitivity should stay tight around outage-based payouts."
    ]
  };
}
