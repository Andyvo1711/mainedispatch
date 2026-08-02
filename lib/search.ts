import type { Article } from "@/types/article";
import { getAllArticles } from "@/lib/articles";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";
import { getRegionName } from "@/lib/regions";

export function searchArticles(query: unknown): Article[] {
  if (!query || typeof query !== "string") return [];
  const trimmed = query.trim();
  if (!trimmed) return [];

  const needle = trimmed.toLowerCase();
  const all = getAllArticles();

  return all.filter((article) => {
    const haystack = [
      article.title,
      article.excerpt,
      article.content,
      getCategoryName(article.category),
      article.category,
      article.location ? getLocationName(article.location) : "",
      article.region ? getRegionName(article.region) : "",
      ...(article.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(needle);
  });
}
