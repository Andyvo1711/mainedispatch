import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { paginate, parsePageParam } from "@/lib/pagination";
import { getCategoryTheme } from "@/lib/category-theme";
import { buildPaginatedMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";
import ArticleCard from "@/components/ArticleCard";
import Pagination from "@/components/Pagination";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params, searchParams }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const { page } = await searchParams;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Not Found | Maine Dispatch" };
  return buildPaginatedMetadata({
    title: category.name,
    description: category.subtitle,
    path: `/category/${category.slug}`,
    page: parsePageParam(page),
  });
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category: slug } = await params;
  const { page: pageParam } = await searchParams;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const page = parsePageParam(pageParam);
  const articles = getArticlesByCategory(category.slug);
  const result = paginate(articles, page, 12);
  const theme = getCategoryTheme(category.slug);

  const featured = page === 1 ? result.items[0] : null;
  const gridItems = page === 1 ? result.items.slice(1) : result.items;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Maine", path: "/category/maine" },
    { name: category.name, path: `/category/${category.slug}` },
  ]);

  return (
    <div className={theme.sectionBg}>
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <DispatchBreadcrumb
          items={[{ label: category.name }]}
          light={theme.textColor === "text-white"}
        />

        <div className="max-w-2xl mt-4 mb-12">
          <h1 className={`font-serif text-3xl sm:text-4xl lg:text-5xl ${theme.textColor}`}>
            {category.name}
          </h1>
          <p className={`${theme.mutedColor} mt-3 leading-relaxed`}>{category.subtitle}</p>
        </div>

        {result.totalItems === 0 ? (
          <div className="border border-line py-16 px-6 text-center">
            <p className={`${theme.mutedColor} text-sm`}>
              No dispatches have been filed in this section yet. Check back soon.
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
                <ArticleCard key={article.slug} article={article} variant={theme.cardVariant} />
              ))}
            </div>

            <Pagination
              basePath={`/category/${category.slug}`}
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
