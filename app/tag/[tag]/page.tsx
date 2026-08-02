import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticlesByTag, getAllTags } from "@/lib/articles";
import { slugToTagLabel } from "@/lib/tags";
import { paginate, parsePageParam } from "@/lib/pagination";
import { buildPaginatedMetadata } from "@/lib/metadata";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

interface TagPageProps {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({
    tag: tag.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
  }));
}

export async function generateMetadata({ params, searchParams }: TagPageProps): Promise<Metadata> {
  const { tag: slug } = await params;
  const { page } = await searchParams;
  const allTags = getAllTags();
  const label = slugToTagLabel(slug, allTags);
  return buildPaginatedMetadata({
    title: `Tag: ${label}`,
    description: `Every Maine Dispatch report tagged ${label}.`,
    path: `/tag/${slug}`,
    page: parsePageParam(page),
  });
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const { tag: slug } = await params;
  const { page: pageParam } = await searchParams;
  if (!slug) notFound();

  const allTags = getAllTags();
  const label = slugToTagLabel(slug, allTags);
  const page = parsePageParam(pageParam);
  const articles = getArticlesByTag(slug);
  const result = paginate(articles, page, 12);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Tags" }, { label }]} />

        <div className="max-w-2xl mt-4 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
            Tag
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-ink mt-2">{label}</h1>
          <p className="text-muted mt-3 leading-relaxed">
            {result.totalItems} {result.totalItems === 1 ? "dispatch" : "dispatches"} tagged
            &ldquo;{label}&rdquo;.
          </p>
        </div>

        <ArticleList
          articles={result.items}
          emptyMessage={`No dispatches are tagged "${label}" yet.`}
        />

        <Pagination
          basePath={`/tag/${slug}`}
          currentPage={result.currentPage}
          totalPages={result.totalPages}
          searchParams={{ page: pageParam }}
        />
      </div>
    </div>
  );
}
