import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCalendar, FiClock, FiMapPin, FiUsers } from "react-icons/fi";
import { popularBlogPosts } from "@/data/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function TravelGuidesPreview() {
  return (
    <section
      aria-labelledby="travel-guides-heading"
      className="border-b border-border/80 bg-beige/55 py-16 sm:py-20"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeading
            eyebrow="Tirumala Guides"
            title="Helpful Guides for Your Visit"
            titleId="travel-guides-heading"
            description="Practical stay, weather, and pilgrimage planning articles prepared for visitors travelling to Tirumala."
            align="center"
            showHairlines
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {popularBlogPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06} className="h-full">
              <TiltCard3D className="h-full" maxTilt={5}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-200 hover:border-gold/75">
                <BorderBeam delaySeconds={idx * 2.1} />
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-beige"
                  aria-label={`Read guide: ${post.title}`}
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    quality={95}
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-ivory/94 px-2.5 py-0.5 font-sans text-[0.7rem] font-semibold text-ink shadow-xs">
                    {post.badgeLabel}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-[1.35rem] font-semibold leading-[1.2] text-ink">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors hover:text-forest"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 line-clamp-2 font-sans text-[0.85rem] leading-[1.6] text-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5 font-sans text-[0.75rem] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <FiCalendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{post.publishedDate}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiClock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 font-sans text-[0.83rem] font-semibold text-forest transition-colors hover:text-deep-green"
                    >
                      <span>Read More</span>
                      <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>

        {/* Dedicated Local & Group Stay Quick Links */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/tirumala-group-accommodation"
            className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-gold/80"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-beige/70 text-gold">
                <FiUsers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-sans text-[0.88rem] font-semibold text-ink">
                  Group &amp; Family Accommodation Guide
                </p>
                <p className="font-sans text-[0.78rem] text-muted">
                  Multi-bed and group stay planning in Tirumala
                </p>
              </div>
            </div>
            <FiArrowRight
              className="h-4 w-4 shrink-0 text-forest transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/stay-in-balaji-nagar-tirumala"
            className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-gold/80"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-beige/70 text-gold">
                <FiMapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-sans text-[0.88rem] font-semibold text-ink">
                  Staying in Balaji Nagar, Tirumala (517504)
                </p>
                <p className="font-sans text-[0.78rem] text-muted">
                  Verified locality, directions &amp; arrival tips
                </p>
              </div>
            </div>
            <FiArrowRight
              className="h-4 w-4 shrink-0 text-forest transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <LinkButton href="/blog" variant="outline" size="lg">
            <span>View All Blogs</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
