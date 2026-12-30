import { RoomsHero } from "@/components/rooms/RoomsHero";
import { RoomsGrid } from "@/components/rooms/RoomsGrid";
import { RoomsFacilities } from "@/components/rooms/RoomsFacilities";
import { RoomsFAQ } from "@/components/rooms/RoomsFAQ";
import { RoomsBookingCTA } from "@/components/rooms/RoomsBookingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { roomsFaqs } from "@/data/faqs";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getRoomsItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Our Rooms",
  description:
    "Explore Double Bed Room, Multi Bed Room, Group Room, Deluxe Room AC, and Super Deluxe Room AC accommodation at Sapthagiri Rest House in Balaji Nagar, Tirumala for pilgrims, families, and groups.",
  path: "/rooms",
  image: "/images/rooms/double-bed-room.jpg",
  keywords: getPageKeywords("/rooms"),
});

export default function RoomsPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Rooms at Sapthagiri Rest House",
            description:
              "Comfortable Double Bed, Multi Bed, Group Room, Deluxe Room AC, and Super Deluxe Room AC accommodation at Sapthagiri Rest House in Balaji Nagar, Tirumala.",
            path: "/rooms",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rooms", path: "/rooms" },
          ]),
          getFAQPageSchema(roomsFaqs),
          getRoomsItemListSchema("/rooms"),
        ]}
      />
      <RoomsHero />
      <RoomsGrid />
      <RoomsFacilities />
      <RoomsFAQ />
      <RelatedPages currentPath="/rooms" />
      <RoomsBookingCTA />
    </>
  );
}
