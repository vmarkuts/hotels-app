import { FiltersForm } from "@/components/filters-form";
import { HotelCard } from "@/components/hotel-card";
import { getRoomTypesByHotel, listPublishedHotels } from "@/lib/hotel-service";

type HotelsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HotelsPage({ searchParams }: HotelsPageProps) {
  const params = await searchParams;
  const city = typeof params.city === "string" ? params.city : undefined;
  const checkIn = typeof params.checkIn === "string" ? params.checkIn : "";
  const checkOut = typeof params.checkOut === "string" ? params.checkOut : "";
  const guests = typeof params.guests === "string" ? params.guests : "2";
  const hotels = listPublishedHotels({ city });

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <section className="panel">
        <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Search hotels</div>
        <h1 className="mt-3 font-serif text-5xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">Browse published stays</h1>
        <div className="mt-8">
          <FiltersForm
            compact
            initialCity={city ?? ""}
            initialCheckIn={checkIn}
            initialCheckOut={checkOut}
            initialGuests={guests}
          />
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} featuredRoom={getRoomTypesByHotel(hotel.id)[0]} />
        ))}
      </section>
    </div>
  );
}
