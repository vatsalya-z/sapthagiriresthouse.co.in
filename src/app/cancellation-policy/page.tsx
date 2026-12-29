import { PageScaffold } from "@/components/layout/PageScaffold";
import { business } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Cancellation Policy",
  description: `Cancellation policy details for ${business.name}, ${business.shortLocation}.`,
  path: "/cancellation-policy",
  noIndex: true,
});

export default function CancellationPolicyPage() {
  return (
    <PageScaffold
      eyebrow="Legal"
      title="Cancellation Policy"
      description={`Cancellation and date-change information for ${business.name}.`}
      breadcrumbLabel="Cancellation Policy"
    >
      <div className="max-w-3xl space-y-5 font-sans text-[0.95rem] leading-[1.75] text-muted">
        <p>
          Please confirm applicable cancellation, modification, and refund rules
          directly with {business.name} management at the time of booking
          enquiry.
        </p>
        <p>
          A finalized, management-approved cancellation policy will be updated
          here before public launch.
        </p>
      </div>
    </PageScaffold>
  );
}
