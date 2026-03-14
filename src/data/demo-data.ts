import { addDays, format } from "date-fns";

import type {
  AvailabilityEntry,
  Booking,
  Hotel,
  HotelAdminApplication,
  RoomType,
  UserProfile,
} from "@/lib/types";

const today = new Date();

export const demoHotels: Hotel[] = [
  {
    id: "hotel-alpine",
    slug: "alpine-atlas",
    name: "Alpine Atlas House",
    city: "Zurich",
    country: "Switzerland",
    heroImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "A quiet city retreat framed like an editorial suite.",
    description:
      "Alpine Atlas House blends sculptural interiors, calm materials, and panoramic city access for guests who want a slower stay without losing proximity.",
    amenities: ["Spa access", "Breakfast salon", "Airport transfer", "Concierge", "Late checkout"],
    address: "12 Lindenhof Terrace, Zurich",
    contactEmail: "stay@alpineatlas.house",
    published: true,
    highlight: "Best for design-led city stays with spa time.",
    policies: {
      checkIn: "15:00",
      checkOut: "11:00",
      cancellation: "Free up to 72 hours before arrival",
    },
  },
  {
    id: "hotel-rivage",
    slug: "rivage-noir",
    name: "Rivage Noir",
    city: "Nice",
    country: "France",
    heroImage:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Mediterranean nights, lacquered in deep blue and brass.",
    description:
      "Rivage Noir is built for weekend escapes with sea-view suites, high-contrast interiors, and a sunset terrace that anchors the entire property.",
    amenities: ["Sea-view bar", "Rooftop pool", "Private beach access", "Wellness deck", "Valet"],
    address: "4 Quai du Soleil, Nice",
    contactEmail: "bonjour@rivage-noir.fr",
    published: true,
    highlight: "Best for couples and coastal short breaks.",
    policies: {
      checkIn: "14:00",
      checkOut: "12:00",
      cancellation: "Free up to 48 hours before arrival",
    },
  },
  {
    id: "hotel-brick",
    slug: "brick-harbor-lofts",
    name: "Brick Harbor Lofts",
    city: "Hamburg",
    country: "Germany",
    heroImage:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80",
    ],
    tagline: "Industrial loft rooms on the warehouse waterfront.",
    description:
      "Brick Harbor Lofts leans into warehouse textures, oversized windows, and highly functional room layouts for long weekends and remote stays.",
    amenities: ["Work lounge", "Canal bikes", "Self check-in", "Gym studio", "Pet friendly"],
    address: "18 Hafenkante, Hamburg",
    contactEmail: "dock@brickharbor.de",
    published: true,
    highlight: "Best for remote workers and short urban retreats.",
    policies: {
      checkIn: "15:00",
      checkOut: "11:00",
      cancellation: "Free up to 24 hours before arrival",
    },
  },
];

