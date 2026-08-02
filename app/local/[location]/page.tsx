import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCATIONS, getLocationBySlug } from "@/lib/locations";
import { getArticlesByLocation } from "@/lib/articles";
import { paginate, parsePageParam } from "@/lib/pagination";
import { buildPaginatedMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";
import ArticleCard from "@/components/ArticleCard";
import Pagination from "@/components/Pagination";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

interface LocalPageProps {
  params: Promise<{ location: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return LOCATIONS.map((l) => ({ location: l.slug }));
}

export async function generateMetadata({ params, searchParams }: LocalPageProps): Promise<Metadata> {
  const { location: slug } = await params;
  const { page } = await searchParams;
  const location = getLocationBySlug(slug);
  if (!location) return { title: "Not Found | Maine Dispatch" };
  return buildPaginatedMetadata({
    title: `${location.name} News`,
    description: `Reporting from ${location.name}, part of Maine Dispatch's ${location.region} coverage.`,
    path: `/local/${location.slug}`,
    page: parsePageParam(page),
  });
}

export default async function LocalPage({ params, searchParams }: LocalPageProps) {
  const { location: slug } = await params;
  const { page: pageParam } = await searchParams;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const page = parsePageParam(pageParam);
  const articles = getArticlesByLocation(location.slug);
  const result = paginate(articles, page, 12);

  const featured = page === 1 ? result.items[0] : null;
  const gridItems = page === 1 ? result.items.slice(1) : result.items;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Regions", path: "/archive" },
    { name: location.name, path: `/local/${location.slug}` },
  ]);

  return (
    <div className="bg-paper">
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: location.name }]} />

        <div className="max-w-2xl mt-4 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
            {location.region}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ink mt-2">
            {location.name}
          </h1>
          <p className="text-muted mt-3 leading-relaxed">
            Dispatches and regional reporting from {location.name} and the
            surrounding {location.region} area.
          </p>
        </div>

        {result.totalItems === 0 ? (
          <div className="border border-line py-16 px-6 text-center">
            <p className="text-muted text-sm">
              No dispatches have been filed from {location.name} yet. Check
              back soon.
            </p>
          </div>
        ) : (
          <>
            {featured && (
              <div className="mb-12 pb-12 border-b border-line/30">
                <ArticleCard article={featured} variant="horizontal" imageSizes="100vw" />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {gridItems.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>

            <Pagination
              basePath={`/local/${location.slug}`}
              currentPage={result.currentPage}
              totalPages={result.totalPages}
              searchParams={{ page: pageParam }}
            />
          </>
        )}
      </div>
    </div>
  );
}
