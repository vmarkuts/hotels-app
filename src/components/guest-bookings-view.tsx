"use client";

import { useEffect, useState } from "react";

import { GuestGate } from "@/components/protected-view";
import { useAuth, useLocale } from "@/components/providers";
import { translate } from "@/lib/i18n";
import type { Booking } from "@/lib/types";
import { formatMoney } from "@/lib/utils";

export function GuestBookingsView() {
  const { currentUser } = useAuth();
  const { locale } = useLocale();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    void fetch(`/api/bookings?guestId=${currentUser.id}`)
      .then((response) => response.json() as Promise<Booking[]>)
      .then(setBookings);
  }, [currentUser]);

  return (
    <GuestGate message={translate(locale, "guestNeedsLogin")}>
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Guest space</div>
            <h1 className="mt-3 font-serif text-5xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">My bookings</h1>
          </div>
          <div className="rounded-full border border-black/10 px-5 py-3 text-sm dark:border-white/10">
            {bookings.length} active records
          </div>
        </div>
        <div className="mt-10 grid gap-4">
          {bookings.map((booking) => (
            <article key={booking.id} className="panel">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="font-serif text-3xl">{booking.guest.name}</div>
                  <div className="mt-2 text-sm text-[color:var(--muted)]">
                    {booking.checkIn} to {booking.checkOut} / {booking.nights} nights
                  </div>
                </div>
                <div className="space-y-2 text-right">
                  <div className="rounded-full bg-[color:var(--sand)] px-4 py-2 text-sm uppercase tracking-[0.2em] dark:bg-white/10">
                    {booking.bookingStatus}
                  </div>
                  <div className="text-sm text-[color:var(--muted)]">{booking.paymentStatus}</div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span className="text-[color:var(--muted)]">Total</span>
                <span className="text-lg font-medium">{formatMoney(booking.totalAmount)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </GuestGate>
  );
}
