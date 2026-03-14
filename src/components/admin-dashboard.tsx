"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/providers";
import { AdminGate } from "@/components/protected-view";
import type { AvailabilityEntry, Booking, Hotel, RoomType } from "@/lib/types";
import { formatMoney } from "@/lib/utils";

type Metrics = {
  bookings: number;
  confirmed: number;
  revenue: number;
  upcomingNights: number;
};

async function readJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  const payload = (await response.json()) as T & { error?: string };

  if (!response.ok && "error" in payload) {
    throw new Error(payload.error);
  }

  return payload;
}

export function AdminDashboard() {
  const { currentUser } = useAuth();
  const hotelId = currentUser?.hotelId;
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [availability, setAvailability] = useState<AvailabilityEntry[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!hotelId) {
      return;
    }

    async function load() {
      const [hotelPayload, roomPayload, availabilityPayload, bookingPayload, metricsPayload] =
        await Promise.all([
          readJson<Hotel>(`/api/admin/settings?hotelId=${hotelId}`),
          readJson<RoomType[]>(`/api/admin/room-types?hotelId=${hotelId}`),
          readJson<AvailabilityEntry[]>(`/api/admin/availability?hotelId=${hotelId}`),
          readJson<Booking[]>(`/api/bookings?hotelId=${hotelId}`),
          readJson<Metrics>(`/api/admin/metrics?hotelId=${hotelId}`),
        ]);

      setHotel(hotelPayload);
      setRoomTypes(roomPayload);
      setAvailability(availabilityPayload.slice(0, 8));
      setBookings(bookingPayload);
      setMetrics(metricsPayload);
    }

    void load();
  }, [hotelId]);

  return (
    <AdminGate message="Sign in with the seeded hotel admin account or your approved Firebase account.">
      <div className="space-y-8">
        <section className="grid gap-4 lg:grid-cols-4">
          {metrics
            ? [
                { label: "Bookings", value: metrics.bookings.toString() },
                { label: "Confirmed", value: metrics.confirmed.toString() },
                { label: "Revenue", value: formatMoney(metrics.revenue) },
                { label: "Upcoming nights", value: metrics.upcomingNights.toString() },
              ].map((card) => (
                <article key={card.label} className="panel">
                  <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">{card.label}</div>
                  <div className="mt-3 font-serif text-4xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">{card.value}</div>
                </article>
              ))
            : null}
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="panel">
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Hotel settings</div>
            {hotel ? (
              <form
                className="mt-6 space-y-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const formData = new FormData(event.currentTarget);
                  const payload = {
                    tagline: String(formData.get("tagline") ?? ""),
                    description: String(formData.get("description") ?? ""),
                    contactEmail: String(formData.get("contactEmail") ?? ""),
                    address: String(formData.get("address") ?? ""),
                  };
                  const updated = await readJson<Hotel>(`/api/admin/settings?hotelId=${hotel.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                  });
                  setHotel(updated);
                  setMessage("Hotel settings saved.");
                }}
              >
                <label className="field">
                  <span>Tagline</span>
                  <input name="tagline" defaultValue={hotel.tagline} />
                </label>
                <label className="field">
                  <span>Description</span>
                  <textarea name="description" defaultValue={hotel.description} rows={5} />
                </label>
                <label className="field">
                  <span>Contact email</span>
                  <input name="contactEmail" type="email" defaultValue={hotel.contactEmail} />
                </label>
                <label className="field">
                  <span>Address</span>
                  <input name="address" defaultValue={hotel.address} />
                </label>
                <button type="submit" className="button-primary">
                  Save settings
                </button>
              </form>
            ) : null}
          </article>

          <article className="panel">
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Add room type</div>
            <form
              className="mt-6 space-y-4"
              onSubmit={async (event) => {
                event.preventDefault();
                if (!hotelId) {
                  return;
                }

                const formData = new FormData(event.currentTarget);
                const next = await readJson<RoomType>("/api/admin/room-types", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    hotelId,
                    title: String(formData.get("title") ?? ""),
                    summary: String(formData.get("summary") ?? ""),
                    basePrice: Number(formData.get("basePrice") ?? 0),
                    occupancy: Number(formData.get("occupancy") ?? 2),
                    quantity: Number(formData.get("quantity") ?? 1),
                    size: String(formData.get("size") ?? "24m2"),
                    amenities: String(formData.get("amenities") ?? "")
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean),
                  }),
                });
                setRoomTypes((current) => [next, ...current]);
                event.currentTarget.reset();
                setMessage("Room type created.");
              }}
            >
              <label className="field">
                <span>Title</span>
                <input name="title" required />
              </label>
              <label className="field">
                <span>Summary</span>
                <textarea name="summary" rows={3} />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="field">
                  <span>Base price</span>
                  <input name="basePrice" type="number" min="50" defaultValue="220" />
                </label>
                <label className="field">
                  <span>Occupancy</span>
                  <input name="occupancy" type="number" min="1" max="6" defaultValue="2" />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="field">
                  <span>Quantity</span>
                  <input name="quantity" type="number" min="1" defaultValue="2" />
                </label>
                <label className="field">
                  <span>Size</span>
                  <input name="size" defaultValue="24m2" />
                </label>
              </div>
              <label className="field">
                <span>Amenities</span>
                <input name="amenities" placeholder="Desk, Balcony, Bath tub" />
              </label>
              <button type="submit" className="button-primary">
                Create room type
              </button>
            </form>
          </article>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="panel">
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Availability overrides</div>
            <div className="mt-6 space-y-4">
              {availability.map((entry) => (
                <form
                  key={entry.id}
                  className="grid gap-3 rounded-[1.5rem] border border-black/10 p-4 dark:border-white/10 md:grid-cols-[1.1fr_0.8fr_0.8fr_auto]"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const next = await readJson<AvailabilityEntry>("/api/admin/availability", {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        entryId: entry.id,
                        availableUnits: Number(formData.get("availableUnits") ?? entry.availableUnits),
                        priceOverride: Number(formData.get("priceOverride") ?? entry.priceOverride ?? 0) || undefined,
                      }),
                    });
                    setAvailability((current) => current.map((item) => (item.id === next.id ? next : item)));
                    setMessage(`Availability updated for ${entry.date}.`);
                  }}
                >
                  <div>
                    <div className="text-sm text-[color:var(--muted)]">{entry.date}</div>
                    <div className="text-base">{entry.roomTypeId}</div>
                  </div>
                  <label className="field">
                    <span>Units</span>
                    <input name="availableUnits" type="number" defaultValue={entry.availableUnits} min="0" />
                  </label>
                  <label className="field">
                    <span>Price override</span>
                    <input name="priceOverride" type="number" defaultValue={entry.priceOverride ?? ""} min="0" />
                  </label>
                  <button type="submit" className="button-secondary mt-auto">
                    Save
                  </button>
                </form>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Bookings</div>
            <div className="mt-6 space-y-4">
              {bookings.map((booking) => (
                <form
                  key={booking.id}
                  className="rounded-[1.5rem] border border-black/10 p-5 dark:border-white/10"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const updated = await readJson<Booking>(`/api/admin/bookings/${booking.id}`, {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        status: formData.get("status"),
                      }),
                    });
                    setBookings((current) => current.map((item) => (item.id === updated.id ? updated : item)));
                    setMessage(`Booking ${booking.id} updated.`);
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="font-serif text-2xl">{booking.guest.name}</div>
                      <div className="text-sm text-[color:var(--muted)]">
                        {booking.checkIn} to {booking.checkOut} / {booking.nights} nights
                      </div>
                    </div>
                    <div className="rounded-full bg-[color:var(--sand)] px-4 py-2 text-sm dark:bg-white/10">
                      {formatMoney(booking.totalAmount)}
                    </div>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">
                    <label className="field">
                      <span>Status</span>
                      <select name="status" defaultValue={booking.bookingStatus}>
                        <option value="confirmed">confirmed</option>
                        <option value="cancelled">cancelled</option>
                        <option value="completed">completed</option>
                      </select>
                    </label>
                    <button type="submit" className="button-secondary mt-auto">
                      Update booking
                    </button>
                  </div>
                </form>
              ))}
            </div>
          </article>
        </section>

        <section className="panel">
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Current room types</div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {roomTypes.map((roomType) => (
              <article key={roomType.id} className="rounded-[1.5rem] border border-black/10 p-5 dark:border-white/10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-serif text-2xl">{roomType.title}</div>
                    <div className="text-sm text-[color:var(--muted)]">{roomType.summary}</div>
                  </div>
                  <div className="text-sm">{formatMoney(roomType.basePrice)}</div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {roomType.amenities.map((amenity) => (
                    <span key={amenity} className="rounded-full bg-[color:var(--sand)] px-3 py-1 text-xs uppercase tracking-[0.2em] dark:bg-white/10">
                      {amenity}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          {message ? <div className="mt-6 rounded-2xl bg-[color:var(--sand)] p-4 text-sm dark:bg-white/10">{message}</div> : null}
        </section>
      </div>
    </AdminGate>
  );
}
