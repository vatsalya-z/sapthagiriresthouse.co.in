"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiInfo,
  FiMail,
  FiMapPin,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { MdOutlineBed, MdOutlineAccountBalance } from "react-icons/md";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import {
  blogPosts,
  blogSidebarCategories,
  blogTabCategories,
  featuredBlogPost,
  gridBlogPosts,
  popularBlogPosts,
} from "@/data/blog";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { BlogSidebarCategory, BlogTabCategory } from "@/types";

const sidebarIconMap = {
  book: FiBookOpen,
  landmark: MdOutlineAccountBalance,
  bed: MdOutlineBed,
  "map-pin": FiMapPin,
  info: FiInfo,
};

const INITIAL_VISIBLE_POSTS = 3;

export function BlogDirectory() {
  const [activeTab, setActiveTab] = useState<BlogTabCategory>("All Articles");
  const [activeSidebarCategory, setActiveSidebarCategory] =
    useState<BlogSidebarCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_POSTS);
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState<
    "idle" | "error" | "info"
  >("idle");

  const isFiltered =
    activeTab !== "All Articles" ||
    activeSidebarCategory !== null ||
    searchQuery.trim().length > 0;

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const basePool = isFiltered ? blogPosts : gridBlogPosts;

    return basePool.filter((post) => {
      if (activeSidebarCategory) {
        if (!post.sidebarCategories.includes(activeSidebarCategory)) {
          return false;
        }
      } else if (activeTab !== "All Articles") {
        if (activeTab === "Accommodation") {
          if (
            post.tabCategory !== "Accommodation" &&
            !post.sidebarCategories.includes("Accommodation Guide")
          ) {
            return false;
          }
        } else if (post.tabCategory !== activeTab) {
          return false;
        }
      }

      if (q) {
        const haystack =
          `${post.title} ${post.excerpt} ${post.badgeLabel} ${post.sidebarCategories.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [activeTab, activeSidebarCategory, searchQuery, isFiltered]);

  const displayedPosts = isFiltered
    ? filteredPosts
    : filteredPosts.slice(0, visibleCount);
  const hasMorePosts = !isFiltered && filteredPosts.length > visibleCount;
  const canShowLess =
    !isFiltered &&
    filteredPosts.length > INITIAL_VISIBLE_POSTS &&
    visibleCount >= filteredPosts.length;

  const handleTabClick = (tab: BlogTabCategory) => {
    setActiveTab(tab);
    setActiveSidebarCategory(null);
    setVisibleCount(INITIAL_VISIBLE_POSTS);
  };

  const handleSidebarClick = (cat: BlogSidebarCategory) => {
    if (activeSidebarCategory === cat) {
      setActiveSidebarCategory(null);
      setActiveTab("All Articles");
    } else {
      setActiveSidebarCategory(cat);
      setActiveTab("All Articles");
    }
    setVisibleCount(INITIAL_VISIBLE_POSTS);
  };

  const clearAllFilters = () => {
    setActiveTab("All Articles");
    setActiveSidebarCategory(null);
    setSearchQuery("");
    setVisibleCount(INITIAL_VISIBLE_POSTS);
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubscribeStatus("error");
      return;
    }
    setSubscribeStatus("info");
    setEmail("");
  };

  return (
    <section aria-label="Blog articles and categories" className="bg-ivory py-10 sm:py-12 lg:py-14">
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left Main Column */}
          <div className="lg:col-span-8 xl:col-span-9">
            {/* Featured Article Horizontal Card (shown in default unfiltered state) */}
            {!isFiltered && (
              <TiltCard3D maxTilt={3}>
              <article className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_6px_24px_rgba(37,39,32,0.05)] md:grid-cols-12">
                <BorderBeam />
                <Link
                  href={`/blog/${featuredBlogPost.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-beige md:col-span-7 md:aspect-auto md:min-h-[290px]"
                  aria-label={`Read featured guide: ${featuredBlogPost.title}`}
                >
                  <Image
                    src={featuredBlogPost.image}
                    alt={featuredBlogPost.imageAlt}
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 767px) 100vw, 48vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-ink/70 px-3 py-1 font-sans text-[0.72rem] font-medium text-ivory backdrop-blur-[2px]">
                    {featuredBlogPost.badgeLabel}
                  </span>
                </Link>

                <div className="flex flex-col justify-center p-6 md:col-span-5 md:p-7">
                  <h2 className="font-serif text-[clamp(1.65rem,2.4vw,2.15rem)] font-semibold leading-[1.15] text-ink">
                    <Link
                      href={`/blog/${featuredBlogPost.slug}`}
                      className="transition-colors hover:text-forest"
                    >
                      {featuredBlogPost.title}
                    </Link>
                  </h2>

                  <p className="mt-3 font-sans text-[0.88rem] leading-[1.65] text-muted">
                    {featuredBlogPost.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-[0.76rem] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>{featuredBlogPost.publishedDate}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiClock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>{featuredBlogPost.readTime}</span>
                    </span>
                  </div>

                  <div className="mt-5">
                    <Link
                      href={`/blog/${featuredBlogPost.slug}`}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-forest px-5 py-2 font-sans text-[0.85rem] font-medium text-ivory transition-colors hover:bg-deep-green"
                    >
                      <span>Read Full Guide</span>
                      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
              </TiltCard3D>
            )}

            {/* Category Tabs Bar */}
            <div
              className={cn(
                "flex flex-nowrap items-center gap-x-6 overflow-x-auto border-b border-border [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                !isFiltered && "mt-8"
              )}
              role="tablist"
              aria-label="Filter articles by topic"
            >
              {blogTabCategories.map((tab) => {
                const isActive =
                  !activeSidebarCategory && activeTab === tab;

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabClick(tab)}
                    className={cn(
                      "relative min-h-[44px] pb-3 pt-2 font-sans text-[0.88rem] transition-colors whitespace-nowrap",
                      isActive
                        ? "font-semibold text-ink"
                        : "font-medium text-muted hover:text-forest"
                    )}
                  >
                    <span>{tab}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute right-0 bottom-0 left-0 h-[2px] bg-gold transition-transform duration-200 origin-left",
                        isActive ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active filter status bar */}
            {isFiltered && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-beige/45 px-4 py-2.5 text-sm">
                <p className="font-sans text-[0.84rem] text-ink">
                  Showing{" "}
                  <span className="font-semibold">{filteredPosts.length}</span>{" "}
                  {filteredPosts.length === 1 ? "article" : "articles"}
                  {activeSidebarCategory
                    ? ` in "${activeSidebarCategory}"`
                    : activeTab !== "All Articles"
                      ? ` in "${activeTab}"`
                      : ""}
                  {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ""}
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="font-sans text-[0.8rem] font-semibold text-forest hover:text-deep-green"
                >
                  Clear filters
                </button>
              </div>
            )}

            {/* Articles Grid */}
            {displayedPosts.length > 0 ? (
              <>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {displayedPosts.map((post) => (
                    <TiltCard3D key={post.slug} className="h-full" maxTilt={5}>
                    <article
                      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-[0_3px_14px_rgba(37,39,32,0.03)] transition-colors duration-200 hover:border-gold/75"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-beige"
                        aria-label={`Read article: ${post.title}`}
                      >
                        <Image
                          src={post.image}
                          alt={post.imageAlt}
                          fill
                          quality={95}
                          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 45vw, 24vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-ivory/94 px-2.5 py-0.5 font-sans text-[0.7rem] font-semibold text-ink shadow-xs">
                          {post.badgeLabel}
                        </span>
                      </Link>

                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <h3 className="font-serif text-[1.3rem] font-semibold leading-[1.2] text-ink">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="transition-colors hover:text-forest"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        <p className="mt-2.5 line-clamp-3 font-sans text-[0.83rem] leading-[1.6] text-muted">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto pt-4">
                          <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5 font-sans text-[0.74rem] text-muted">
                            <span className="inline-flex items-center gap-1.5">
                              <FiCalendar
                                className="h-3.5 w-3.5 text-gold"
                                aria-hidden="true"
                              />
                              <span>{post.publishedDate}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <FiClock
                                className="h-3.5 w-3.5 text-gold"
                                aria-hidden="true"
                              />
                              <span>{post.readTime}</span>
                            </span>
                          </div>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 font-sans text-[0.82rem] font-semibold text-forest transition-colors hover:text-deep-green"
                          >
                            <span>Read More</span>
                            <FiArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                    </TiltCard3D>
                  ))}
                </div>

                {(hasMorePosts || canShowLess) && (
                  <div className="mt-8 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount(
                          hasMorePosts
                            ? filteredPosts.length
                            : INITIAL_VISIBLE_POSTS
                        )
                      }
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-forest/35 bg-surface px-7 py-2.5 font-sans text-[0.88rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                    >
                      <span>
                        {hasMorePosts
                          ? `Load More Articles (${filteredPosts.length - visibleCount} more)`
                          : "Show Less Articles"}
                      </span>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-8 rounded-xl border border-border bg-surface p-10 text-center">
                <p className="font-serif text-2xl font-semibold text-ink">
                  No matching articles found
                </p>
                <p className="mt-2 font-sans text-sm text-muted">
                  Try clearing your search term or selecting another category.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-full bg-forest px-5 py-2 font-sans text-sm font-medium text-ivory transition-colors hover:bg-deep-green"
                >
                  Show All Articles
                </button>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside
            aria-label="Blog search and categories"
            className="space-y-6 lg:col-span-4 xl:col-span-3"
          >
            {/* Search Box */}
            <div className="relative">
              <label htmlFor="blog-search-input" className="sr-only">
                Search blog articles
              </label>
              <FiSearch
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="blog-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blog articles..."
                className="w-full rounded-full border border-border bg-surface py-2.5 pr-9 pl-10 font-sans text-[0.86rem] text-ink placeholder:text-muted/80 focus:border-gold focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-ink"
                >
                  <FiX className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Categories Card */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h2 className="font-serif text-[1.4rem] font-semibold leading-tight text-ink">
                Categories
              </h2>
              <ul className="mt-3.5 divide-y divide-border/70">
                {blogSidebarCategories.map((cat) => {
                  const Icon = sidebarIconMap[cat.iconName];
                  const count = blogPosts.filter((p) =>
                    p.sidebarCategories.includes(cat.label)
                  ).length;
                  const isActive = activeSidebarCategory === cat.label;

                  return (
                    <li key={cat.label}>
                      <button
                        type="button"
                        onClick={() => handleSidebarClick(cat.label)}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 py-2.5 text-left font-sans text-[0.83rem] transition-colors",
                          isActive
                            ? "font-semibold text-forest"
                            : "text-ink/85 hover:text-forest"
                        )}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Icon
                            className="h-4 w-4 shrink-0 text-gold"
                            aria-hidden="true"
                          />
                          <span>{cat.label}</span>
                        </span>
                        <span className="text-[0.78rem] text-muted">
                          ({count})
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Popular Articles Card */}
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h2 className="font-serif text-[1.4rem] font-semibold leading-tight text-ink">
                Popular Articles
              </h2>
              <ul className="mt-4 space-y-4">
                {popularBlogPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex items-start gap-3"
                    >
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-beige">
                        <Image
                          src={post.image}
                          alt={post.imageAlt}
                          fill
                          quality={95}
                          sizes="80px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="line-clamp-2 font-sans text-[0.82rem] font-semibold leading-snug text-ink transition-colors group-hover:text-forest">
                          {post.title}
                        </p>
                        <p className="mt-1 font-sans text-[0.73rem] text-muted">
                          {post.readTime}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get Travel Updates Deep Green Card */}
            <div className="relative overflow-hidden rounded-2xl bg-deep-green p-5 text-ivory sm:p-6">
              {/* Subtle antique-gold gopuram watermark */}
              <svg
                viewBox="0 0 120 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="pointer-events-none absolute right-1 bottom-0 h-28 w-auto text-gold opacity-20"
              >
                <path d="M50 22V14M60 19V10M70 22V14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M42 32C42 26 48 22 54 22H66C72 22 78 26 78 32H42Z" stroke="currentColor" strokeWidth="1.3" />
                <path d="M34 52L42 32H78L86 52H34Z" stroke="currentColor" strokeWidth="1.3" />
                <path d="M26 78L34 52H86L94 78H26Z" stroke="currentColor" strokeWidth="1.3" />
                <path d="M18 110L26 78H94L102 110H18Z" stroke="currentColor" strokeWidth="1.3" />
                <path d="M10 132H110" stroke="currentColor" strokeWidth="1.4" />
                <path d="M52 110V92C52 87 56 84 60 84C64 84 68 87 68 92V110" stroke="currentColor" strokeWidth="1.3" />
              </svg>

              <div className="relative z-10">
                <h2 className="font-serif text-[1.45rem] font-semibold leading-tight text-ivory">
                  Get Travel Updates
                </h2>
                <p className="mt-2 font-sans text-[0.8rem] leading-relaxed text-ivory/80">
                  Receive helpful Tirumala travel guides and seasonal stay
                  planning tips.
                </p>

                <form onSubmit={handleSubscribe} noValidate className="mt-4 space-y-2.5">
                  <div className="relative">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <FiMail
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (subscribeStatus !== "idle") setSubscribeStatus("idle");
                      }}
                      placeholder="Enter your email address"
                      className="w-full rounded-lg bg-ivory py-2.5 pr-3 pl-9 font-sans text-[0.82rem] text-ink placeholder:text-muted focus:outline-2 focus:outline-gold"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full bg-gold px-5 py-2 font-sans text-[0.84rem] font-semibold text-ivory transition-opacity hover:opacity-92"
                  >
                    Subscribe
                  </button>
                </form>

                {subscribeStatus === "error" && (
                  <p role="alert" className="mt-2.5 font-sans text-[0.74rem] text-[#f4cfa0]">
                    Please enter a valid email address.
                  </p>
                )}
                {subscribeStatus === "info" && (
                  <p role="status" className="mt-2.5 font-sans text-[0.74rem] leading-relaxed text-ivory/90">
                    Email alerts are launching soon — message us on{" "}
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 text-[#f4cfa0]"
                    >
                      WhatsApp
                    </a>{" "}
                    for instant stay updates.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
