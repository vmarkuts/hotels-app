import { demoApplications, demoAvailability, demoBookings, demoHotels, demoRoomTypes, demoUsers } from "@/data/demo-data";
import { getAdminFirestore } from "@/lib/firebase/admin";

async function main() {
  const firestore = getAdminFirestore();

  if (!firestore) {
    console.log("Firebase admin is not configured. Demo dataset remains local-only.");
    console.log(
      JSON.stringify(
        {
          hotels: demoHotels.length,
          roomTypes: demoRoomTypes.length,
          availability: demoAvailability.length,
          bookings: demoBookings.length,
          applications: demoApplications.length,
          users: demoUsers.length,
        },
        null,
        2,
      ),
    );
    return;
  }

  const batch = firestore.batch();

  for (const hotel of demoHotels) {
    batch.set(firestore.collection("hotels").doc(hotel.id), hotel);
  }

  for (const roomType of demoRoomTypes) {
    batch.set(firestore.collection("roomTypes").doc(roomType.id), roomType);
  }

  for (const entry of demoAvailability) {
    batch.set(firestore.collection("availability").doc(entry.id), entry);
  }

  for (const booking of demoBookings) {
    batch.set(firestore.collection("bookings").doc(booking.id), booking);
  }

  for (const application of demoApplications) {
    batch.set(firestore.collection("hotelAdminApplications").doc(application.id), application);
  }

  for (const user of demoUsers) {
    batch.set(firestore.collection("users").doc(user.id), user);
  }

  await batch.commit();
  console.log("Seeded Firebase project with demo portfolio data.");
}

void main().catch((error) => {
  console.error(error);
  process.exit(1);
});
