import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfoAndMap } from "@/components/contact/ContactInfoAndMap";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { ContactFAQ } from "@/components/contact/ContactFAQ";
import { ContactBookingCTA } from "@/components/contact/ContactBookingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { contactFaqs } from "@/data/faqs";
import { getPageKeywords } from "@/data/seo/keywordMap";
import { createPageMetadata } from "@/lib/seo";
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getWebPageSchema,
} from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Contact Us & Stay Enquiry",
  description:
    "Contact Sapthagiri Rest House in Balaji Nagar, Tirumala for room availability, check-in timings, Google Maps directions, and direct WhatsApp enquiries.",
  path: "/contact",
  image: "/images/exterior/sapthagiri-rest-house-exterior.jpg",
  keywords: getPageKeywords("/contact"),
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Contact Sapthagiri Rest House",
            description:
              "Address, check-in timings, Google Maps location, and stay enquiry form for Sapthagiri Rest House in Balaji Nagar, Tirumala.",
            path: "/contact",
            pageType: "ContactPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          getFAQPageSchema(contactFaqs),
        ]}
      />
      <ContactHero />

      <section
        aria-label="Contact details and enquiry form"
        className="bg-ivory py-10 sm:py-14 lg:py-16"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <ContactInfoAndMap />
            </div>
            <div className="lg:col-span-5">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <ContactFAQ />
      <RelatedPages currentPath="/contact" />
      <ContactBookingCTA />
    </>
  );
}
