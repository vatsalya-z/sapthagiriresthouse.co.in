import Link from "next/link";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { LinkButton } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PageScaffoldProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  children?: React.ReactNode;
}

export function PageScaffold({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  children,
}: PageScaffoldProps) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <section className="border-b border-border bg-beige/60 py-14 sm:py-18 lg:py-20">
        <div className="container-editorial">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-sans text-xs text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-forest">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <FiChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-ink">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </span>
              <span className="h-px w-7 bg-gold/70" aria-hidden="true" />
            </div>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink">
              {title}
            </h1>
            <p className="mt-4 font-sans text-[0.98rem] leading-[1.7] text-muted">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-16 lg:py-20">
        <div className="container-editorial">
          {children}

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <LinkButton href="/" variant="outline" size="md">
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </LinkButton>
            <LinkButton href={whatsappUrl} external variant="whatsapp" size="md">
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
