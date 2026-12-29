import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Home,
  MessageCircle,
  User,
} from "lucide-react";
import {
  blogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/data/blog";
import { business } from "@/data/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getBlogPostingSchema, getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogBookingCTA } from "@/components/blog/BlogBookingCTA";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: `${business.domain}/blog/${post.slug}`,
      siteName: business.name,
      title: `${post.title} | ${business.name}`,
      description: post.excerpt,
      publishedTime: post.publishedISO,
      modifiedTime: post.updatedISO,
      authors: [post.author],
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, 3);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      <JsonLd
        data={[
          getBlogPostingSchema(post),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      {/* Breadcrumb strip */}
      <div className="border-b border-border/80 bg-beige/40">
        <div className="container-editorial py-3">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.8rem] text-muted">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-forest"
                >
                  <Home className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-muted/70" />
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-forest">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-muted/70" />
              </li>
              <li aria-current="page" className="truncate font-medium text-ink max-w-[16rem] sm:max-w-md">
                {post.title}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <article className="bg-ivory py-10 sm:py-14">
        <div className="container-editorial">
          <header className="mx-auto max-w-4xl">
            <span className="inline-flex rounded-full border border-gold/40 bg-beige/70 px-3.5 py-1 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-forest">
              {post.badgeLabel}
            </span>

            <h1 className="mt-4 font-serif text-[clamp(2.15rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink">
              {post.title}
            </h1>

            <p className="mt-4 max-w-2xl font-sans text-[1.02rem] leading-[1.7] text-muted">
              {post.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border/80 py-3.5 font-sans text-[0.8rem] text-muted">
              <span className="inline-flex items-center gap-1.5 text-ink/85">
                <User className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{post.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>Published: {post.publishedDate}</span>
              </span>
              <span>Updated: {post.updatedDate}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-beige shadow-[0_8px_24px_rgba(37,39,32,0.06)]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                quality={90}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </header>

          {/* 2-Column Reading Layout: Sticky TOC + Content */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Table of Contents */}
            <aside aria-label="Table of contents" className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-24">
                <h2 className="font-serif text-[1.25rem] font-semibold text-ink">
                  On This Page
                </h2>
                <nav className="mt-3">
                  <ul className="space-y-2 border-l border-border pl-3.5">
                    {post.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block font-sans text-[0.83rem] leading-snug text-muted transition-colors hover:text-forest"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Article Body */}
            <div className="space-y-9 lg:col-span-8">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-serif text-[1.75rem] font-semibold leading-tight text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-3.5 space-y-4 font-sans text-[0.96rem] leading-[1.8] text-ink/85">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-xl border border-border/80 bg-beige/40 p-5 font-sans text-[0.92rem] leading-[1.65] text-ink/85">
                      {section.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Contextual Stay Enquiry Card */}
              <div className="rounded-xl border border-border bg-surface p-6">
                <h2 className="font-serif text-[1.5rem] font-semibold text-ink">
                  Need Accommodation in Tirumala?
                </h2>
                <p className="mt-2 font-sans text-[0.9rem] leading-relaxed text-muted">
                  Explore Double Bed, Multi Bed, and Group Room options at{" "}
                  {business.name} in {business.shortLocation}. Standard check-in
                  is {business.checkInTime} and check-out is{" "}
                  {business.checkOutTime}.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href="/rooms"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-border bg-ivory px-5 py-2 font-sans text-[0.84rem] font-medium text-ink transition-colors hover:border-forest"
                  >
                    <span>Explore Our Rooms</span>
                    <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-forest px-5 py-2 font-sans text-[0.84rem] font-medium text-ivory transition-colors hover:bg-deep-green"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-sans text-sm font-medium text-forest transition-colors hover:text-deep-green"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to All Articles</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section
        aria-labelledby="related-articles-heading"
        className="border-t border-border/80 bg-beige/45 py-12 sm:py-14"
      >
        <div className="container-editorial">
          <h2
            id="related-articles-heading"
            className="font-serif text-[2rem] font-semibold text-ink"
          >
            Related Articles
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {relatedPosts.map((rel) => (
              <article
                key={rel.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-gold/75"
              >
                <Link
                  href={`/blog/${rel.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-beige"
                >
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    fill
                    quality={85}
                    sizes="(max-width: 639px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
                    {rel.badgeLabel}
                  </span>
                  <h3 className="mt-1.5 font-serif text-[1.25rem] font-semibold leading-snug text-ink">
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="transition-colors hover:text-forest"
                    >
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="mt-auto pt-3 font-sans text-xs text-muted">
                    {rel.publishedDate} &middot; {rel.readTime}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BlogBookingCTA />
    </>
  );
}
