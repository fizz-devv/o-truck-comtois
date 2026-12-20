import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/otruck";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/tournee", "/carte", "/privatisation"];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/tournee" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
