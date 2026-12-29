import type { Metadata } from "next";
import { business } from "@/data/business";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/images/exterior/sapthagiri-hero-exterior.jpg",
  noIndex = false,
}: PageSeoOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl =
    normalizedPath === "/"
      ? business.domain
      : `${business.domain}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: business.name,
      title: `${title} | ${business.name}`,
      description,
      images: [
        {
          url: image,
          alt: `${business.name} in ${business.shortLocation}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${business.name}`,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
