import type { RoomCategory } from "@/types";

export const rooms: RoomCategory[] = [
  {
    id: "double-bed-room",
    slug: "double-bed-room",
    name: "Double Bed Room",
    shortDescription:
      "A clean, calm bedroom with a double bed and seating chairs, suited for individuals, couples, and small families visiting Tirumala.",
    bedConfiguration: "1 Double Bed",
    shortBedLabel: "1 Double Bed",
    suitability: "Suitable for Individuals & Families",
    guestRangeLabel: "2 – 3 Guests",
    capacityLabel: "Confirm occupancy on enquiry",
    image: "/images/rooms/double-bed-room.jpg",
    imageAlt:
      "Interior view of the Double Bed Room at Sapthagiri Rest House in Tirumala with white linens, bedside table, and two wooden armchairs.",
    highlights: ["Clean Linen", "Bedside Table", "Seating Chairs"],
    needsVerification: true,
  },
  {
    id: "multi-bed-room",
    slug: "multi-bed-room",
    name: "Multi Bed Room",
    shortDescription:
      "A practical room arranged with two double beds, providing comfortable shared space for families and small pilgrim groups.",
    bedConfiguration: "Two Double Beds",
    shortBedLabel: "Multiple Beds",
    suitability: "Suitable for Families & Small Groups",
    guestRangeLabel: "3 – 4 Guests",
    capacityLabel: "Confirm occupancy on enquiry",
    image: "/images/rooms/multi-bed-room.jpg",
    imageAlt:
      "Multi Bed Room at Sapthagiri Rest House featuring two wooden double beds dressed in crisp white sheets with brown runners.",
    highlights: ["Two Double Beds", "Spacious Floor Plan", "Family Friendly"],
    needsVerification: true,
  },
  {
    id: "group-room",
    slug: "group-room",
    name: "Group Room",
    shortDescription:
      "A spacious room arrangement with a double bed and dedicated table seating, well suited for larger families and travelling pilgrim groups.",
    bedConfiguration: "Double Bed & Dedicated Seating Area",
    shortBedLabel: "Spacious Stay",
    suitability: "Suitable for Pilgrim Groups & Large Families",
    guestRangeLabel: "4+ Guests",
    capacityLabel: "Confirm occupancy on enquiry",
    image: "/images/rooms/group-room.jpg",
    imageAlt:
      "Group Room interior at Sapthagiri Rest House showing a bed, wooden chairs, and dining-style seating area for pilgrims and families.",
    highlights: ["Dedicated Seating Area", "Generous Space", "Group Friendly"],
    needsVerification: true,
  },
  {
    id: "deluxe-room-ac",
    slug: "deluxe-room-ac",
    name: "Deluxe Room AC",
    shortDescription:
      "A comfortable air-conditioned bedroom featuring a double bed, air conditioning, wooden seating, and clean white linens for a restful stay in Tirumala.",
    bedConfiguration: "1 Double Bed · Air Conditioned",
    shortBedLabel: "1 Double Bed · AC",
    suitability: "Suitable for Couples & Small Families",
    guestRangeLabel: "2 – 3 Guests",
    capacityLabel: "Confirm occupancy on enquiry",
    image: "/images/rooms/deluxe-room-ac.jpg",
    imageAlt:
      "Interior view of the Deluxe Room AC at Sapthagiri Rest House in Tirumala with air conditioning, wooden double bed, crisp white linens, and warm lighting.",
    highlights: [
      "Air Conditioned (AC)",
      "Clean Linen",
      "Bedside Table",
      "Seating Chairs",
    ],
    needsVerification: true,
  },
  {
    id: "super-deluxe-room-ac",
    slug: "super-deluxe-room-ac",
    name: "Super Deluxe Room AC",
    shortDescription:
      "An upgraded, spacious air-conditioned room with a large double bed, air conditioning, and added seating space for extra comfort during your Tirumala visit.",
    bedConfiguration: "1 King Double Bed · Air Conditioned",
    shortBedLabel: "Spacious AC Stay",
    suitability: "Suitable for Families Seeking Extra Space",
    guestRangeLabel: "2 – 4 Guests",
    capacityLabel: "Confirm occupancy on enquiry",
    image: "/images/rooms/super-deluxe-room-ac.jpg",
    imageAlt:
      "Spacious Super Deluxe Room AC interior at Sapthagiri Rest House in Tirumala featuring air conditioning, large wooden double bed, white linens, and lounge seating.",
    highlights: [
      "Air Conditioned (AC)",
      "Spacious Floor Plan",
      "Seating Lounge",
      "Clean Linen",
    ],
    needsVerification: true,
  },
];
