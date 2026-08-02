import type { Metadata } from "next";
import { searchArticles } from "@/lib/search";
import { paginate, parsePageParam } from "@/lib/pagination";
import { buildPageMetadata } from "@/lib/metadata";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return buildPageMetadata({
    title: q ? `Search: ${q}` : "Search",
    description: "Search every Maine Dispatch report by title, location, region, category and tag.",
    path: "/search",
  });
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageParam } = await searchParams;
  const query = typeof q === "string" ? q : "";
  const page = parsePageParam(pageParam);

  const results = query.trim() ? searchArticles(query) : [];
  const result = paginate(results, page, 12);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Search" }]} />

        <div className="max-w-2xl mt-4 mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl text-ink">Search Maine Dispatch</h1>
          <form action="/search" method="get" className="mt-6 flex gap-3">
            <label htmlFor="search-query" className="sr-only">
              Search articles
            </label>
            <input
              id="search-query"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search by topic, town or region..."
              className="flex-1 border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-granite outline-none focus:border-signal-red"
            />
            <button
              type="submit"
              className="bg-signal-red text-white font-medium text-sm px-6 py-3 hover:bg-signal-red/90 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {query.trim() ? (
          <>
            <p className="text-sm text-muted mb-8">
              {result.totalItems} {result.totalItems === 1 ? "result" : "results"} for &ldquo;
              {query}&rdquo;
            </p>
            <ArticleList
              articles={result.items}
              emptyMessage={`No dispatches match "${query}". Try a different town, region or topic.`}
            />
            <Pagination
              basePath="/search"
              currentPage={result.currentPage}
              totalPages={result.totalPages}
              searchParams={{ q: query, page: pageParam }}
            />
          </>
        ) : (
          <p className="text-sm text-muted">
            Enter a search term to find dispatches from across Maine.
          </p>
        )}
      </div>
    </div>
  );
}
