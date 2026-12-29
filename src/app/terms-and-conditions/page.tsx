import { PageScaffold } from "@/components/layout/PageScaffold";
import { business } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description: `Terms and Conditions for staying at ${business.name}, ${business.shortLocation}.`,
  path: "/terms-and-conditions",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <PageScaffold
      eyebrow="Legal"
      title="Terms and Conditions"
      description={`General stay terms and website usage guidelines for ${business.name}.`}
      breadcrumbLabel="Terms and Conditions"
    >
      <div className="max-w-3xl space-y-5 font-sans text-[0.95rem] leading-[1.75] text-muted">
        <p>
          Standard check-in time at {business.name} is {business.checkInTime}{" "}
          and standard check-out time is {business.checkOutTime}. Room
          availability, guest occupancy, applicable tariff, and identification
          requirements are confirmed directly with the property management at
          the time of enquiry.
        </p>
        <p>
          Complete owner-approved terms and conditions will be finalized and
          published prior to full production launch.
        </p>
      </div>
    </PageScaffold>
  );
}
