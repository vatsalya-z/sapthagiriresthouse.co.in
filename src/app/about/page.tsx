import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutAccommodation } from "@/components/about/AboutAccommodation";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { AboutLocationBanner } from "@/components/about/AboutLocationBanner";
import { BookingCTA } from "@/components/home/BookingCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { aboutFaqs } from "@/data/faqs";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getWebPageSchema,
} from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Sapthagiri Rest House in Balaji Nagar, Tirumala — simple, clean and comfortable accommodation for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
  path: "/about",
  image: "/images/exterior/sapthagiri-rest-house-exterior.jpg",
  keywords: getPageKeywords("/about"),
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "About Sapthagiri Rest House",
            description:
              "Sapthagiri Rest House in Balaji Nagar, Tirumala offers comfortable accommodation for pilgrims, families and groups.",
            path: "/about",
            pageType: "AboutPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
          getFAQPageSchema(aboutFaqs),
        ]}
      />
      <AboutHero />
      <AboutStory />
      <AboutPhilosophy />
      <AboutAccommodation />
      <WhyChooseUs />
      <AboutLocationBanner />

      <section
        aria-labelledby="about-faq-heading"
        className="bg-ivory py-16 sm:py-20"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeading
              eyebrow="About Sapthagiri Rest House"
              title="Frequently Asked Questions"
              titleId="about-faq-heading"
              description="Common questions about our property focus, location, authentic photographs, and guest reviews."
              align="center"
              showHairlines
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion
              items={aboutFaqs}
              defaultOpenId={aboutFaqs[0]?.id ?? null}
            />
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/about" />
      <BookingCTA />
    </>
  );
}
