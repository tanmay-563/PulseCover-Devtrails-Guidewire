import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    amount?: number;
    platform?: string;
    zoneId?: string;
  };

  if (!body.amount) {
    return NextResponse.json({ error: "Amount is required for checkout simulation." }, { status: 400 });
  }

  return NextResponse.json({
    provider: "RazorpayX Sandbox",
    amount: Number(body.amount),
    reference: `rzp_demo_${body.zoneId ?? "zone"}_${Math.round(Number(body.amount))}`,
    status: "created",
    activatedPlatform: body.platform ?? "Unknown"
  });
}
