import Link from "next/link";
import type { Article } from "@/types/article";
import ArticleCard from "@/components/ArticleCard";

export default function HomeSection({
  title,
  href,
  articles,
  variant = "vertical",
  columns = 3,
}: {
  title: string;
  href: string;
  articles: Article[];
  variant?: "vertical" | "portrait";
  columns?: 2 | 3;
}) {
  if (articles.length === 0) return null;
  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-8 pt-12 pb-4">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink">{title}</h2>
        <Link
          href={href}
          className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:opacity-60 transition-opacity"
        >
          View all
        </Link>
      </div>
      <div
        className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${
          columns === 3 ? "lg:grid-cols-3" : "lg:px-24"
        }`}
      >
        {articles.map((a) => (
          <ArticleCard
            key={a.slug}
            article={a}
            variant={variant}
            showExcerpt={false}
            imageSizes="(max-width: 768px) 100vw, 33vw"
          />
        ))}
      </div>
    </section>
  );
}
