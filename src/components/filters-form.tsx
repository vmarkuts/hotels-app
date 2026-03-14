"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { translate } from "@/lib/i18n";
import { useLocale } from "@/components/providers";

export function FiltersForm({
  compact = false,
  initialCity = "",
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = "2",
}: {
  compact?: boolean;
  initialCity?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: string;
}) {
  const router = useRouter();
  const { locale } = useLocale();
  const [city, setCity] = useState(initialCity);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);

  return (
    <form
      className={compact ? "grid gap-3 md:grid-cols-4" : "grid gap-4 md:grid-cols-[1.3fr_1fr_1fr_0.7fr_auto]"}
      onSubmit={(event) => {
        event.preventDefault();
        const next = new URLSearchParams();

        if (city) next.set("city", city);
        if (checkIn) next.set("checkIn", checkIn);
        if (checkOut) next.set("checkOut", checkOut);
        if (guests) next.set("guests", guests);

        router.push(`/hotels?${next.toString()}`);
      }}
    >
      <label className="field">
        <span>{translate(locale, "searchCity")}</span>
        <input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Zurich" />
      </label>
      <label className="field">
        <span>{translate(locale, "searchCheckIn")}</span>
        <input type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} />
      </label>
      <label className="field">
        <span>{translate(locale, "searchCheckOut")}</span>
        <input type="date" value={checkOut} onChange={(event) => setCheckOut(event.target.value)} />
      </label>
      <label className="field">
        <span>{translate(locale, "searchGuests")}</span>
        <input type="number" min="1" max="6" value={guests} onChange={(event) => setGuests(event.target.value)} />
      </label>
      <button type="submit" className="button-primary min-h-14">
        {translate(locale, "searchButton")}
      </button>
    </form>
  );
}
