import { zones } from "@/lib/mock/data";
import type {
  ForecastTrigger,
  Platform,
  QuoteInput,
  QuoteOutput,
  TriggerStatus,
  TriggerType,
  Zone
} from "@/lib/types";
import { clamp, formatTriggerLabel, roundToNearest } from "@/lib/utils";

const platformSensitivity: Record<Platform, { weather: number; pollution: number; outage: number }> = {
  Zomato: { weather: 1.18, pollution: 0.92, outage: 0.88 },
  Swiggy: { weather: 1.16, pollution: 0.9, outage: 0.9 },
  Zepto: { weather: 1.12, pollution: 0.86, outage: 1.05 },
  Blinkit: { weather: 1.1, pollution: 0.88, outage: 1.08 },
  "Amazon Flex": { weather: 0.92, pollution: 0.8, outage: 1.18 }
};

const triggerThresholds: Record<
  TriggerType,
  { threshold: string; payoutFactor: number; label: string }
> = {
  heavy_rain: { threshold: "Rainfall >= 75 mm", payoutFactor: 0.36, label: "Heavy Rain" },
  air_pollution: { threshold: "AQI >= 280", payoutFactor: 0.29, label: "Air Pollution" },
  curfew: { threshold: "Curfew order active", payoutFactor: 0.55, label: "Curfew" },
  strike: { threshold: "Strike alert confirmed", payoutFactor: 0.44, label: "Strike" },
  system_outage: {
    threshold: "Marketplace outage >= 30 min",
    payoutFactor: 0.22,
    label: "System Outage"
  },
  heatwave: { threshold: "Temperature >= 41C", payoutFactor: 0.18, label: "Heatwave" }
};

function getZone(zoneId: string): Zone {
  const zone = zones.find((item) => item.id === zoneId);

  if (!zone) {
    throw new Error(`Unknown zone id: ${zoneId}`);
  }

  return zone;
}

function buildForecast(zone: Zone, platform: Platform): ForecastTrigger[] {
  const factor = platformSensitivity[platform];
  const rainProbability = clamp(Math.round((zone.liveSignals.rainfallMm / 120) * 100 * factor.weather), 4, 99);
  const aqiProbability = clamp(
    Math.round((zone.liveSignals.aqi / 340) * 100 * factor.pollution),
    3,
    99
  );
  const outageProbability = clamp(
    Math.round(
      ((zone.liveSignals.systemOutage ? 0.72 : zone.liveSignals.outageMinutes / 60) * 100) *
        factor.outage
    ),
    2,
    95
  );
  const strikeProbability = clamp(zone.liveSignals.strike ? 78 : Math.round(zone.baseRisk * 0.18), 1, 84);

  return [
    {
      trigger: "heavy_rain",
      probability: rainProbability,
      threshold: triggerThresholds.heavy_rain.threshold
    },
    {
      trigger: "air_pollution",
      probability: aqiProbability,
      threshold: triggerThresholds.air_pollution.threshold
    },
    {
      trigger: "system_outage",
      probability: outageProbability,
      threshold: triggerThresholds.system_outage.threshold
    },
    {
      trigger: "strike",
      probability: strikeProbability,
      threshold: triggerThresholds.strike.threshold
    }
  ];
}

export function detectTriggerStatus(zone: Zone): TriggerStatus[] {
  return [
    {
      trigger: "heavy_rain",
      active: zone.liveSignals.rainfallMm >= 75,
      label: triggerThresholds.heavy_rain.label,
      threshold: triggerThresholds.heavy_rain.threshold,
      observedValue: `${zone.liveSignals.rainfallMm} mm rainfall`,
      payoutFactor: triggerThresholds.heavy_rain.payoutFactor
    },
    {
      trigger: "air_pollution",
      active: zone.liveSignals.aqi >= 280,
      label: triggerThresholds.air_pollution.label,
      threshold: triggerThresholds.air_pollution.threshold,
      observedValue: `AQI ${zone.liveSignals.aqi}`,
      payoutFactor: triggerThresholds.air_pollution.payoutFactor
    },
    {
      trigger: "curfew",
      active: zone.liveSignals.curfew,
      label: triggerThresholds.curfew.label,
      threshold: triggerThresholds.curfew.threshold,
      observedValue: zone.liveSignals.curfew ? "Active order" : "No active order",
      payoutFactor: triggerThresholds.curfew.payoutFactor
    },
    {
      trigger: "strike",
      active: zone.liveSignals.strike,
      label: triggerThresholds.strike.label,
      threshold: triggerThresholds.strike.threshold,
      observedValue: zone.liveSignals.strike ? "Union alert confirmed" : "Normal operations",
      payoutFactor: triggerThresholds.strike.payoutFactor
    },
    {
      trigger: "system_outage",
      active: zone.liveSignals.outageMinutes >= 30 || zone.liveSignals.systemOutage,
      label: triggerThresholds.system_outage.label,
      threshold: triggerThresholds.system_outage.threshold,
      observedValue: `${zone.liveSignals.outageMinutes} mins platform outage`,
      payoutFactor: triggerThresholds.system_outage.payoutFactor
    },
    {
      trigger: "heatwave",
      active: zone.liveSignals.tempC >= 41,
      label: triggerThresholds.heatwave.label,
      threshold: triggerThresholds.heatwave.threshold,
      observedValue: `${zone.liveSignals.tempC}C temperature`,
      payoutFactor: triggerThresholds.heatwave.payoutFactor
    }
  ];
}

