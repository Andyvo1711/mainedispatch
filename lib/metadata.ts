import type { Metadata } from "next";
import type { Article } from "@/types/article";
import { absoluteUrl } from "@/lib/utils";
import { safeImage } from "@/lib/images";
import { formatISODate } from "@/lib/dates";

const SITE_NAME = "Maine Dispatch";
const DEFAULT_DESCRIPTION =
  "Maine Dispatch is a statewide news publication reporting from Portland, Bangor, Augusta, the Midcoast, DownEast, Aroostook County and every region between.";

interface PageMetadataOptions {
  title: string;
  description?: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const { title, description, path, image, type = "website" } = options;
  const url = absoluteUrl(path);
  const desc = description && description.trim() ? description.trim() : DEFAULT_DESCRIPTION;
  const img = safeImage(image);
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE_NAME,
      type,
      images: [{ url: img.startsWith("http") ? img : absoluteUrl(img) }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [img.startsWith("http") ? img : absoluteUrl(img)],
    },
  };
}

export function buildArticleMetadata(article: Article): Metadata {
  const base = buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/article/${article.slug}`,
    image: article.image,
    type: "article",
  });

  const publishedTime = formatISODate(article.date);

  return {
    ...base,
    authors: [{ name: article.author }],
    keywords: article.tags,
    openGraph: {
      ...base.openGraph,
      type: "article",
      ...(publishedTime ? { publishedTime } : {}),
      authors: [article.author],
    },
  };
}

export function buildPaginatedMetadata(options: {
  title: string;
  description?: string;
  path: string;
  page: number;
}): Metadata {
  const { title, description, path, page } = options;
  const suffix = page > 1 ? ` – Page ${page}` : "";
  const canonicalPath = page > 1 ? `${path}?page=${page}` : path;
  return buildPageMetadata({
    title: `${title}${suffix}`,
    description,
    path: canonicalPath,
  });
}
