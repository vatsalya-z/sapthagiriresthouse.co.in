import { contactFaqs } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";

export function ContactFAQ() {
  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="border-t border-border/80 bg-ivory py-16 sm:py-20"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Enquiry Support"
            title="Frequently Asked Questions"
            titleId="contact-faq-heading"
            description="Find quick answers to common queries about contact, booking and stay."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <FAQAccordion
            items={contactFaqs}
            defaultOpenId={contactFaqs[0]?.id ?? null}
          />
        </div>
      </div>
    </section>
  );
}
