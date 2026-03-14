import Link from "next/link";

import type { Hotel, RoomType } from "@/lib/types";
import { formatMoney } from "@/lib/utils";

export function HotelCard({
  hotel,
  featuredRoom,
}: {
  hotel: Hotel;
  featuredRoom?: RoomType;
}) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-black/10 bg-white/85 shadow-[0_24px_80px_rgba(43,31,24,0.08)] transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
      <div
        className="h-72 bg-cover bg-center transition duration-700 group-hover:scale-[1.03]"
        style={{ backgroundImage: `linear-gradient(180deg, transparent 0%, rgba(18, 10, 9, 0.45) 100%), url(${hotel.heroImage})` }}
      />
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
              {hotel.city}, {hotel.country}
            </div>
            <h3 className="mt-2 font-serif text-3xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">{hotel.name}</h3>
          </div>
          {featuredRoom ? (
            <div className="rounded-full border border-black/10 px-4 py-2 text-sm dark:border-white/10">
              from {formatMoney(featuredRoom.basePrice)}
            </div>
          ) : null}
        </div>
        <p className="text-sm leading-7 text-[color:var(--muted)]">{hotel.description}</p>
        <div className="flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 4).map((amenity) => (
            <span key={amenity} className="rounded-full bg-[color:var(--sand)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[color:var(--ink)] dark:bg-white/10 dark:text-[color:var(--paper)]">
              {amenity}
            </span>
          ))}
        </div>
        <Link href={`/hotels/${hotel.slug}`} className="button-primary inline-flex">
          Explore hotel
        </Link>
      </div>
    </article>
  );
}
