import type { BusinessInfo } from "@/types";

export const business: BusinessInfo = {
  name: "Sapthagiri Rest House",
  tagline: "Comfortable accommodation in the sacred hills of Tirumala.",
  domain: "https://sapthagiriresthouse.co.in",
  shortLocation: "Balaji Nagar, Tirumala",
  address: {
    street: "Balaji Nagar",
    locality: "Tirumala, Tirupati Urban",
    region: "Andhra Pradesh",
    postalCode: "517504",
    country: "India",
    countryCode: "IN",
    full: "Balaji Nagar, Tirumala, Tirupati Urban, Andhra Pradesh 517504, India",
  },
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  checkInISO: "14:00",
  checkOutISO: "11:00",
  googleRating: 4.1,
  googleReviewCount: "7,875+",
  // Kept strictly centralized; leave empty until owner verifies the official number.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ??
    "https://www.google.com/maps/search/?api=1&query=Sapthagiri+Rest+House+Balaji+Nagar+Tirumala+Andhra+Pradesh+517504",
  googleReviewsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ??
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ??
    "https://www.google.com/maps/search/?api=1&query=Sapthagiri+Rest+House+Balaji+Nagar+Tirumala+Andhra+Pradesh+517504",
  copyrightYear: 2026,
};
