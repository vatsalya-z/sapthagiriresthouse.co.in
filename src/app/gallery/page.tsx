import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { GalleryBookingCTA } from "@/components/gallery/GalleryBookingCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { galleryFaqs } from "@/data/faqs";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getGalleryImageObjectsSchema,
  getWebPageSchema,
} from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Property & Accommodation Gallery",
  description:
    "Explore real photographs of rooms, interiors, bathrooms, dining spaces, and surroundings at Sapthagiri Rest House in Balaji Nagar, Tirumala.",
  path: "/gallery",
  image: "/images/exterior/sapthagiri-rest-house-exterior.jpg",
  keywords: getPageKeywords("/gallery"),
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
            pageType: "ImageGallery",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
          getFAQPageSchema(galleryFaqs),
          getGalleryImageObjectsSchema(),
        ]}
      />
      <GalleryHero />
      <GalleryBrowser />

      <section
        aria-labelledby="gallery-faq-heading"
        className="border-t border-border/80 bg-beige/40 py-16 sm:py-20"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeading
              eyebrow="Gallery Queries"
              title="Frequently Asked Questions"
              titleId="gallery-faq-heading"
              description="Helpful details about browsing our real property photographs and matching layouts to your stay."
              align="center"
              showHairlines
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion
              items={galleryFaqs}
              defaultOpenId={galleryFaqs[0]?.id ?? null}
            />
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/gallery" />
      <GalleryBookingCTA />
    </>
  );
}
