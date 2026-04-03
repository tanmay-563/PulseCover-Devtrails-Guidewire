import type {
  Claim,
  FraudSignal,
  NotificationItem,
  Platform,
  WalletTransaction,
  WorkerProfile,
  Zone
} from "@/lib/types";

export const platforms: Platform[] = [
  "Zomato",
  "Swiggy",
  "Zepto",
  "Blinkit",
  "Amazon Flex"
];

export const zones: Zone[] = [
  {
    id: "blr-whitefield",
    city: "Bengaluru",
    locality: "Whitefield",
    label: "Bengaluru / Whitefield",
    coordinates: { lat: 12.9698, lng: 77.7499, x: 58, y: 68 },
    baseRisk: 68,
    floodRisk: 72,
    pollutionRisk: 41,
    safeZoneBoost: 0.1,
    activePartners: 1280,
    liveSignals: {
      rainfallMm: 86,
      tempC: 31,
      aqi: 146,
      curfew: false,
      strike: false,
      systemOutage: true,
      confidence: 0.91,
      forecastEtaHours: 3,
      outageMinutes: 42
    }
  },
  {
    id: "mum-andheri",
    city: "Mumbai",
    locality: "Andheri East",
    label: "Mumbai / Andheri East",
    coordinates: { lat: 19.1136, lng: 72.8697, x: 32, y: 58 },
    baseRisk: 82,
    floodRisk: 92,
    pollutionRisk: 54,
    safeZoneBoost: 0.05,
    activePartners: 1765,
    liveSignals: {
      rainfallMm: 118,
      tempC: 30,
      aqi: 128,
      curfew: false,
      strike: false,
      systemOutage: false,
      confidence: 0.95,
      forecastEtaHours: 1,
      outageMinutes: 0
    }
  },
  {
    id: "del-dwarka",
    city: "Delhi NCR",
    locality: "Dwarka Sector 10",
    label: "Delhi NCR / Dwarka",
    coordinates: { lat: 28.5921, lng: 77.046, x: 48, y: 22 },
    baseRisk: 78,
    floodRisk: 44,
    pollutionRisk: 92,
    safeZoneBoost: 0.07,
    activePartners: 1495,
    liveSignals: {
      rainfallMm: 12,
      tempC: 39,
      aqi: 318,
      curfew: false,
      strike: true,
      systemOutage: false,
      confidence: 0.93,
      forecastEtaHours: 8,
      outageMinutes: 0
    }
  },
  {
    id: "hyd-hitech",
    city: "Hyderabad",
    locality: "HITEC City",
    label: "Hyderabad / HITEC City",
    coordinates: { lat: 17.4435, lng: 78.3772, x: 57, y: 53 },
    baseRisk: 59,
    floodRisk: 39,
    pollutionRisk: 37,
    safeZoneBoost: 0.14,
    activePartners: 1040,
    liveSignals: {
      rainfallMm: 24,
      tempC: 35,
      aqi: 104,
      curfew: false,
      strike: false,
      systemOutage: false,
      confidence: 0.87,
      forecastEtaHours: 20,
      outageMinutes: 0
    }
  },
  {
    id: "chn-velachery",
    city: "Chennai",
    locality: "Velachery",
    label: "Chennai / Velachery",
    coordinates: { lat: 12.9791, lng: 80.218, x: 70, y: 76 },
    baseRisk: 74,
    floodRisk: 86,
    pollutionRisk: 36,
    safeZoneBoost: 0.09,
    activePartners: 920,
    liveSignals: {
      rainfallMm: 79,
      tempC: 34,
      aqi: 94,
      curfew: false,
      strike: false,
      systemOutage: false,
      confidence: 0.9,
      forecastEtaHours: 4,
      outageMinutes: 0
    }
  }
];

export const workers: WorkerProfile[] = [
  {
    id: "wrk-aarav",
    name: "Aarav Patil",
    avatar: "AP",
    platform: "Zomato",
    city: "Bengaluru",
    homeBase: "Mahadevapura",
    zoneId: "blr-whitefield",
    weeklyIncome: 7200,
    workingHours: 54,
    coveragePercent: 0.72,
    lastWeekPremium: 248,
    lastWeekRisk: 71,
    walletBalance: 1840,
    safeZoneDays: 5,
    reliabilityScore: 93
  },
  {
    id: "wrk-sana",
    name: "Sana Khan",
    avatar: "SK",
    platform: "Blinkit",
    city: "Delhi NCR",
    homeBase: "Dwarka",
    zoneId: "del-dwarka",
    weeklyIncome: 6800,
    workingHours: 49,
    coveragePercent: 0.68,
    lastWeekPremium: 232,
    lastWeekRisk: 66,
    walletBalance: 1260,
    safeZoneDays: 3,
    reliabilityScore: 88
  },
  {
    id: "wrk-rhea",
    name: "Rhea Nair",
    avatar: "RN",
    platform: "Swiggy",
    city: "Mumbai",
    homeBase: "Andheri East",
    zoneId: "mum-andheri",
    weeklyIncome: 7600,
    workingHours: 58,
    coveragePercent: 0.74,
    lastWeekPremium: 286,
    lastWeekRisk: 76,
    walletBalance: 2190,
    safeZoneDays: 2,
    reliabilityScore: 90
  },
  {
    id: "wrk-ved",
    name: "Ved Reddy",
    avatar: "VR",
    platform: "Amazon Flex",
    city: "Hyderabad",
    homeBase: "Madhapur",
    zoneId: "hyd-hitech",
    weeklyIncome: 8100,
    workingHours: 46,
    coveragePercent: 0.64,
    lastWeekPremium: 204,
    lastWeekRisk: 54,
    walletBalance: 1520,
    safeZoneDays: 8,
    reliabilityScore: 79
  },
  {
    id: "wrk-ishita",
    name: "Ishita Raman",
    avatar: "IR",
    platform: "Zepto",
    city: "Chennai",
    homeBase: "Velachery",
    zoneId: "chn-velachery",
    weeklyIncome: 6300,
    workingHours: 44,
    coveragePercent: 0.7,
    lastWeekPremium: 219,
    lastWeekRisk: 63,
    walletBalance: 990,
    safeZoneDays: 4,
    reliabilityScore: 91
  }
];

