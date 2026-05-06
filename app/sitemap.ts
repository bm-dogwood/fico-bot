import { MetadataRoute } from "next";

const SITE_URL = process.env.SITE_URL || "https://fico.bot";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
  ];

  const seoPages = [
    "/what-is-a-good-credit-score",
    "/how-to-improve-credit-score",
    "/credit-score-ranges",
    "/fico-vs-vantagescore",
    "/credit-score-simulator",
    "/dispute-letter-templates",
    "/credit-card-comparison",
    "/tips-to-raise-credit-score",
  ];

  const seoRoutes: MetadataRoute.Sitemap = seoPages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...seoRoutes];
}