export const demoRoomTypes: RoomType[] = [
  {
    id: "room-atlas-suite",
    hotelId: "hotel-alpine",
    title: "Atlas Suite",
    summary: "Layered textures, balcony seating, and a marble shower.",
    occupancy: 2,
    quantity: 4,
    basePrice: 340,
    size: "42m2",
    amenities: ["Balcony", "Espresso bar", "Rain shower", "King bed"],
    images: [demoHotels[0].gallery[0]],
    featured: true,
    published: true,
  },
  {
    id: "room-atlas-studio",
    hotelId: "hotel-alpine",
    title: "Atlas Studio",
    summary: "Compact city room with warm oak detailing.",
    occupancy: 2,
    quantity: 6,
    basePrice: 210,
    size: "26m2",
    amenities: ["Queen bed", "Desk", "Monsoon shower"],
    images: [demoHotels[0].gallery[1]],
    published: true,
  },
  {
    id: "room-rivage-terrace",
    hotelId: "hotel-rivage",
    title: "Terrace Chamber",
    summary: "Sea-line views and a private brass-rimmed terrace.",
    occupancy: 2,
    quantity: 3,
    basePrice: 390,
    size: "38m2",
    amenities: ["Terrace", "Lounge seating", "King bed", "Sea view"],
    images: [demoHotels[1].gallery[0]],
    featured: true,
    published: true,
  },
  {
    id: "room-rivage-salon",
    hotelId: "hotel-rivage",
    title: "Salon Room",
    summary: "Velvet corners, compact footprint, direct roof access.",
    occupancy: 2,
    quantity: 5,
    basePrice: 245,
    size: "24m2",
    amenities: ["Queen bed", "Rooftop access", "Mini bar"],
    images: [demoHotels[1].gallery[1]],
    published: true,
  },
  {
    id: "room-brick-loft",
    hotelId: "hotel-brick",
    title: "Canal Loft",
    summary: "Warehouse ceiling height with worktable and lounge zone.",
    occupancy: 3,
    quantity: 4,
    basePrice: 280,
    size: "36m2",
    amenities: ["Workspace", "Sofa nook", "King bed", "Canal view"],
    images: [demoHotels[2].gallery[0]],
    featured: true,
    published: true,
  },
  {
    id: "room-brick-atelier",
    hotelId: "hotel-brick",
    title: "Atelier Room",
    summary: "Functional room built for longer productive stays.",
    occupancy: 2,
    quantity: 7,
    basePrice: 195,
    size: "28m2",
    amenities: ["Desk", "Queen bed", "Kitchenette"],
    images: [demoHotels[2].gallery[1]],
    published: true,
  },
];

function buildAvailability() {
  const entries: AvailabilityEntry[] = [];

  for (const roomType of demoRoomTypes) {
    for (let index = 0; index < 90; index += 1) {
      const date = format(addDays(today, index), "yyyy-MM-dd");
      const weekend = [5, 6].includes(addDays(today, index).getDay());
      entries.push({
        id: `${roomType.id}-${date}`,
        hotelId: roomType.hotelId,
        roomTypeId: roomType.id,
        date,
        availableUnits: Math.max(1, roomType.quantity - (index % 3 === 0 ? 1 : 0)),
        priceOverride: weekend ? roomType.basePrice + 35 : undefined,
      });
    }
  }

  return entries;
}

export const demoAvailability = buildAvailability();

export const demoUsers: UserProfile[] = [
  {
    id: "guest-demo",
    email: "guest@stayfolio.app",
    name: "Lina Guest",
    role: "guest",
    status: "active",
  },
  {
    id: "admin-alpine",
    email: "admin@alpineatlas.house",
    name: "Noah Atlas",
    role: "hotel_admin",
    hotelId: "hotel-alpine",
    status: "active",
  },
];

export const demoBookings: Booking[] = [
  {
    id: "booking-demo-1",
    guestId: "guest-demo",
    hotelId: "hotel-rivage",
    roomTypeId: "room-rivage-terrace",
    checkIn: format(addDays(today, 7), "yyyy-MM-dd"),
    checkOut: format(addDays(today, 10), "yyyy-MM-dd"),
    nights: 3,
    totalAmount: 1170,
    nightlyRate: 390,
    bookingStatus: "confirmed",
    paymentStatus: "unavailable",
    guest: {
      name: "Lina Guest",
      email: "guest@stayfolio.app",
      phone: "+49 151 0000000",
      guests: 2,
    },
    createdAt: new Date().toISOString(),
  },
];

export const demoApplications: HotelAdminApplication[] = [
  {
    id: "application-demo-1",
    name: "Marta Weiss",
    email: "marta@brickharbor.de",
    phone: "+49 40 555 1000",
    hotelName: "Brick Harbor Lofts",
    city: "Hamburg",
    message: "We need a modern direct booking and operations surface.",
    status: "on_hold",
    createdAt: new Date().toISOString(),
    notes: "Follow up within two business days.",
  },
];
