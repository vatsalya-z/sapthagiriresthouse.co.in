# Website & Technical SEO Audit — Sapthagiri Rest House

**Domain:** `https://sapthagiriresthouse.co.in`  
**Business Name:** Sapthagiri Rest House  
**Business Category:** Pilgrim, Family & Group Accommodation / Rest House (Hospitality)  
**Verified Location:** Balaji Nagar, Tirumala, Tirupati Urban, Andhra Pradesh 517504, India  
**Audit Updated:** 2026-12-29  
**Tech Stack:** Next.js 16.5.3 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Framer Motion, `react-icons` (zero `lucide-react`), React Hook Form + Zod

---

## 1. Audited Routes & Discovery Assets
- **Primary Pages (6):** `/` (Home), `/about`, `/rooms`, `/gallery`, `/blog`, `/contact`
- **Dedicated SEO Landing Pages (2):** `/tirumala-group-accommodation`, `/stay-in-balaji-nagar-tirumala`
- **Dynamic Blog Routes (7 SSG):** `/blog/[slug]`
- **Total Indexable Pages:** **15**
- **Utility / Legal Pages (`noindex`):** `/privacy-policy`, `/terms-and-conditions`, `/cancellation-policy`, `/not-found` (custom 404)
- **Discovery Files:** `/sitemap.xml` (with absolute image URLs), `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/icon.svg`, `.env.example`

---

## 2. Audit Findings & Resolution Status

| ID | Priority | Category | Issue Identified | Implementation / Resolution | Status |
|---|---|---|---|---|---|
| A-01 | High | Accessibility | Broken `aria-labelledby` targets in `AboutPreview` and `FeaturedRooms`. | Added `titleId` prop to `SectionHeading` and wired matching IDs. | Resolved |
| A-02 | High | Structured Data (SEO/AEO) | Missing `FAQPage`, `HotelRoom` `ItemList`, gallery `ImageObject`, and blog `CollectionPage` JSON-LD. | Implemented in `src/lib/schema.ts` strictly using verified content only; wired `AboutPage`, `ContactPage`, `ImageGallery`, `CollectionPage`, and article-specific `FAQPage`. | Resolved |
| A-03 | High | Internal Linking / Silo | Homepage lacked blog links; no dedicated Group Stay or Balaji Nagar (517504) landing pages; inner pages lacked cross-silo links. | Added `TravelGuidesPreview`, `/tirumala-group-accommodation`, `/stay-in-balaji-nagar-tirumala`, `src/lib/seo/internalLinks.ts`, and `RelatedPages.tsx` across inner pages. | Resolved |
| A-04 | High | Technical SEO (Title Bug) | Homepage title inherited layout template (`%s \| Sapthagiri Rest House, Tirumala`), duplicating the brand name. | Added `absoluteTitle: true` in `src/lib/seo.ts` and applied to `src/app/page.tsx`; prevented duplicate brand suffix in OG/Twitter titles. | Resolved |
| A-05 | High | Crawl & Indexing | No custom branded 404 page; `robots.ts` lacked `/api/` disallow; `sitemap.ts` used dynamic `new Date()` without image URLs. | Added `src/app/not-found.tsx` (`noindex`), updated `src/app/robots.ts`, and upgraded `src/app/sitemap.ts` with deterministic dates and absolute image URLs. | Resolved |
| A-06 | Medium | Keyword Architecture | No centralized page-wise keyword map to prevent cannibalization. | Created `src/data/seo/keywordMap.ts` assigning one distinct primary topic per indexable URL (15 routes). | Resolved |
| A-07 | Medium | AI Discoverability (GEO) | Only a compact `llms.txt` existed without full public reference. | Upgraded `public/llms.txt` and created `public/llms-full.txt` synchronized with all 15 URLs, rooms, FAQs, and 7 guides. | Resolved |
| A-08 | Medium | Analytics & Verification | No env-driven verification tags, GA4/GTM hooks, or `.env.example`. | Created `.env.example`, `src/lib/analytics.ts`, `AnalyticsScripts.tsx`, and wired verification tags in `src/app/layout.tsx` (strictly non-PII events). | Resolved |
| A-09 | Medium | Heading Hierarchy & UI | Footer headings used `<h2>`; hero text grazed foliage; mobile tabs/touch targets < 44px; `lucide-react` replaced. | Converted footer labels to `<p>`, refined hero spacing/masks, enforced `>=44px` controls, migrated 100% of icons to `react-icons`, added pure-CSS `BorderBeam`. | Resolved |
| A-10 | Low | Owner Data & Assets | Official phone/WhatsApp, email, direct Google Place URL, confirmed room specs/tariffs, policy text, and 9 raw GMB source photos pending owner input. | Kept env vars safely blank (zero fabricated facts); documented cleanly for launch. | Open (Owner) |

---

## 3. Existing Strengths Preserved
- Exact brand palette (`#F8F6F0`, `#EFE9DE`, `#FFFFFF`, `#252720`, `#6E7068`, `#294735`, `#193728`, `#AD8950`, `#E5DED1`) and Google Fonts (`Cormorant Garamond` + `Inter`).
- Byte-for-byte real HD exterior facade (`public/images/exterior/sapthagiri-rest-house-exterior.jpg`, `1672×941`) served with `priority` and `unoptimized` on `/`, `/about`, `/gallery`, and `/contact`.
- Zero fabricated testimonials, prices, walking distances, star ratings, or fake social links.
- Clean App Router Server Component architecture with minimal isolated client islands.

---

## 4. Owner-Verified Launch Items Still Required
1. `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_PHONE_DISPLAY`
2. `NEXT_PUBLIC_CONTACT_EMAIL`
3. `NEXT_PUBLIC_GOOGLE_MAPS_URL` and `NEXT_PUBLIC_GOOGLE_REVIEWS_URL`
4. `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION`
5. `NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_GTM_ID` (optional)
6. Finalized room tariffs, exact occupancy limits, verified amenities, and approved legal policy text
7. Original raw camera files to replace Lanczos-upscaled secondary crops (`bathroom-toilet.jpg`, `dining-seating-hall.jpg`, `room-balcony-view.jpg`, `twin-bed-room.jpg`, `property-surroundings.jpg`, and 4 blog hero images)
