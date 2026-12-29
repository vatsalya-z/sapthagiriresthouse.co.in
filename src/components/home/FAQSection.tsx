import { homepageFaqs } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";

export function FAQSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Common Queries"
            title="Frequently Asked Questions"
            titleId="faq-heading"
            description="Find clear answers to common queries about location, check-in timings, and stay enquiries."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <FAQAccordion
            items={homepageFaqs}
            defaultOpenId={homepageFaqs[0]?.id ?? null}
          />
        </div>
      </div>
    </section>
  );
}
