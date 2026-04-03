import { NextResponse } from "next/server";

import { getAdminOverview } from "@/lib/services/platform-service";

export async function GET() {
  return NextResponse.json(getAdminOverview());
}
