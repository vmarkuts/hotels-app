"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { GuestGate } from "@/components/protected-view";
import { useAuth, useLocale } from "@/components/providers";
import { translate } from "@/lib/i18n";
import { formatMoney } from "@/lib/utils";

type CheckoutData = {
  hotelId: string;
  roomTypeId: string;
  hotelName: string;
  roomTitle: string;
  totalAmount: number;
  nightlyRate: number;
};

export function CheckoutExperience({
  bookingData,
  checkIn,
  checkOut,
  guests,
}: {
  bookingData: CheckoutData | null;
  checkIn: string;
  checkOut: string;
  guests: number;
}) {
  const router = useRouter();
  const { currentUser } = useAuth();
  const { locale } = useLocale();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const summary = useMemo(() => {
    if (!bookingData) {
      return null;
    }

    return {
      ...bookingData,
      checkIn,
      checkOut,
      guests,
    };
  }, [bookingData, checkIn, checkOut, guests]);

  if (!summary) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="panel">
          <p>Choose a hotel and room type first.</p>
          <Link href="/hotels" className="button-primary mt-6 inline-flex">
            Browse hotels
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="panel">
          <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Stay summary</div>
          <h1 className="mt-4 font-serif text-4xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">
            {summary.hotelName}
          </h1>
          <div className="mt-3 text-lg text-[color:var(--muted)]">{summary.roomTitle}</div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-[color:var(--sand)] p-4 dark:bg-white/10">
              <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Check-in</div>
              <div className="mt-2 text-xl">{summary.checkIn}</div>
            </div>
            <div className="rounded-[1.5rem] bg-[color:var(--sand)] p-4 dark:bg-white/10">
              <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Check-out</div>
              <div className="mt-2 text-xl">{summary.checkOut}</div>
            </div>
          </div>
          <div className="mt-8 space-y-3 text-sm text-[color:var(--muted)]">
            <div className="flex items-center justify-between">
              <span>Guests</span>
              <span>{summary.guests}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Nightly rate</span>
              <span>{formatMoney(summary.nightlyRate)}</span>
            </div>
            <div className="flex items-center justify-between font-medium text-[color:var(--ink)] dark:text-[color:var(--paper)]">
              <span>Total</span>
              <span>{formatMoney(summary.totalAmount)}</span>
            </div>
          </div>
          <div className="mt-8 rounded-[1.5rem] border border-dashed border-[color:var(--accent)]/50 p-5 text-sm leading-7 text-[color:var(--muted)]">
            Final payment is intentionally blocked for this portfolio build. The booking will still be created with a payment status of `unavailable`.
          </div>
        </div>

        <GuestGate message={translate(locale, "guestNeedsLogin")}>
          <div className="panel">
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Guest details</div>
            <form
              className="mt-6 space-y-4"
              onSubmit={async (event) => {
                event.preventDefault();

                if (!currentUser) {
                  return;
                }

                setPending(true);
                setMessage(null);

                const formData = new FormData(event.currentTarget);

                try {
                  const response = await fetch("/api/bookings", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      guestId: currentUser.id,
                      hotelId: summary.hotelId,
                      roomTypeId: summary.roomTypeId,
                      checkIn: summary.checkIn,
                      checkOut: summary.checkOut,
                      guest: {
                        name: String(formData.get("name") ?? currentUser.name),
                        email: String(formData.get("email") ?? currentUser.email),
                        phone: String(formData.get("phone") ?? ""),
                        guests: summary.guests,
                      },
                    }),
                  });

                  const payload = (await response.json()) as { id?: string; error?: string };

                  if (!response.ok || !payload.id) {
                    throw new Error(payload.error ?? "Booking failed.");
                  }

                  router.push(`/booking/${payload.id}`);
                } catch (error) {
                  setMessage(error instanceof Error ? error.message : "Booking failed.");
                } finally {
                  setPending(false);
                }
              }}
            >
              <label className="field">
                <span>Full name</span>
                <input name="name" defaultValue={currentUser?.name ?? ""} required />
              </label>
              <label className="field">
                <span>Email</span>
                <input name="email" type="email" defaultValue={currentUser?.email ?? ""} required />
              </label>
              <label className="field">
                <span>Phone</span>
                <input name="phone" type="tel" placeholder="+49 151 0000000" required />
              </label>

              <button type="submit" className="button-primary w-full" disabled={pending}>
                {pending ? "Creating booking..." : "Continue to unavailable checkout"}
              </button>
            </form>

            {message ? <div className="mt-4 rounded-2xl bg-[color:var(--sand)] p-4 text-sm dark:bg-white/10">{message}</div> : null}
          </div>
        </GuestGate>
      </div>
    </div>
  );
}
