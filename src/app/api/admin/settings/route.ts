import { NextResponse } from "next/server";

import { getHotelById, updateHotel } from "@/lib/hotel-service";

export async function GET(request: Request) {
  const hotelId = new URL(request.url).searchParams.get("hotelId");

  if (!hotelId) {
    return NextResponse.json({ error: "hotelId is required." }, { status: 400 });
  }

  const hotel = getHotelById(hotelId);
  return NextResponse.json(hotel);
}

export async function PATCH(request: Request) {
  const hotelId = new URL(request.url).searchParams.get("hotelId");

  if (!hotelId) {
    return NextResponse.json({ error: "hotelId is required." }, { status: 400 });
  }

  try {
    const payload = (await request.json()) as Record<string, string>;
    return NextResponse.json(updateHotel(hotelId, payload));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Update failed." },
      { status: 400 },
    );
  }
}
