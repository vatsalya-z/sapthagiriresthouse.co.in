import { business } from "@/data/business";
import type { BlogPost } from "@/types";

export function getOrganizationSchema() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${business.domain}/#organization`,
    name: business.name,
    url: business.domain,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
  };

  if (business.phoneDisplay) {
    org.telephone = business.phoneDisplay;
  }
  if (business.email) {
    org.email = business.email;
  }

  return org;
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.domain}/#website`,
    url: business.domain,
    name: business.name,
    description: business.tagline,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${business.domain}/#organization`,
    },
  };
}

/**
 * Hotel structured data strictly restricted to verified business details.
 * Omits unverified prices, star classification, amenities, and aggregateRating.
 */
export function getHotelSchema() {
  const hotel: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${business.domain}/#hotel`,
    name: business.name,
    description:
      "Sapthagiri Rest House in Balaji Nagar, Tirumala provides comfortable accommodation for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
    url: business.domain,
    image: [
      `${business.domain}/images/exterior/sapthagiri-hero-exterior.jpg`,
      `${business.domain}/images/rooms/double-bed-room.jpg`,
      `${business.domain}/images/rooms/multi-bed-room.jpg`,
      `${business.domain}/images/rooms/group-room.jpg`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.countryCode,
    },
    checkinTime: business.checkInISO,
    checkoutTime: business.checkOutISO,
    hasMap: business.googleMapsUrl,
  };

  if (business.phoneDisplay) {
    hotel.telephone = business.phoneDisplay;
  }
  if (business.email) {
    hotel.email = business.email;
  }

  return hotel;
}

export function getWebPageSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = path === "/" ? business.domain : `${business.domain}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${business.domain}/#website` },
    about: { "@id": `${business.domain}/#hotel` },
    inLanguage: "en-IN",
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item:
        item.path === "/" ? business.domain : `${business.domain}${item.path}`,
    })),
  };
}

export function getBlogPostingSchema(post: BlogPost) {
  const url = `${business.domain}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: post.title,
    description: post.excerpt,
    image: [`${business.domain}${post.image}`],
    datePublished: post.publishedISO,
    dateModified: post.updatedISO,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@id": `${business.domain}/#organization`,
    },
    inLanguage: "en-IN",
  };
}
