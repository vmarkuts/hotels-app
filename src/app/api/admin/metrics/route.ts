import { NextResponse } from "next/server";

import { getAdminMetrics } from "@/lib/hotel-service";

export async function GET(request: Request) {
  const hotelId = new URL(request.url).searchParams.get("hotelId");

  if (!hotelId) {
    return NextResponse.json({ error: "hotelId is required." }, { status: 400 });
  }

  return NextResponse.json(getAdminMetrics(hotelId));
}
