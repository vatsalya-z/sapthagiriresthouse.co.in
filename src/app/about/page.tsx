import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutAccommodation } from "@/components/about/AboutAccommodation";
import { AboutLocationBanner } from "@/components/about/AboutLocationBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Sapthagiri Rest House in Balaji Nagar, Tirumala — simple, clean and comfortable accommodation for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
  path: "/about",
  image: "/images/exterior/about-hero-banner.jpg",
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
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />
      <AboutHero />
      <AboutStory />
      <AboutPhilosophy />
      <AboutAccommodation />
      <AboutLocationBanner />
    </>
  );
}

