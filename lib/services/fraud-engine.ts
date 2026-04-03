import { claims, fraudSignals, workers } from "@/lib/mock/data";
import type { Claim, FraudAlert, FraudSignal, FraudSeverity } from "@/lib/types";
import { clamp } from "@/lib/utils";

function severityFromScore(score: number): FraudSeverity {
  if (score >= 85) {
    return "critical";
  }

  if (score >= 68) {
    return "high";
  }

  if (score >= 48) {
    return "medium";
  }

  return "low";
}

function scoreSignal(signal: FraudSignal) {
  return clamp(
    Math.round(
      signal.spoofingProbability * 56 +
        Math.min(signal.impossibleTravelKm, 30) * 0.9 +
        signal.duplicateClaims * 11 +
        signal.deviceSwaps * 8 +
        (1 - signal.routeConsistency) * 28
    ),
    8,
    99
  );
}

export function buildFraudAlerts(activeClaims: Claim[] = claims): FraudAlert[] {
  const alerts: Array<FraudAlert | null> = fraudSignals.map((signal) => {
      const score = scoreSignal(signal);
      const worker = workers.find((item) => item.id === signal.workerId);
      const linkedClaim = activeClaims.find((claim) => claim.workerId === signal.workerId);
      const severity = severityFromScore(score);

      if (!worker || severity === "low") {
        return null;
      }

      const reasons = [
        signal.spoofingProbability >= 0.65 ? "GPS spoofing probability crossed 65%" : null,
        signal.impossibleTravelKm >= 15 ? "Impossible travel distance detected during active shift" : null,
        signal.duplicateClaims >= 2 ? "Duplicate trigger pattern detected within the same week" : null,
        signal.deviceSwaps >= 2 ? "Multiple devices authenticated during claim window" : null,
        signal.routeConsistency <= 0.45 ? "Route consistency dropped below trusted threshold" : null
      ]
        .filter(Boolean)
        .join(", ");

      return {
        id: `alert-${signal.id}`,
        workerId: signal.workerId,
        ...(linkedClaim ? { claimId: linkedClaim.id } : {}),
        severity,
        score,
        title: `${worker.name} needs anomaly review`,
        description: reasons || signal.notes[0],
        suggestedAction:
          severity === "critical"
            ? "Hold payout, verify device integrity, and compare location trace against zone edges."
            : "Auto-dedupe and request passive telemetry verification before release.",
        createdAt: "2026-04-03T10:00:00.000Z"
      } satisfies FraudAlert;
    });

  return alerts.filter((alert): alert is FraudAlert => alert !== null);
}

export function fraudSummary(activeClaims: Claim[] = claims) {
  const alerts = buildFraudAlerts(activeClaims);

  return {
    alerts,
    criticalCount: alerts.filter((alert) => alert.severity === "critical").length,
    heldClaimCount: activeClaims.filter((claim) => claim.status === "held").length,
    averageScore:
      alerts.length === 0 ? 0 : Math.round(alerts.reduce((sum, alert) => sum + alert.score, 0) / alerts.length)
  };
}
