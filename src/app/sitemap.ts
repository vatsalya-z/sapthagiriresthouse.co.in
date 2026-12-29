import type { MetadataRoute } from "next";
import { business } from "@/data/business";
import { blogPosts } from "@/data/blog";
import { galleryItems } from "@/data/gallery";
import { rooms } from "@/data/rooms";

const STATIC_LAST_MODIFIED = new Date("2026-12-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const exteriorImage = `${business.domain}/images/exterior/sapthagiri-rest-house-exterior.jpg`;
  const roomImages = rooms.map((r) => `${business.domain}${r.image}`);
  const galleryImages = galleryItems.map((g) => `${business.domain}${g.src}`);

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
    images?: string[];
  }> = [
    {
      path: "/",
      priority: 1.0,
      changeFrequency: "weekly",
      images: [exteriorImage, ...roomImages],
    },
    {
      path: "/rooms",
      priority: 0.9,
      changeFrequency: "weekly",
      images: roomImages,
    },
    {
      path: "/tirumala-group-accommodation",
      priority: 0.85,
      changeFrequency: "monthly",
      images: roomImages,
    },
    {
      path: "/stay-in-balaji-nagar-tirumala",
      priority: 0.85,
      changeFrequency: "monthly",
      images: [exteriorImage],
    },
    {
      path: "/about",
      priority: 0.8,
      changeFrequency: "monthly",
      images: [exteriorImage],
    },
    {
      path: "/gallery",
      priority: 0.8,
      changeFrequency: "monthly",
      images: galleryImages,
    },
    {
      path: "/blog",
      priority: 0.8,
      changeFrequency: "weekly",
    },
    {
      path: "/contact",
      priority: 0.9,
      changeFrequency: "monthly",
      images: [exteriorImage],
    },
  ];

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${business.domain}/blog/${post.slug}`,
    lastModified: new Date(post.updatedISO),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${business.domain}${post.image}`],
  }));

  return [
    ...staticRoutes.map((route) => ({
      url:
        route.path === "/" ? business.domain : `${business.domain}${route.path}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(route.images ? { images: route.images } : {}),
    })),
    ...blogEntries,
  ];
}
