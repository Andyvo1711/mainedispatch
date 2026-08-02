import type { Article } from "@/types/article";
import { absoluteUrl, getSiteUrl } from "@/lib/utils";
import { safeImage } from "@/lib/images";
import { formatISODate } from "@/lib/dates";
import { getCategoryName } from "@/lib/categories";

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "Maine Dispatch",
    url: getSiteUrl(),
    description:
      "Maine Dispatch is a statewide news publication reporting from across Maine.",
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Maine Dispatch",
    url: getSiteUrl(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${getSiteUrl()}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function getArticleJsonLd(article: Article) {
  const publishedTime = formatISODate(article.date);
  if (!publishedTime) return null;

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt || undefined,
    image: [safeImage(article.image).startsWith("http") ? safeImage(article.image) : absoluteUrl(safeImage(article.image))],
    datePublished: publishedTime,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "Maine Dispatch",
      url: getSiteUrl(),
    },
    mainEntityOfPage: absoluteUrl(`/article/${article.slug}`),
    articleSection: getCategoryName(article.category),
  };
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
