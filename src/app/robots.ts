import type { MetadataRoute } from "next";
import { ROBOTS_INDEX, SITE_URL } from "@/lib/site";

/** Concept prototype: crawling disabled unless ALLOW_INDEXING=true. */
export default function robots(): MetadataRoute.Robots {
  return ROBOTS_INDEX
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
