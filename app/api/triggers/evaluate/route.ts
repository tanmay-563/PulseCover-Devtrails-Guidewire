import { NextResponse } from "next/server";

import { evaluateParametricTriggers } from "@/lib/services/platform-service";

export async function GET() {
  const claims = evaluateParametricTriggers();

  return NextResponse.json({
    generatedAt: "2026-04-03T10:05:00.000Z",
    claims
  });
}
