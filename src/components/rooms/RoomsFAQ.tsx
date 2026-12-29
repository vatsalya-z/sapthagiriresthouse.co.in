import { roomsFaqs } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";

export function RoomsFAQ() {
  return (
    <section
      aria-labelledby="rooms-faq-heading"
      className="bg-ivory py-16 sm:py-20"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Room Enquiries"
            title="Frequently Asked Questions"
            titleId="rooms-faq-heading"
            description="Find quick answers to common questions about our rooms and accommodation."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <FAQAccordion
            items={roomsFaqs}
            defaultOpenId={roomsFaqs[0]?.id ?? null}
          />
        </div>
      </div>
    </section>
  );
}
