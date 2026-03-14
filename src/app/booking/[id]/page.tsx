import Link from "next/link";

import { getBookingById, getHotelById, getRoomTypeById } from "@/lib/hotel-service";
import { formatMoney } from "@/lib/utils";

type BookingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookingPage({ params }: BookingPageProps) {
  const { id } = await params;
  const booking = getBookingById(id);

  if (!booking) {
    return <div className="mx-auto max-w-4xl px-6 py-20">Booking not found.</div>;
  }

  const hotel = getHotelById(booking.hotelId);
  const roomType = getRoomTypeById(booking.roomTypeId);

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <div className="panel">
        <div className="text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">Booking confirmed</div>
        <h1 className="mt-4 font-serif text-5xl text-[color:var(--ink)] dark:text-[color:var(--paper)]">Your stay is on record</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
          Payment is unavailable in your region, so the booking remains confirmed with a payment status of `unavailable`.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { label: "Hotel", value: hotel?.name ?? booking.hotelId },
            { label: "Room type", value: roomType?.title ?? booking.roomTypeId },
            { label: "Stay", value: `${booking.checkIn} to ${booking.checkOut}` },
            { label: "Guests", value: booking.guest.guests.toString() },
            { label: "Booking status", value: booking.bookingStatus },
            { label: "Payment status", value: booking.paymentStatus },
          ].map((item) => (
            <div key={item.label} className="rounded-[1.5rem] bg-[color:var(--sand)] p-5 dark:bg-white/10">
              <div className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted)]">{item.label}</div>
              <div className="mt-3 text-xl">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between rounded-[1.5rem] border border-black/10 p-5 dark:border-white/10">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted)]">Total</div>
            <div className="mt-2 font-serif text-4xl">{formatMoney(booking.totalAmount)}</div>
          </div>
          <Link href="/bookings" className="button-primary">
            View my bookings
          </Link>
        </div>
      </div>
    </div>
  );
}
