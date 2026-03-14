import { NextResponse } from "next/server";

import { getRoomTypesByHotel, upsertRoomType } from "@/lib/hotel-service";

export async function GET(request: Request) {
  const hotelId = new URL(request.url).searchParams.get("hotelId");

  if (!hotelId) {
    return NextResponse.json({ error: "hotelId is required." }, { status: 400 });
  }

  return NextResponse.json(getRoomTypesByHotel(hotelId));
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;
    return NextResponse.json(upsertRoomType(payload as never), { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Room type update failed." },
      { status: 400 },
    );
  }
}
