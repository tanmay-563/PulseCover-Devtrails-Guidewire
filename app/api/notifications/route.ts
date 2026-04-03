import { NextResponse } from "next/server";

import { getNotifications } from "@/lib/services/platform-service";

export async function GET(request: Request) {
  const workerId = new URL(request.url).searchParams.get("workerId") ?? undefined;
  return NextResponse.json({
    notifications: getNotifications(workerId)
  });
}
