import { business } from "@/data/business";
import { rooms } from "@/data/rooms";
import { galleryItems } from "@/data/gallery";
import { blogPosts } from "@/data/blog";
import { getPageKeywords } from "@/data/seo/keywordMap";
import type { BlogPost, FAQItem } from "@/types";

export function getOrganizationSchema() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${business.domain}/#organization`,
    name: business.name,
    url: business.domain,
    logo: `${business.domain}/icon.svg`,
    areaServed: "Tirumala, Tirupati Urban, Andhra Pradesh, India",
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
 * Hotel / LodgingBusiness structured data strictly restricted to verified business details.
 * Omits unverified prices, star classification, amenities, and aggregateRating schema.
 */
export function getHotelSchema() {
  const hotel: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Hotel", "LodgingBusiness"],
    "@id": `${business.domain}/#hotel`,
    name: business.name,
    description:
      "Sapthagiri Rest House in Balaji Nagar, Tirumala provides comfortable accommodation for pilgrims, families and groups visiting Sri Venkateswara Swamy Temple.",
    url: business.domain,
    image: [
      `${business.domain}/images/exterior/sapthagiri-rest-house-exterior.jpg`,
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
    areaServed: "Tirumala, Tirupati Urban, Andhra Pradesh, India",
    knowsAbout: [
      "Tirumala Pilgrim Accommodation",
      "Family and Group Rooms in Tirumala",
      "Balaji Nagar Tirumala Stay",
    ],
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

export type SchemaWebPageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage"
  | "ImageGallery";

export function getWebPageSchema({
  title,
  description,
  path,
  pageType = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  pageType?: SchemaWebPageType;
}) {
  const url = path === "/" ? business.domain : `${business.domain}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": pageType,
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

/**
 * ItemList of HotelRoom entries derived strictly from verified room catalog fields.
 * Omits unverified pricing, exact maxOccupancy numbers, or unverified amenities.
 */
export function getRoomsItemListSchema(listPath = "/rooms") {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${business.domain}${listPath}#rooms-list`,
    name: `Accommodation Room Types at ${business.name}`,
    numberOfItems: rooms.length,
    itemListElement: rooms.map((room, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "HotelRoom",
        name: room.name,
        description: room.shortDescription,
        url: `${business.domain}/rooms#${room.slug}`,
        image: `${business.domain}${room.image}`,
        bed: room.bedConfiguration,
      },
    })),
  };
}

/**
 * ItemList of authentic property photographs as ImageObject entries.
 */
export function getGalleryImageObjectsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${business.domain}/gallery#image-list`,
    name: `${business.name} Property & Room Photographs`,
    numberOfItems: galleryItems.length,
    itemListElement: galleryItems.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "ImageObject",
        name: item.caption,
        description: item.alt,
        contentUrl: `${business.domain}${item.src}`,
        width: item.width,
        height: item.height,
        representativeOfPage: idx === 0,
      },
    })),
  };
}

/**
 * ItemList linking all published Tirumala travel & pilgrimage guides on /blog.
 */
export function getBlogCollectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${business.domain}/blog#articles-list`,
    name: `Tirumala Travel Guides & Articles | ${business.name}`,
    numberOfItems: blogPosts.length,
    itemListElement: blogPosts.map((post, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${business.domain}/blog/${post.slug}`,
      name: post.title,
    })),
  };
}

function estimateWordCount(post: BlogPost): number {
  const chunks: string[] = [post.title, post.excerpt];
  for (const section of post.sections) {
    chunks.push(section.heading, ...section.paragraphs);
    if (section.bullets) chunks.push(...section.bullets);
  }
  return chunks.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export function getBlogPostingSchema(post: BlogPost) {
  const url = `${business.domain}/blog/${post.slug}`;
  const keywords = getPageKeywords(`/blog/${post.slug}`);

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
    articleSection: post.badgeLabel,
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    wordCount: estimateWordCount(post),
    image: {
      "@type": "ImageObject",
      url: `${business.domain}${post.image}`,
      caption: post.imageAlt,
    },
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

export function getFAQPageSchema(items: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
