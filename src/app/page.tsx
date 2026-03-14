import Link from "next/link";

import { FiltersForm } from "@/components/filters-form";
import { HotelCard } from "@/components/hotel-card";
import { listPublishedHotels, getRoomTypesByHotel } from "@/lib/hotel-service";

export default function HomePage() {
  const hotels = listPublishedHotels().slice(0, 3);

  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="space-y-8">
          <div className="text-xs uppercase tracking-[0.45em] text-[color:var(--muted)]">
            Curated stays across signature hotels
          </div>
          <h1 className="max-w-4xl font-serif text-6xl leading-[0.94] text-[color:var(--ink)] dark:text-[color:var(--paper)] md:text-8xl">
            Editorial hotel booking for guests and one-hotel operators.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
            Stayfolio is a Firebase-backed portfolio platform for multi-hotel discovery, instant room-type bookings, hotel-admin applications, and operator dashboards without a separate super-admin UI.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/hotels" className="button-primary">
              Explore hotels
            </Link>
            <Link href="/apply-hotel-admin" className="button-secondary">
              Apply as hotel admin
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Hotels", value: "03" },
              { label: "Locales", value: "EN / DE / FR" },
              { label: "Payment mode", value: "Unavailable by design" },
            ].map((item) => (
              <div key={item.label} className="panel p-5">
                <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">{item.label}</div>
                <div className="mt-4 font-serif text-3xl">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(164,79,45,0.24),transparent_35%)]" />
          <div className="relative">
            <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Find a stay</div>
            <div className="mt-4 font-serif text-4xl">Search live demo inventory</div>
            <div className="mt-8">
              <FiltersForm />
            </div>
            <div className="mt-8 rounded-[2rem] bg-[color:var(--ink)] p-6 text-[color:var(--paper)] dark:bg-[color:var(--paper)] dark:text-[color:var(--ink-dark)]">
              <div className="text-xs uppercase tracking-[0.35em] opacity-70">Demo mode</div>
              <p className="mt-3 text-sm leading-7 opacity-85">
                Use `guest@stayfolio.app` to test guest checkout and `admin@alpineatlas.house` to review the hotel dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Featured hotels</div>
            <h2 className="mt-3 font-serif text-5xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">Distinct hospitality concepts</h2>
          </div>
          <Link href="/hotels" className="button-secondary">
            View all stays
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} featuredRoom={getRoomTypesByHotel(hotel.id)[0]} />
          ))}
        </div>
      </section>
    </div>
  );
}
