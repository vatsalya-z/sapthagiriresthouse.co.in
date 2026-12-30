import { BlogHero } from "@/components/blog/BlogHero";
import { BlogDirectory } from "@/components/blog/BlogDirectory";
import { BlogBookingCTA } from "@/components/blog/BlogBookingCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { blogFaqs } from "@/data/faqs";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { createPageMetadata } from "@/lib/seo";
import {
  getBlogCollectionSchema,
  getBreadcrumbSchema,
  getFAQPageSchema,
  getWebPageSchema,
} from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Tirumala Travel Guide & Blog",
  description:
    "Helpful Tirumala travel guides, temple information, family trip planning advice, and accommodation tips from Sapthagiri Rest House.",
  path: "/blog",
  image: "/images/blog/complete-guide-tirumala-hd.jpg",
  keywords: getPageKeywords("/blog"),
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
            pageType: "CollectionPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          getFAQPageSchema(blogFaqs),
          getBlogCollectionSchema(),
        ]}
      />
      <BlogHero />
      <BlogDirectory />

      <section
        aria-labelledby="blog-faq-heading"
        className="border-t border-border/80 bg-beige/40 py-16 sm:py-20"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeading
              eyebrow="Travel Guide Help"
              title="Frequently Asked Questions"
              titleId="blog-faq-heading"
              description="Answers to common questions about our Tirumala guides, official darshan verification, and stay planning."
              align="center"
              showHairlines
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion
              items={blogFaqs}
              defaultOpenId={blogFaqs[0]?.id ?? null}
            />
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/blog" />
      <BlogBookingCTA />
    </>
  );
}
