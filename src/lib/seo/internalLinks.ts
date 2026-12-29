export interface InternalLinkCard {
  path: string;
  label: string;
  eyebrow: string;
  description: string;
}

const linkCatalog: Record<string, InternalLinkCard> = {
  "/": {
    path: "/",
    label: "Sapthagiri Rest House Home",
    eyebrow: "Overview",
    description:
      "Return to our homepage for check-in timings, guest ratings, real photos, and stay enquiries.",
  },
  "/about": {
    path: "/about",
    label: "About Sapthagiri Rest House",
    eyebrow: "Our Story",
    description:
      "Learn about our hospitality focus for pilgrims, families, and groups visiting Tirumala.",
  },
  "/rooms": {
    path: "/rooms",
    label: "Explore Our Rooms",
    eyebrow: "Accommodation",
    description:
      "Compare Double Bed, Multi Bed, and Group Room layouts with authentic room photographs.",
  },
  "/tirumala-group-accommodation": {
    path: "/tirumala-group-accommodation",
    label: "Group & Family Stay Guide",
    eyebrow: "Group Planning",
    description:
      "Practical room layouts and arrival tips for extended families and travelling pilgrim groups.",
  },
  "/stay-in-balaji-nagar-tirumala": {
    path: "/stay-in-balaji-nagar-tirumala",
    label: "Balaji Nagar, Tirumala Guide",
    eyebrow: "Location (517504)",
    description:
      "Confirm our exact Tirumala Hills locality, verified postal code, and Google Maps pin.",
  },
  "/gallery": {
    path: "/gallery",
    label: "Property Photo Gallery",
    eyebrow: "Real Photos",
    description:
      "Browse categorized exterior, bedroom, bathroom, seating hall, and surroundings photographs.",
  },
  "/blog": {
    path: "/blog",
    label: "Tirumala Travel Guides",
    eyebrow: "Blog",
    description:
      "Read helpful guides on reaching Tirumala, darshan planning, weather, and nearby shrines.",
  },
  "/contact": {
    path: "/contact",
    label: "Contact & Stay Enquiry",
    eyebrow: "Enquiry",
    description:
      "View map directions, check-in timings, and send a pre-filled WhatsApp availability enquiry.",
  },
};

/**
 * Silo-aligned internal linking map ensuring zero orphan pages and
 * purposeful parent/child/sibling navigation across the site.
 */
const siloRelatedMap: Record<string, string[]> = {
  "/about": ["/rooms", "/gallery", "/stay-in-balaji-nagar-tirumala"],
  "/rooms": ["/tirumala-group-accommodation", "/gallery", "/contact"],
  "/tirumala-group-accommodation": [
    "/rooms",
    "/stay-in-balaji-nagar-tirumala",
    "/contact",
  ],
  "/stay-in-balaji-nagar-tirumala": [
    "/contact",
    "/rooms",
    "/tirumala-group-accommodation",
  ],
  "/gallery": ["/rooms", "/about", "/contact"],
  "/blog": ["/rooms", "/tirumala-group-accommodation", "/stay-in-balaji-nagar-tirumala"],
  "/contact": [
    "/stay-in-balaji-nagar-tirumala",
    "/rooms",
    "/tirumala-group-accommodation",
  ],
};

export function getRelatedPages(currentPath: string): InternalLinkCard[] {
  const normalized = currentPath === "/" ? "/" : currentPath.replace(/\/+$/, "");
  const targets = siloRelatedMap[normalized] ?? ["/rooms", "/gallery", "/contact"];
  return targets
    .filter((target) => target !== normalized)
    .map((target) => linkCatalog[target])
    .filter((card): card is InternalLinkCard => Boolean(card))
    .slice(0, 3);
}
