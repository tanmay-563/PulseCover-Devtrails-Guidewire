import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { TriggerType } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function roundToNearest(value: number, step: number) {
  return Math.round(value / step) * step;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function formatTriggerLabel(trigger: TriggerType) {
  const labels: Record<TriggerType, string> = {
    heavy_rain: "Heavy Rain",
    air_pollution: "Air Pollution",
    curfew: "Curfew",
    strike: "Strike",
    system_outage: "System Outage",
    heatwave: "Heatwave"
  };

  return labels[trigger];
}
