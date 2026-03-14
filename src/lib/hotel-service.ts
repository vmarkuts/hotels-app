import { eachDayOfInterval, format, differenceInCalendarDays } from "date-fns";

import { getDemoStore } from "@/lib/demo-store";
import type {
  AvailabilityEntry,
  Booking,
  BookingPayload,
  Hotel,
  HotelAdminApplication,
  RoomType,
  SearchFilters,
} from "@/lib/types";

export function listPublishedHotels(filters: SearchFilters = {}) {
  const { hotels } = getDemoStore();
  const normalizedCity = filters.city?.trim().toLowerCase();

  return hotels.filter((hotel) => {
    if (!hotel.published) {
      return false;
    }

    if (normalizedCity && !hotel.city.toLowerCase().includes(normalizedCity)) {
      return false;
    }

    return true;
  });
}

export function getHotelBySlug(slug: string) {
  const { hotels } = getDemoStore();
  return hotels.find((hotel) => hotel.slug === slug) ?? null;
}

export function getHotelById(hotelId: string) {
  const { hotels } = getDemoStore();
  return hotels.find((hotel) => hotel.id === hotelId) ?? null;
}

export function getRoomTypesByHotel(hotelId: string) {
  const { roomTypes } = getDemoStore();
  return roomTypes.filter((roomType) => roomType.hotelId === hotelId && roomType.published);
}

export function getRoomTypeById(roomTypeId: string) {
  const { roomTypes } = getDemoStore();
  return roomTypes.find((roomType) => roomType.id === roomTypeId) ?? null;
}

export function getAvailabilityForRange(roomTypeId: string, checkIn: string, checkOut: string) {
  const { availability } = getDemoStore();
  const dates = eachDayOfInterval({
    start: new Date(checkIn),
    end: new Date(new Date(checkOut).getTime() - 24 * 60 * 60 * 1000),
  }).map((date) => format(date, "yyyy-MM-dd"));

  return availability.filter(
    (entry) => entry.roomTypeId === roomTypeId && dates.includes(entry.date),
  );
}

export function getDisplayedRate(roomType: RoomType, entries: AvailabilityEntry[]) {
  return entries[0]?.priceOverride ?? roomType.basePrice;
}

export function createBooking(payload: BookingPayload): Booking {
  const store = getDemoStore();
  const roomType = store.roomTypes.find((candidate) => candidate.id === payload.roomTypeId);

  if (!roomType) {
    throw new Error("Room type was not found.");
  }

  const nights = differenceInCalendarDays(new Date(payload.checkOut), new Date(payload.checkIn));

  if (nights <= 0) {
    throw new Error("Check-out must be after check-in.");
  }

  const entries = getAvailabilityForRange(payload.roomTypeId, payload.checkIn, payload.checkOut);

  if (entries.length !== nights) {
    throw new Error("Availability does not cover the full stay.");
  }

  if (entries.some((entry) => entry.availableUnits < 1)) {
    throw new Error("No inventory remains for the selected stay.");
  }

  for (const entry of entries) {
    const storeEntry = store.availability.find((candidate) => candidate.id === entry.id);

    if (storeEntry) {
      storeEntry.availableUnits -= 1;
    }
  }

  const nightlyRate = getDisplayedRate(roomType, entries);
  const booking: Booking = {
    id: crypto.randomUUID(),
    guestId: payload.guestId,
    hotelId: payload.hotelId,
    roomTypeId: payload.roomTypeId,
    checkIn: payload.checkIn,
    checkOut: payload.checkOut,
    nights,
    nightlyRate,
    totalAmount: nightlyRate * nights,
    bookingStatus: "confirmed",
    paymentStatus: "unavailable",
    guest: payload.guest,
    createdAt: new Date().toISOString(),
  };

  store.bookings.unshift(booking);

  return booking;
}

export function listBookingsByGuest(guestId: string) {
  const { bookings } = getDemoStore();
  return bookings.filter((booking) => booking.guestId === guestId);
}

export function listBookingsByHotel(hotelId: string) {
  const { bookings } = getDemoStore();
  return bookings.filter((booking) => booking.hotelId === hotelId);
}

export function getBookingById(bookingId: string) {
  const { bookings } = getDemoStore();
  return bookings.find((booking) => booking.id === bookingId) ?? null;
}

export function createHotelAdminApplication(
  payload: Omit<HotelAdminApplication, "id" | "status" | "createdAt" | "notes">,
) {
  const store = getDemoStore();
  const application: HotelAdminApplication = {
    id: crypto.randomUUID(),
    ...payload,
    status: "on_hold",
    createdAt: new Date().toISOString(),
    notes: "Awaiting operations review.",
  };

  store.applications.unshift(application);
  return application;
}

export function listApplications() {
  return getDemoStore().applications;
}

export function getAdminMetrics(hotelId: string) {
  const bookings = listBookingsByHotel(hotelId);

  return {
    bookings: bookings.length,
    confirmed: bookings.filter((booking) => booking.bookingStatus === "confirmed").length,
    revenue: bookings.reduce((total, booking) => total + booking.totalAmount, 0),
    upcomingNights: bookings.reduce((total, booking) => total + booking.nights, 0),
  };
}

export function updateHotel(hotelId: string, payload: Partial<Hotel>) {
  const store = getDemoStore();
  const hotel = store.hotels.find((candidate) => candidate.id === hotelId);

  if (!hotel) {
    throw new Error("Hotel not found.");
  }

  Object.assign(hotel, payload);

  return hotel;
}

export function upsertRoomType(payload: Partial<RoomType> & { hotelId: string }) {
  const store = getDemoStore();
  const existing = payload.id
    ? store.roomTypes.find((candidate) => candidate.id === payload.id)
    : null;

  if (existing) {
    Object.assign(existing, payload);
    return existing;
  }

  const roomType: RoomType = {
    id: crypto.randomUUID(),
    hotelId: payload.hotelId,
    title: payload.title ?? "New Room Type",
    summary: payload.summary ?? "",
    occupancy: payload.occupancy ?? 2,
    quantity: payload.quantity ?? 1,
    basePrice: payload.basePrice ?? 200,
    size: payload.size ?? "24m2",
    amenities: payload.amenities ?? [],
    images: payload.images ?? [],
    published: payload.published ?? true,
    featured: false,
  };

  store.roomTypes.unshift(roomType);
  return roomType;
}

export function updateAvailability(entryId: string, payload: Partial<AvailabilityEntry>) {
  const store = getDemoStore();
  const entry = store.availability.find((candidate) => candidate.id === entryId);

  if (!entry) {
    throw new Error("Availability entry not found.");
  }

  Object.assign(entry, payload);
  return entry;
}

export function updateBookingStatus(bookingId: string, status: Booking["bookingStatus"]) {
  const store = getDemoStore();
  const booking = store.bookings.find((candidate) => candidate.id === bookingId);

  if (!booking) {
    throw new Error("Booking not found.");
  }

  booking.bookingStatus = status;
  return booking;
}
