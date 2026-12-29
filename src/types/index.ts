export interface BusinessInfo {
  name: string;
  tagline: string;
  domain: string;
  shortLocation: string;
  address: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    countryCode: string;
    full: string;
  };
  checkInTime: string;
  checkOutTime: string;
  checkInISO: string;
  checkOutISO: string;
  googleRating: number;
  googleReviewCount: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  googleMapsUrl: string;
  googleReviewsUrl: string;
  copyrightYear: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  bedConfiguration: string;
  shortBedLabel: string;
  suitability: string;
  guestRangeLabel: string;
  capacityLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  needsVerification: boolean;
}

export type GalleryCategory =
  | "All"
  | "Rooms"
  | "Property"
  | "Bathrooms"
  | "Interiors"
  | "Surroundings";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  categories: Exclude<GalleryCategory, "All">[];
  gridSpan: "col-4" | "col-2" | "col-3";
  objectPosition?: string;
  featuredOnHome?: boolean;
  width: number;
  height: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "bed"
    | "map-pin"
    | "users"
    | "shield-check"
    | "clock"
    | "whatsapp";
}

export type BlogTabCategory =
  | "All Articles"
  | "Travel Guide"
  | "Temple Information"
  | "Accommodation"
  | "Travel Tips";

export type BlogSidebarCategory =
  | "Tirumala Travel Guide"
  | "Temple Information"
  | "Accommodation Guide"
  | "Local Attractions"
  | "Travel Tips";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  badgeLabel: string;
  badgeTone?: "dark" | "light";
  tabCategory: Exclude<BlogTabCategory, "All Articles">;
  sidebarCategories: BlogSidebarCategory[];
  publishedDate: string;
  publishedISO: string;
  updatedDate: string;
  updatedISO: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  popular?: boolean;
  sections: BlogSection[];
  faqs?: FAQItem[];
}
