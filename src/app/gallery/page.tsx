import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { GalleryBookingCTA } from "@/components/gallery/GalleryBookingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Property & Accommodation Gallery",
  description:
    "Explore real photographs of rooms, interiors, bathrooms, dining spaces, and surroundings at Sapthagiri Rest House in Balaji Nagar, Tirumala.",
  path: "/gallery",
  image: "/images/exterior/about-hero-banner.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Sapthagiri Rest House Gallery",
            description:
              "Authentic photographs of rooms, interiors, bathrooms, and property at Sapthagiri Rest House in Tirumala.",
            path: "/gallery",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ]}
      />
      <GalleryHero />
      <GalleryBrowser />
      <GalleryBookingCTA />
    </>
  );
}
