export type Platform =
  | "Zomato"
  | "Swiggy"
  | "Zepto"
  | "Amazon Flex"
  | "Blinkit";

export type TriggerType =
  | "heavy_rain"
  | "air_pollution"
  | "curfew"
  | "strike"
  | "system_outage"
  | "heatwave";

export type NotificationLevel = "info" | "warning" | "success" | "critical";
export type ClaimStatus = "queued" | "paid" | "held";
export type FraudSeverity = "low" | "medium" | "high" | "critical";

export interface Zone {
  id: string;
  city: string;
  locality: string;
  label: string;
  coordinates: {
    lat: number;
    lng: number;
    x: number;
    y: number;
  };
  baseRisk: number;
  floodRisk: number;
  pollutionRisk: number;
  safeZoneBoost: number;
  activePartners: number;
  liveSignals: {
    rainfallMm: number;
    tempC: number;
    aqi: number;
    curfew: boolean;
    strike: boolean;
    systemOutage: boolean;
    confidence: number;
    forecastEtaHours: number;
    outageMinutes: number;
  };
}

export interface WorkerProfile {
  id: string;
  name: string;
  avatar: string;
  platform: Platform;
  city: string;
  homeBase: string;
  zoneId: string;
  weeklyIncome: number;
  workingHours: number;
  coveragePercent: number;
  lastWeekPremium: number;
  lastWeekRisk: number;
  walletBalance: number;
  safeZoneDays: number;
  reliabilityScore: number;
}

export interface QuoteInput {
  platform: Platform;
  zoneId: string;
  weeklyIncome: number;
  workingHours: number;
  coveragePercent: number;
}

export interface RiskDriver {
  label: string;
  impact: number;
  tone: "positive" | "negative";
}

export interface ForecastTrigger {
  trigger: TriggerType;
  probability: number;
  threshold: string;
}

export interface TriggerStatus {
  trigger: TriggerType;
  active: boolean;
  label: string;
  threshold: string;
  observedValue: string;
  payoutFactor: number;
}

export interface QuoteOutput {
  riskScore: number;
  premium: number;
  coverageAmount: number;
  payoutCap: number;
  volatilityBand: "Low" | "Moderate" | "Elevated" | "Severe";
  explanation: string[];
  riskDrivers: RiskDriver[];
  forecast: ForecastTrigger[];
  triggerStatus: TriggerStatus[];
  premiumChange: number;
  premiumDeltaLabel: string;
}

export interface PolicyWindow {
  id: string;
  workerId: string;
  startsAt: string;
  endsAt: string;
  premium: number;
  coverageAmount: number;
  protectedIncome: number;
  supportedTriggers: TriggerType[];
  status: "active" | "expired";
}

export interface Claim {
  id: string;
  workerId: string;
  zoneId: string;
  triggerType: TriggerType;
  triggeredAt: string;
  status: ClaimStatus;
  payoutAmount: number;
  confidence: number;
  eventSummary: string;
  source: "weather_api" | "aqi_feed" | "ops_intel";
  duplicateGroup?: string;
}

export interface WalletTransaction {
  id: string;
  workerId: string;
  kind: "premium_debit" | "claim_credit";
  amount: number;
  provider: string;
  occurredAt: string;
  note: string;
}

export interface NotificationItem {
  id: string;
  workerId?: string;
  title: string;
  body: string;
  level: NotificationLevel;
  createdAt: string;
}

export interface FraudSignal {
  id: string;
  workerId: string;
  spoofingProbability: number;
  impossibleTravelKm: number;
  duplicateClaims: number;
  routeConsistency: number;
  deviceSwaps: number;
  lastSeenZoneId: string;
  notes: string[];
}

export interface FraudAlert {
  id: string;
  workerId: string;
  claimId?: string;
  severity: FraudSeverity;
  score: number;
  title: string;
  description: string;
  suggestedAction: string;
  createdAt: string;
}

export interface PayoutSimulation {
  provider: string;
  reference: string;
  etaMinutes: number;
  status: "processing" | "paid";
  amount: number;
  destination: "worker_wallet";
}

export interface WorkerDashboard {
  worker: WorkerProfile;
  zone: Zone;
  quote: QuoteOutput;
  activePolicy: PolicyWindow;
  claims: Claim[];
  notifications: NotificationItem[];
  wallet: WalletTransaction[];
  payoutSimulation: PayoutSimulation;
  trend: number[];
  safeZoneReward: {
    streak: number;
    savings: number;
    tier: string;
  };
}

export interface HeatmapRow {
  trigger: TriggerType;
  cells: Array<{
    zoneId: string;
    label: string;
    score: number;
  }>;
}

export interface AdminOverview {
  metrics: Array<{
    label: string;
    value: string;
    detail: string;
  }>;
  zones: Array<{
    zone: Zone;
    score: number;
    forecastLift: number;
    activeTriggers: TriggerStatus[];
  }>;
  fraudAlerts: FraudAlert[];
  historicalClaims: Claim[];
  triggeredClaims: Claim[];
  heatmap: HeatmapRow[];
  lossRatioSeries: number[];
  nextWeekNarrative: string[];
}
