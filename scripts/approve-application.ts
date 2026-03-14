import { getDemoStore } from "@/lib/demo-store";
import { getAdminAuth, getAdminFirestore } from "@/lib/firebase/admin";

async function main() {
  const applicationId = process.argv[2];
  const hotelId = process.argv[3];

  if (!applicationId || !hotelId) {
    console.error("Usage: npm run approve-admin -- <applicationId> <hotelId>");
    process.exit(1);
  }

  const store = getDemoStore();
  const application = store.applications.find((candidate) => candidate.id === applicationId);

  if (!application) {
    console.error(`Application ${applicationId} was not found.`);
    process.exit(1);
  }

  application.status = "approved";
  application.notes = `Approved for hotel ${hotelId}.`;

  const firestore = getAdminFirestore();
  const auth = getAdminAuth();

  if (!firestore || !auth) {
    console.log("Firebase admin is not configured. Approved only in the local demo store.");
    console.log(JSON.stringify(application, null, 2));
    return;
  }

  let userRecord;

  try {
    userRecord = await auth.getUserByEmail(application.email);
  } catch {
    userRecord = await auth.createUser({
      email: application.email,
      displayName: application.name,
      password: "ChangeMe123!",
    });
  }

  await firestore.collection("users").doc(userRecord.uid).set({
    id: userRecord.uid,
    email: application.email,
    name: application.name,
    role: "hotel_admin",
    hotelId,
    status: "active",
  });

  await firestore.collection("hotelAdminApplications").doc(application.id).set(application, { merge: true });

  console.log(`Approved ${application.email} for hotel ${hotelId}.`);
}

void main().catch((error) => {
  console.error(error);
  process.exit(1);
});
