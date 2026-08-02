import type { ArticleSummary } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface ArticleListProps {
  articles: ArticleSummary[];
  emptyMessage?: string;
}

export default function ArticleList({
  articles,
  emptyMessage = "No dispatches are available in this section yet.",
}: ArticleListProps) {
  if (!articles.length) {
    return (
      <div className="border border-line bg-fog-light/40 py-16 px-6 text-center">
        <p className="text-muted text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
