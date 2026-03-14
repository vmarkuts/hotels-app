import type { Locale } from "@/lib/types";

export const locales: Locale[] = ["en", "de", "fr"];

export const messages = {
  en: {
    navHotels: "Hotels",
    navApply: "Admin application",
    navGuestBookings: "My bookings",
    navAdmin: "Admin",
    heroEyebrow: "Curated stays across signature hotels",
    heroTitle: "Editorial hotel booking built for guests and operators.",
    heroBody:
      "Browse three distinct properties, reserve room types instantly, and manage one-hotel operations from a dedicated dashboard.",
    searchCity: "City",
    searchCheckIn: "Check-in",
    searchCheckOut: "Check-out",
    searchGuests: "Guests",
    searchButton: "Search stays",
    featuredHotels: "Featured hotels",
    paymentUnavailable: "Payment is currently unavailable in your region. Your stay request is still recorded.",
    applyTitle: "Apply for hotel admin access",
    applySuccess: "Thanks. Your application is on hold and our team will contact you.",
    adminNeedsLogin: "Sign in with an approved hotel admin account to use this dashboard.",
    guestNeedsLogin: "Sign in as a guest to continue with checkout and booking history.",
    theme: "Theme",
    locale: "Locale",
  },
  de: {
    navHotels: "Hotels",
    navApply: "Admin-Bewerbung",
    navGuestBookings: "Meine Buchungen",
    navAdmin: "Admin",
    heroEyebrow: "Kuratiertes Buchen über markante Hotels",
    heroTitle: "Eine redaktionell gestaltete Hotelplattform für Gäste und Betreiber.",
    heroBody:
      "Entdecke drei unterschiedliche Häuser, buche Zimmerkategorien sofort und verwalte ein Hotel über ein eigenes Dashboard.",
    searchCity: "Stadt",
    searchCheckIn: "Anreise",
    searchCheckOut: "Abreise",
    searchGuests: "Gäste",
    searchButton: "Aufenthalte suchen",
    featuredHotels: "Ausgewählte Hotels",
    paymentUnavailable: "Zahlungen sind in deiner Region derzeit nicht verfügbar. Die Buchung wurde trotzdem erfasst.",
    applyTitle: "Für Hotel-Admin-Zugang bewerben",
    applySuccess: "Danke. Deine Bewerbung ist auf Hold und unser Team meldet sich bei dir.",
    adminNeedsLogin: "Melde dich mit einem freigegebenen Hotel-Admin-Konto an.",
    guestNeedsLogin: "Melde dich als Gast an, um fortzufahren.",
    theme: "Thema",
    locale: "Sprache",
  },
  fr: {
    navHotels: "Hotels",
    navApply: "Candidature admin",
    navGuestBookings: "Mes réservations",
    navAdmin: "Admin",
    heroEyebrow: "Séjours sélectionnés dans des hôtels à forte identité",
    heroTitle: "Une plateforme hôtelière éditoriale pour les voyageurs et les équipes.",
    heroBody:
      "Explorez trois établissements distincts, réservez instantanément des catégories de chambre et gérez un hôtel depuis un tableau de bord dédié.",
    searchCity: "Ville",
    searchCheckIn: "Arrivée",
    searchCheckOut: "Départ",
    searchGuests: "Voyageurs",
    searchButton: "Rechercher",
    featuredHotels: "Hôtels en avant",
    paymentUnavailable: "Le paiement n'est actuellement pas disponible dans votre région. Votre réservation a tout de même été enregistrée.",
    applyTitle: "Demander l'accès admin hôtel",
    applySuccess: "Merci. Votre demande est en attente et notre équipe vous contactera.",
    adminNeedsLogin: "Connectez-vous avec un compte admin hôtel approuvé.",
    guestNeedsLogin: "Connectez-vous comme voyageur pour continuer.",
    theme: "Thème",
    locale: "Langue",
  },
} as const;

export type MessageKey = keyof typeof messages.en;

export function translate(locale: Locale, key: MessageKey) {
  return messages[locale][key];
}
