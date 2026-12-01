import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { materials } from "@/content/materials";
import { SITE_URL } from "@/lib/site";

const PATHS = ["", "/materials", "/projects", "/production", "/innovation", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const all = [...PATHS, ...materials.map((m) => `/materials/${m.slug}`)];
  return all.map((path) => ({
    url: `${SITE_URL}/pt${path}`,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.startsWith("/materials") ? 0.8 : 0.6,
  }));
}
