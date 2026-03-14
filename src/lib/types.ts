export type Locale = "en" | "de" | "fr";
export type ThemeMode = "light" | "dark" | "system";
export type UserRole = "guest" | "hotel_admin";
export type ApplicationStatus = "on_hold" | "approved" | "rejected";
export type BookingStatus = "confirmed" | "cancelled" | "completed";
export type PaymentStatus = "unavailable" | "unpaid";

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  hotelId?: string;
  status?: "active" | "on_hold";
};

export type Hotel = {
  id: string;
  slug: string;
  name: string;
  city: string;
  country: string;
  heroImage: string;
  gallery: string[];
  tagline: string;
  description: string;
  amenities: string[];
  address: string;
  contactEmail: string;
  published: boolean;
  highlight: string;
  policies: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
  };
};

export type RoomType = {
  id: string;
  hotelId: string;
  title: string;
  summary: string;
  occupancy: number;
  quantity: number;
  basePrice: number;
  size: string;
  amenities: string[];
  images: string[];
  featured?: boolean;
  published: boolean;
};

export type AvailabilityEntry = {
  id: string;
  hotelId: string;
  roomTypeId: string;
  date: string;
  availableUnits: number;
  priceOverride?: number;
};

export type GuestSnapshot = {
  name: string;
  email: string;
  phone: string;
  guests: number;
};

export type Booking = {
  id: string;
  guestId: string;
  hotelId: string;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalAmount: number;
  nightlyRate: number;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  guest: GuestSnapshot;
  createdAt: string;
};

export type HotelAdminApplication = {
  id: string;
  name: string;
  email: string;
  phone: string;
  hotelName: string;
  city: string;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
  notes: string;
};

export type SearchFilters = {
  city?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
};

export type BookingPayload = {
  guestId: string;
  hotelId: string;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  guest: GuestSnapshot;
};
