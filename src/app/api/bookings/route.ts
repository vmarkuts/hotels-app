import { NextResponse } from "next/server";
import { z } from "zod";

import { createBooking, listBookingsByGuest, listBookingsByHotel } from "@/lib/hotel-service";

const bookingSchema = z.object({
  guestId: z.string().min(1),
  hotelId: z.string().min(1),
  roomTypeId: z.string().min(1),
  checkIn: z.string().min(1),
  checkOut: z.string().min(1),
  guest: z.object({
    name: z.string().min(1),
    email: z.email(),
    phone: z.string().min(1),
    guests: z.number().min(1),
  }),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const guestId = searchParams.get("guestId");
  const hotelId = searchParams.get("hotelId");

  if (guestId) {
    return NextResponse.json(listBookingsByGuest(guestId));
  }

  if (hotelId) {
    return NextResponse.json(listBookingsByHotel(hotelId));
  }

  return NextResponse.json([]);
}

export async function POST(request: Request) {
  try {
    const payload = bookingSchema.parse(await request.json());
    const booking = createBooking(payload);
    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Booking failed." },
      { status: 400 },
    );
  }
}