export const claims: Claim[] = [
  {
    id: "clm-103",
    workerId: "wrk-aarav",
    zoneId: "blr-whitefield",
    triggerType: "heavy_rain",
    triggeredAt: "2026-04-02T08:10:00.000Z",
    status: "paid",
    payoutAmount: 2420,
    confidence: 0.95,
    eventSummary: "Rainfall crossed 82 mm and route shutdown index hit 0.71 in Whitefield.",
    source: "weather_api"
  },
  {
    id: "clm-104",
    workerId: "wrk-sana",
    zoneId: "del-dwarka",
    triggerType: "air_pollution",
    triggeredAt: "2026-04-01T12:45:00.000Z",
    status: "paid",
    payoutAmount: 1890,
    confidence: 0.93,
    eventSummary: "AQI sustained above 300 for 5.5 hours during peak delivery window.",
    source: "aqi_feed"
  },
  {
    id: "clm-105",
    workerId: "wrk-ved",
    zoneId: "hyd-hitech",
    triggerType: "system_outage",
    triggeredAt: "2026-03-31T17:20:00.000Z",
    status: "held",
    payoutAmount: 980,
    confidence: 0.78,
    eventSummary: "Marketplace dispatch outage detected, but worker telemetry needs fraud review.",
    source: "ops_intel",
    duplicateGroup: "dup-hyd-001"
  }
];

export const walletTransactions: WalletTransaction[] = [
  {
    id: "txn-001",
    workerId: "wrk-aarav",
    kind: "premium_debit",
    amount: 275,
    provider: "RazorpayX Sandbox",
    occurredAt: "2026-04-01T06:30:00.000Z",
    note: "Weekly protection activated"
  },
  {
    id: "txn-002",
    workerId: "wrk-aarav",
    kind: "claim_credit",
    amount: 2420,
    provider: "RazorpayX Sandbox",
    occurredAt: "2026-04-02T09:05:00.000Z",
    note: "Heavy rain parametric payout"
  },
  {
    id: "txn-003",
    workerId: "wrk-sana",
    kind: "claim_credit",
    amount: 1890,
    provider: "RazorpayX Sandbox",
    occurredAt: "2026-04-01T13:20:00.000Z",
    note: "AQI disruption payout"
  },
  {
    id: "txn-004",
    workerId: "wrk-rhea",
    kind: "premium_debit",
    amount: 325,
    provider: "RazorpayX Sandbox",
    occurredAt: "2026-04-01T07:15:00.000Z",
    note: "Mumbai high-risk weekly cover"
  }
];

export const notifications: NotificationItem[] = [
  {
    id: "ntf-001",
    workerId: "wrk-aarav",
    title: "System outage risk building",
    body: "Dispatch latency in Whitefield is trending 32% above normal. Your cover remains active.",
    level: "warning",
    createdAt: "2026-04-03T09:15:00.000Z"
  },
  {
    id: "ntf-002",
    workerId: "wrk-aarav",
    title: "Payout settled",
    body: "₹2,420 was pushed to your worker wallet after the rain trigger crossed threshold.",
    level: "success",
    createdAt: "2026-04-02T09:08:00.000Z"
  },
  {
    id: "ntf-003",
    workerId: "wrk-sana",
    title: "AQI alert remains elevated",
    body: "Dwarka is still above the safe AQI band. Premiums may stay elevated next week.",
    level: "critical",
    createdAt: "2026-04-03T08:20:00.000Z"
  },
  {
    id: "ntf-004",
    title: "Fraud queue updated",
    body: "Two claims were routed for duplicate-device review in the admin console.",
    level: "info",
    createdAt: "2026-04-03T07:40:00.000Z"
  }
];

export const fraudSignals: FraudSignal[] = [
  {
    id: "frd-001",
    workerId: "wrk-ved",
    spoofingProbability: 0.81,
    impossibleTravelKm: 22,
    duplicateClaims: 1,
    routeConsistency: 0.31,
    deviceSwaps: 2,
    lastSeenZoneId: "hyd-hitech",
    notes: [
      "Device ping jumped from Madhapur to airport corridor within 9 minutes.",
      "Two devices authenticated against the same account during outage window."
    ]
  },
  {
    id: "frd-002",
    workerId: "wrk-rhea",
    spoofingProbability: 0.18,
    impossibleTravelKm: 4,
    duplicateClaims: 0,
    routeConsistency: 0.83,
    deviceSwaps: 0,
    lastSeenZoneId: "mum-andheri",
    notes: ["Low anomaly pattern. Behaviour matches platform route density."]
  },
  {
    id: "frd-003",
    workerId: "wrk-sana",
    spoofingProbability: 0.42,
    impossibleTravelKm: 8,
    duplicateClaims: 2,
    routeConsistency: 0.58,
    deviceSwaps: 1,
    lastSeenZoneId: "del-dwarka",
    notes: [
      "Two AQI-triggered events occurred within 36 hours.",
      "Needs duplicate suppression review, not a hard fail."
    ]
  }
];
