import { NextResponse } from "next/server";
import { z } from "zod";

import { createHotelAdminApplication } from "@/lib/hotel-service";

const applicationSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  hotelName: z.string().min(1),
  city: z.string().min(1),
  message: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const payload = applicationSchema.parse(await request.json());
    const application = createHotelAdminApplication(payload);
    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Application failed." },
      { status: 400 },
    );
  }
}
