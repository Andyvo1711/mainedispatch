import type { Article } from "@/types/article";
import { getAllArticles } from "@/lib/articles";
import { compareByDateDesc } from "@/lib/dates";

export function getRelatedArticles(current: Article, limit: number = 3): Article[] {
  const all = getAllArticles().filter((a) => a.slug !== current.slug);

  const scored = all.map((article) => {
    let score = 0;
    if (article.category === current.category) score += 3;

    const currentTags = new Set((current.tags ?? []).map((t) => t.toLowerCase()));
    const sharedTags = (article.tags ?? []).filter((t) =>
      currentTags.has(t.toLowerCase())
    ).length;
    score += sharedTags * 2;

    if (current.location && article.location === current.location) score += 2;
    if (current.region && article.region === current.region) score += 1;

    return { article, score };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return compareByDateDesc(a.article, b.article);
  });

  const related = scored.filter((s) => s.score > 0).map((s) => s.article);
  const filled = related.length >= limit
    ? related
    : related.concat(
        all
          .filter((a) => !related.includes(a))
          .sort(compareByDateDesc)
      );

  return filled.slice(0, limit);
}
