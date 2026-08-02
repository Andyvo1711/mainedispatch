import type { ArticleSummary } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

interface RelatedArticlesProps {
  articles: ArticleSummary[];
}

export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (!articles.length) return null;

  return (
    <section aria-labelledby="related-heading" className="border-t border-line pt-10 mt-14">
      <h2
        id="related-heading"
        className="font-mono text-xs uppercase tracking-widest text-muted mb-6"
      >
        Related Dispatches
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} showExcerpt={false} />
        ))}
      </div>
    </section>
  );
}
