import { NextResponse } from "next/server";

import { platforms, zones } from "@/lib/mock/data";
import { createQuote } from "@/lib/services/platform-service";

export async function GET() {
  return NextResponse.json({
    name: "PulseCover Quote API",
    platforms,
    zones
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    platform?: string;
    zoneId?: string;
    weeklyIncome?: number;
    workingHours?: number;
    coveragePercent?: number;
    lastWeekPremium?: number;
    lastWeekRisk?: number;
  };

  if (!body.platform || !body.zoneId || !body.weeklyIncome || !body.workingHours || !body.coveragePercent) {
    return NextResponse.json({ error: "Missing quote payload fields." }, { status: 400 });
  }

  const quote = createQuote(
    {
      platform: body.platform as (typeof platforms)[number],
      zoneId: body.zoneId,
      weeklyIncome: Number(body.weeklyIncome),
      workingHours: Number(body.workingHours),
      coveragePercent: Number(body.coveragePercent)
    },
    body.lastWeekPremium
      ? {
          premium: Number(body.lastWeekPremium),
          riskScore: Number(body.lastWeekRisk ?? 0)
        }
      : undefined
  );

  return NextResponse.json({ quote });
}
