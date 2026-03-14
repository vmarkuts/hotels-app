import { CheckoutExperience } from "@/components/checkout-experience";
import { getHotelById, getRoomTypeById, getAvailabilityForRange, getDisplayedRate } from "@/lib/hotel-service";

type CheckoutPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = await searchParams;
  const hotelId = typeof params.hotelId === "string" ? params.hotelId : "";
  const roomTypeId = typeof params.roomTypeId === "string" ? params.roomTypeId : "";
  const checkIn = typeof params.checkIn === "string" ? params.checkIn : "";
  const checkOut = typeof params.checkOut === "string" ? params.checkOut : "";
  const guests = typeof params.guests === "string" ? Number(params.guests) : 2;
  const hotel = getHotelById(hotelId);
  const roomType = getRoomTypeById(roomTypeId);

  const bookingData =
    hotel && roomType && checkIn && checkOut
      ? {
          hotelId,
          roomTypeId,
          hotelName: hotel.name,
          roomTitle: roomType.title,
          nightlyRate: getDisplayedRate(roomType, getAvailabilityForRange(roomType.id, checkIn, checkOut)),
          totalAmount:
            getDisplayedRate(roomType, getAvailabilityForRange(roomType.id, checkIn, checkOut)) *
            Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000)),
        }
      : null;

  return (
    <CheckoutExperience
      bookingData={bookingData}
      checkIn={checkIn}
      checkOut={checkOut}
      guests={guests}
    />
  );
}
