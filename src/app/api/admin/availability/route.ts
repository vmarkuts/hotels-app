import { NextResponse } from "next/server";

import { getDemoStore } from "@/lib/demo-store";
import { updateAvailability } from "@/lib/hotel-service";

export async function GET(request: Request) {
  const hotelId = new URL(request.url).searchParams.get("hotelId");

  if (!hotelId) {
    return NextResponse.json({ error: "hotelId is required." }, { status: 400 });
  }

  return NextResponse.json(
    getDemoStore().availability
      .filter((entry) => entry.hotelId === hotelId)
      .sort((left, right) => left.date.localeCompare(right.date)),
  );
}

export async function PATCH(request: Request) {
  try {
    const payload = (await request.json()) as {
      entryId: string;
      availableUnits?: number;
      priceOverride?: number;
    };
    return NextResponse.json(
      updateAvailability(payload.entryId, {
        availableUnits: payload.availableUnits,
        priceOverride: payload.priceOverride,
      }),
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Availability update failed." },
      { status: 400 },
    );
  }
}
