import { NextResponse } from "next/server";
import { z } from "zod";

import { updateBookingStatus } from "@/lib/hotel-service";

const schema = z.object({
  status: z.enum(["confirmed", "cancelled", "completed"]),
});

type BookingStatusRouteProps = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: BookingStatusRouteProps) {
  try {
    const { id } = await params;
    const payload = schema.parse(await request.json());
    return NextResponse.json(updateBookingStatus(id, payload.status));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Booking update failed." },
      { status: 400 },
    );
  }
}
