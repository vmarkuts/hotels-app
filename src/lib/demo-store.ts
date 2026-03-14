import { demoApplications, demoAvailability, demoBookings, demoHotels, demoRoomTypes, demoUsers } from "@/data/demo-data";
import type { AvailabilityEntry, Booking, Hotel, HotelAdminApplication, RoomType, UserProfile } from "@/lib/types";

type DemoStore = {
  hotels: Hotel[];
  roomTypes: RoomType[];
  availability: AvailabilityEntry[];
  bookings: Booking[];
  applications: HotelAdminApplication[];
  users: UserProfile[];
};

declare global {
  var __HOTELS_APP_STORE__: DemoStore | undefined;
}

function cloneStore(): DemoStore {
  return {
    hotels: structuredClone(demoHotels),
    roomTypes: structuredClone(demoRoomTypes),
    availability: structuredClone(demoAvailability),
    bookings: structuredClone(demoBookings),
    applications: structuredClone(demoApplications),
    users: structuredClone(demoUsers),
  };
}

export function getDemoStore() {
  if (!globalThis.__HOTELS_APP_STORE__) {
    globalThis.__HOTELS_APP_STORE__ = cloneStore();
  }

  return globalThis.__HOTELS_APP_STORE__;
}

export function resetDemoStore() {
  globalThis.__HOTELS_APP_STORE__ = cloneStore();
}