export function scoreZone(zoneId: string, platform: Platform) {
  const zone = getZone(zoneId);
  const factor = platformSensitivity[platform];

  const rainScore = (zone.liveSignals.rainfallMm / 120) * 24 * factor.weather;
  const heatScore =
    zone.liveSignals.tempC >= 41 ? 12 : zone.liveSignals.tempC >= 37 ? 7 : zone.liveSignals.tempC >= 34 ? 4 : 1;
  const airScore = (zone.liveSignals.aqi / 340) * 22 * factor.pollution;
  const floodScore = zone.floodRisk * 0.17;
  const locationScore = zone.baseRisk * 0.28;
  const outageScore =
    (zone.liveSignals.systemOutage ? 8 : zone.liveSignals.outageMinutes / 8) * factor.outage;
  const enforcementScore = (zone.liveSignals.curfew ? 15 : 0) + (zone.liveSignals.strike ? 11 : 0);
  const safeZoneCredit = zone.safeZoneBoost * 18;

  return clamp(
    Math.round(
      locationScore + rainScore + heatScore + airScore + floodScore + outageScore + enforcementScore - safeZoneCredit
    ),
    22,
    98
  );
}

export function getRiskQuote(
  input: QuoteInput,
  previous?: { premium: number; riskScore: number }
): QuoteOutput {
  const zone = getZone(input.zoneId);
  const riskScore = clamp(
    scoreZone(input.zoneId, input.platform) + Math.round((input.workingHours - 40) * 0.45),
    24,
    99
  );

  const coverageAmount = Math.round(input.weeklyIncome * input.coveragePercent);
  const payoutCap = Math.round(coverageAmount * 0.85);
  const rate =
    0.022 +
    riskScore / 1750 +
    input.workingHours / 3200 +
    zone.liveSignals.confidence * 0.012 -
    zone.safeZoneBoost / 4;
  const premium = Math.max(89, roundToNearest(coverageAmount * rate, 5));
  const premiumChange = previous ? premium - previous.premium : 0;
  const premiumDeltaLabel =
    premiumChange === 0 ? "No change from last week" : `${premiumChange > 0 ? "+" : ""}${premiumChange} vs last week`;

  const drivers = [
    {
      label: `${zone.city} disruption exposure`,
      impact: Math.round(zone.baseRisk * 0.4),
      tone: "negative" as const
    },
    {
      label: `Rain + flood sensitivity in ${zone.locality}`,
      impact: Math.round((zone.liveSignals.rainfallMm / 120) * 26),
      tone: "negative" as const
    },
    {
      label: "AQI pressure on shift continuity",
      impact: Math.round((zone.liveSignals.aqi / 350) * 18),
      tone: "negative" as const
    },
    {
      label: "Safe-zone routing credit",
      impact: Math.round(zone.safeZoneBoost * 100),
      tone: "positive" as const
    }
  ].filter((driver) => driver.impact > 0);

  const explanation = [
    zone.liveSignals.rainfallMm >= 75
      ? `Heavy rain probability is elevated in ${zone.locality}, so disruption risk is priced into this week.`
      : `Rain disruption risk is moderate in ${zone.locality}, keeping weather load contained.`,
    zone.liveSignals.aqi >= 280
      ? "AQI is already above the payout threshold, which pushes both risk score and expected payout reserves higher."
      : "Air quality is below the automatic trigger threshold, so pollution only adds a small reserve load.",
    zone.safeZoneBoost >= 0.1
      ? "Your safe-zone behaviour unlocks a routing credit that softens pricing despite live disruption signals."
      : "This zone has limited safe-route buffers, so premium relief is smaller this week.",
    input.workingHours >= 50
      ? "Longer active hours mean more exposure to disruption windows, increasing weekly premium."
      : "Moderate working hours keep exposure lower than high-frequency riders in the same city."
  ];

  return {
    riskScore,
    premium,
    coverageAmount,
    payoutCap,
    volatilityBand:
      riskScore >= 82 ? "Severe" : riskScore >= 67 ? "Elevated" : riskScore >= 48 ? "Moderate" : "Low",
    explanation,
    riskDrivers: drivers,
    forecast: buildForecast(zone, input.platform),
    triggerStatus: detectTriggerStatus(zone),
    premiumChange,
    premiumDeltaLabel
  };
}

export function getTriggerDisplayText(trigger: TriggerType) {
  return formatTriggerLabel(trigger);
}
