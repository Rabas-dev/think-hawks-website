import type { MetadataRoute } from "next";
import { services, blogPosts } from "@/lib/data";

const BASE_URL = "https://thinkhawks.com";

// Static content update dates instead of a single changing build timestamp so
// search engines can trust <lastmod> signals.
const CORE_UPDATED = new Date("2026-12-08");
const LEGAL_UPDATED = new Date("2026-06-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/about`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/services`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/ecommerce`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/academy`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/portfolio`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/blog`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/contact`, lastModified: CORE_UPDATED },
    { url: `${BASE_URL}/privacy-policy`, lastModified: LEGAL_UPDATED },
    { url: `${BASE_URL}/terms`, lastModified: LEGAL_UPDATED },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/services/${s.id}`,
    lastModified: CORE_UPDATED,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.modifiedIso ?? p.publishedIso),
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
