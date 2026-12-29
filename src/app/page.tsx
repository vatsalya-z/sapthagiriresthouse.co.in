import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedRooms } from "@/components/home/FeaturedRooms";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { LocationSection } from "@/components/home/LocationSection";
import { TravelGuidesPreview } from "@/components/home/TravelGuidesPreview";
import { FAQSection } from "@/components/home/FAQSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { BookingCTA } from "@/components/home/BookingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { homepageFaqs } from "@/data/faqs";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { createPageMetadata } from "@/lib/seo";
import { getFAQPageSchema, getWebPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Sapthagiri Rest House | Comfortable Stay in Tirumala",
  description:
    "Sapthagiri Rest House in Balaji Nagar, Tirumala offers comfortable accommodation for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
  path: "/",
  keywords: getPageKeywords("/"),
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Sapthagiri Rest House | Comfortable Stay in Tirumala",
            description:
              "Comfortable accommodation in Balaji Nagar, Tirumala for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
            path: "/",
          }),
          getFAQPageSchema(homepageFaqs),
        ]}
      />
      <HeroSection />
      <AboutPreview />
      <FeaturedRooms />
      <WhyChooseUs />
      <GoogleReviews />
      <GalleryPreview />
      <LocationSection />
      <TravelGuidesPreview />
      <FAQSection />
      <HomeContactSection />
      <BookingCTA />
    </>
  );
}
