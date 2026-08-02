import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { getRelatedArticles } from "@/lib/related";
import { formatDisplayDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";
import { getRegionName } from "@/lib/regions";
import { buildArticleMetadata } from "@/lib/metadata";
import { getArticleJsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/utils";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";
import ShareButtons from "@/components/ShareButtons";
import RelatedArticles from "@/components/RelatedArticles";
import Newsletter from "@/components/Newsletter";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found | Maine Dispatch" };
  }
  return buildArticleMetadata(article);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const allInCategory = getAllArticles().filter((a) => a.category === article.category);
  const currentIndex = allInCategory.findIndex((a) => a.slug === article.slug);
  const previous = currentIndex > 0 ? allInCategory[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < allInCategory.length - 1
      ? allInCategory[currentIndex + 1]
      : null;

  const related = getRelatedArticles(article, 3);
  const categoryName = getCategoryName(article.category);
  const locationName = article.location ? getLocationName(article.location) : null;
  const regionName = article.region ? getRegionName(article.region) : null;

  const articleJsonLd = getArticleJsonLd(article);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Maine", path: "/category/maine" },
    { name: categoryName, path: `/category/${article.category}` },
    { name: article.title, path: `/article/${article.slug}` },
  ]);

  return (
    <article className="bg-paper">
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}

      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        <DispatchBreadcrumb
          items={
            article.category === "maine"
              ? [{ label: categoryName }]
              : [{ label: "Maine", href: "/category/maine" }, { label: categoryName }]
          }
        />

        <div className="mt-6">
          {article.breaking && (
            <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-white bg-signal-red px-2 py-1 mb-3">
              Breaking
            </span>
          )}
          <span className="font-mono text-xs uppercase tracking-widest text-signal-red block">
            {categoryName}
            {locationName ? ` / ${locationName}` : regionName ? ` / ${regionName}` : ""}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-ink mt-3">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-lg text-muted mt-4 leading-relaxed">{article.excerpt}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-5 border-t border-line">
            <div className="font-mono text-xs text-granite uppercase tracking-wide">
              <span className="text-ink">{article.author}</span>
              {article.authorRole ? ` — ${article.authorRole}` : ""}
              <span className="mx-2">·</span>
              {formatDisplayDate(article.date)}
              <span className="mx-2">·</span>
              {article.readingTime} min read
            </div>
            <ShareButtons url={absoluteUrl(`/article/${article.slug}`)} title={article.title} />
          </div>
        </div>
      </div>

      <div className="relative w-full aspect-[16/9] max-w-5xl mx-auto overflow-hidden bg-fog-light">
        <Image
          src={safeImage(article.image)}
          alt={article.imageCaption ?? ""}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </div>
      {article.imageCaption && (
        <p className="max-w-3xl mx-auto px-4 sm:px-6 text-xs text-granite mt-2 italic">
          {article.imageCaption}
        </p>
      )}

      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="article-body text-ink text-[17px]">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
        </div>

        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-line">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tag/${tag.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                className="font-mono text-[11px] uppercase tracking-wide text-muted border border-line px-3 py-1.5 hover:border-signal-red hover:text-signal-red transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10 pt-8 border-t border-line text-sm">
          {previous ? (
            <Link href={`/article/${previous.slug}`} className="group max-w-xs">
              <span className="font-mono text-[10px] uppercase tracking-widest text-granite">
                Previous
              </span>
              <span className="block text-ink group-hover:text-signal-red transition-colors mt-1">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/article/${next.slug}`} className="group max-w-xs sm:text-right">
              <span className="font-mono text-[10px] uppercase tracking-widest text-granite">
                Next
              </span>
              <span className="block text-ink group-hover:text-signal-red transition-colors mt-1">
                {next.title}
              </span>
            </Link>
          )}
        </div>

        <RelatedArticles articles={related} />
      </div>

      <Newsletter />
    </article>
  );
}
