import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/library",
    "/bundle",
    "/about",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
  ];

  return routes.map((route) => ({
    url: `${BUSINESS_INFO.domain}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/library" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/bundle" || route === "/library" ? 0.9 : 0.6,
  }));
}
