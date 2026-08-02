import type { MetadataRoute } from "next";
import { getAllArticles, getAllTags } from "@/lib/articles";
import { CATEGORIES } from "@/lib/categories";
import { LOCATIONS } from "@/lib/locations";
import { formatISODate } from "@/lib/dates";
import { getSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${base}/archive`, lastModified: now, changeFrequency: "hourly", priority: 0.8 },
    { url: `${base}/search`, lastModified: now, changeFrequency: "daily", priority: 0.4 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/editorial-standards`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/corrections`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${base}/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const locationPages: MetadataRoute.Sitemap = LOCATIONS.map((loc) => ({
    url: `${base}/local/${loc.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  const tagPages: MetadataRoute.Sitemap = getAllTags().map((tag) => ({
    url: `${base}/tag/${tag.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  const articlePages: MetadataRoute.Sitemap = getAllArticles().map((article) => {
    const lastModified = formatISODate(article.date);
    return {
      url: `${base}/article/${article.slug}`,
      lastModified: lastModified ? new Date(lastModified) : now,
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  return [...staticPages, ...categoryPages, ...locationPages, ...tagPages, ...articlePages];
}
