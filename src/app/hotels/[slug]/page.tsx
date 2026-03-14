import Link from "next/link";
import { addDays, format } from "date-fns";

import { getAvailabilityForRange, getHotelBySlug, getRoomTypesByHotel, getDisplayedRate } from "@/lib/hotel-service";
import { formatMoney } from "@/lib/utils";

type HotelDetailProps = {
  params: Promise<{ slug: string }>;
};

export default async function HotelDetailPage({ params }: HotelDetailProps) {
  const { slug } = await params;
  const hotel = getHotelBySlug(slug);

  if (!hotel) {
    return <div className="mx-auto max-w-5xl px-6 py-20">Hotel not found.</div>;
  }

  const roomTypes = getRoomTypesByHotel(hotel.id);
  const defaultCheckIn = format(addDays(new Date(), 7), "yyyy-MM-dd");
  const defaultCheckOut = format(addDays(new Date(), 10), "yyyy-MM-dd");

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div
            className="h-[28rem] rounded-[2.5rem] bg-cover bg-center"
            style={{ backgroundImage: `linear-gradient(180deg, transparent 10%, rgba(22, 10, 10, 0.6) 100%), url(${hotel.heroImage})` }}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {hotel.gallery.map((image) => (
              <div
                key={image}
                className="h-48 rounded-[1.7rem] bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
              />
            ))}
          </div>
        </div>

        <aside className="panel h-fit">
          <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
            {hotel.city}, {hotel.country}
          </div>
          <h1 className="mt-3 font-serif text-5xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">{hotel.name}</h1>
          <p className="mt-4 text-lg leading-8 text-[color:var(--muted)]">{hotel.description}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-[color:var(--sand)] p-4 dark:bg-white/10">
              <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Check-in</div>
              <div className="mt-2 text-xl">{hotel.policies.checkIn}</div>
            </div>
            <div className="rounded-[1.5rem] bg-[color:var(--sand)] p-4 dark:bg-white/10">
              <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Check-out</div>
              <div className="mt-2 text-xl">{hotel.policies.checkOut}</div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {hotel.amenities.map((amenity) => (
              <span key={amenity} className="rounded-full bg-[color:var(--sand)] px-4 py-2 text-xs uppercase tracking-[0.2em] dark:bg-white/10">
                {amenity}
              </span>
            ))}
          </div>
        </aside>
      </section>

      <section className="mt-14">
        <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Room types</div>
        <div className="mt-6 grid gap-5">
          {roomTypes.map((roomType) => {
            const availability = getAvailabilityForRange(roomType.id, defaultCheckIn, defaultCheckOut);
            const rate = getDisplayedRate(roomType, availability);
            const soldOut = availability.some((entry) => entry.availableUnits < 1);

            return (
              <article key={roomType.id} className="panel">
                <div className="grid gap-6 lg:grid-cols-[1fr_0.6fr]">
                  <div>
                    <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">{roomType.size}</div>
                    <h2 className="mt-2 font-serif text-4xl">{roomType.title}</h2>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{roomType.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {roomType.amenities.map((amenity) => (
                        <span key={amenity} className="rounded-full border border-black/10 px-3 py-1 text-xs uppercase tracking-[0.2em] dark:border-white/10">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[1.7rem] bg-[color:var(--ink)] p-6 text-[color:var(--paper)] dark:bg-[color:var(--paper)] dark:text-[color:var(--ink-dark)]">
                    <div className="text-xs uppercase tracking-[0.35em] opacity-70">Default stay</div>
                    <div className="mt-4 font-serif text-3xl">{formatMoney(rate)}</div>
                    <div className="mt-2 text-sm opacity-80">
                      {defaultCheckIn} to {defaultCheckOut}
                    </div>
                    <div className="mt-4 text-sm opacity-80">
                      {soldOut ? "Sold out for selected stay" : `${availability[0]?.availableUnits ?? roomType.quantity} units left`}
                    </div>
                    <Link
                      href={`/checkout?hotelId=${hotel.id}&roomTypeId=${roomType.id}&checkIn=${defaultCheckIn}&checkOut=${defaultCheckOut}&guests=${Math.min(roomType.occupancy, 2)}`}
                      className="button-primary mt-6 w-full"
                    >
                      Reserve now
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
