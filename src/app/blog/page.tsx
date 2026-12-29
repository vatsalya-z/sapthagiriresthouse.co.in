import { BlogHero } from "@/components/blog/BlogHero";
import { BlogDirectory } from "@/components/blog/BlogDirectory";
import { BlogBookingCTA } from "@/components/blog/BlogBookingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Tirumala Travel Guide & Blog",
  description:
    "Helpful Tirumala travel guides, temple information, family trip planning advice, and accommodation tips from Sapthagiri Rest House.",
  path: "/blog",
  image: "/images/blog/complete-guide-tirumala.jpg",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Tirumala Travel Guide & Blog | Sapthagiri Rest House",
            description:
              "Travel guides, temple guidelines, and accommodation tips for pilgrims visiting Tirumala.",
            path: "/blog",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <BlogHero />
      <BlogDirectory />
      <BlogBookingCTA />
    </>
  );
}
