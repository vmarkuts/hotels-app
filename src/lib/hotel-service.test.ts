import { addDays, format } from "date-fns";
import { describe, expect, it } from "vitest";

import { createBooking, createHotelAdminApplication, getRoomTypeById, listBookingsByGuest, listPublishedHotels } from "@/lib/hotel-service";

describe("hotel-service", () => {
  it("filters published hotels by city", () => {
    const hotels = listPublishedHotels({ city: "zur" });
    expect(hotels).toHaveLength(1);
    expect(hotels[0]?.slug).toBe("alpine-atlas");
  });

  it("creates a booking and stores it under the guest", () => {
    const roomType = getRoomTypeById("room-atlas-suite");
    expect(roomType).not.toBeNull();

    const checkIn = format(addDays(new Date(), 15), "yyyy-MM-dd");
    const checkOut = format(addDays(new Date(), 18), "yyyy-MM-dd");

    const booking = createBooking({
      guestId: "guest-demo",
      hotelId: "hotel-alpine",
      roomTypeId: "room-atlas-suite",
      checkIn,
      checkOut,
      guest: {
        name: "Lina Guest",
        email: "guest@stayfolio.app",
        phone: "+49 151 0000000",
        guests: 2,
      },
    });

    expect(booking.paymentStatus).toBe("unavailable");
    expect(listBookingsByGuest("guest-demo").some((item) => item.id === booking.id)).toBe(true);
  });

  it("rejects invalid date ranges", () => {
    expect(() =>
      createBooking({
        guestId: "guest-demo",
        hotelId: "hotel-alpine",
        roomTypeId: "room-atlas-suite",
        checkIn: "2026-08-10",
        checkOut: "2026-08-10",
        guest: {
          name: "Lina Guest",
          email: "guest@stayfolio.app",
          phone: "+49 151 0000000",
          guests: 2,
        },
      }),
    ).toThrow("Check-out must be after check-in.");
  });

  it("creates on-hold hotel admin applications", () => {
    const application = createHotelAdminApplication({
      name: "Marta Weiss",
      email: "marta@brickharbor.de",
      phone: "+49 40 555 1000",
      hotelName: "Brick Harbor Lofts",
      city: "Hamburg",
      message: "We need a modern booking stack.",
    });

    expect(application.status).toBe("on_hold");
  });
});
