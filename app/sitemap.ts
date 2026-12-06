import type { MetadataRoute } from "next";
import { LEGAL_LINKS, NAV_LINKS, SERVICES, getCanonicalUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { href: "/", priority: 1 },
    ...SERVICES.map((s) => ({ href: s.href, priority: 0.9 })),
    ...NAV_LINKS.filter((l) => l.href !== "/").map((l) => ({ href: l.href, priority: 0.6 })),
    ...LEGAL_LINKS.map((l) => ({ href: l.href, priority: 0.3 })),
  ];

  return pages.map((page) => ({
    url: getCanonicalUrl(page.href),
    changeFrequency: "monthly",
    priority: page.priority,
  }));
}
