import { PageScaffold } from "@/components/layout/PageScaffold";
import { business } from "@/data/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${business.name}, ${business.shortLocation}.`,
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <PageScaffold
      eyebrow="Legal"
      title="Privacy Policy"
      description={`Information about how ${business.name} handles visitor enquiries and website data.`}
      breadcrumbLabel="Privacy Policy"
    >
      <div className="max-w-3xl space-y-5 font-sans text-[0.95rem] leading-[1.75] text-muted">
        <p>
          This website presents accommodation information for {business.name},{" "}
          {business.address.full}. Enquiries initiated through WhatsApp links
          are handled directly on the WhatsApp platform in accordance with
          WhatsApp&apos;s privacy practices.
        </p>
        <p>
          This website does not store personal booking records on an online
          database during Phase 1. A complete, owner-approved privacy notice
          covering final contact channels will be published prior to launch.
        </p>
      </div>
    </PageScaffold>
  );
}
