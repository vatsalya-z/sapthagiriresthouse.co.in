import type { Metadata } from "next";
import { business } from "@/data/business";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/images/exterior/sapthagiri-rest-house-exterior.jpg",
  imageAlt,
  keywords,
  absoluteTitle = false,
  ogType = "website",
  noIndex = false,
}: PageSeoOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl =
    normalizedPath === "/"
      ? business.domain
      : `${business.domain}${normalizedPath}`;

  const socialTitle = title.includes(business.name)
    ? title
    : `${title} | ${business.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: ogType,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: business.name,
      title: socialTitle,
      description,
      images: [
        {
          url: image,
          alt: imageAlt ?? `${business.name} in ${business.shortLocation}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
