import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Article, ArticleFrontmatter } from "@/types/article";
import { compareByDateDesc } from "@/lib/dates";
import { calculateReadingTime } from "@/lib/reading-time";
import { normalizeCategorySlug } from "@/lib/categories";
import { normalizeLocationSlug } from "@/lib/locations";
import { normalizeRegionSlug } from "@/lib/regions";
import { normalizeTags } from "@/lib/tags";

const CONTENT_DIR = path.join(process.cwd(), "content", "articles");

let cachedArticles: Article[] | null = null;

function readMarkdownFilenames(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.toLowerCase().endsWith(".md"));
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseArticleFile(filename: string): Article | null {
  try {
    const filePath = path.join(CONTENT_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);

    if (!data || typeof data !== "object") return null;
    const fm = data as Record<string, unknown>;

    const title = typeof fm.title === "string" && fm.title.trim() ? fm.title.trim() : null;
    if (!title) return null;

    const slug =
      typeof fm.slug === "string" && fm.slug.trim()
        ? slugify(fm.slug)
        : slugify(filename.replace(/\.md$/i, ""));

    const frontmatter: ArticleFrontmatter = {
      title,
      slug,
      excerpt:
        typeof fm.excerpt === "string" && fm.excerpt.trim()
          ? fm.excerpt.trim()
          : "",
      date: typeof fm.date === "string" ? fm.date : "",
      author:
        typeof fm.author === "string" && fm.author.trim()
          ? fm.author.trim()
          : "Maine Dispatch Staff",
      authorRole:
        typeof fm.authorRole === "string" ? fm.authorRole.trim() : undefined,
      category: normalizeCategorySlug(fm.category),
      location: normalizeLocationSlug(fm.location) ?? undefined,
      region: normalizeRegionSlug(fm.region) ?? undefined,
      image: typeof fm.image === "string" ? fm.image.trim() : undefined,
      imageCaption:
        typeof fm.imageCaption === "string" ? fm.imageCaption.trim() : undefined,
      featured: Boolean(fm.featured),
      breaking: Boolean(fm.breaking),
      tags: normalizeTags(fm.tags),
    };

    return {
      ...frontmatter,
      content: content ?? "",
      readingTime: calculateReadingTime(content),
    };
  } catch {
    return null;
  }
}

export function getAllArticles(): Article[] {
  if (cachedArticles) return cachedArticles;

  const filenames = readMarkdownFilenames();
  const articles: Article[] = [];
  const seenSlugs = new Set<string>();

  for (const filename of filenames) {
    const article = parseArticleFile(filename);
    if (!article) continue;
    if (seenSlugs.has(article.slug)) continue;
    seenSlugs.add(article.slug);
    articles.push(article);
  }

  articles.sort(compareByDateDesc);
  cachedArticles = articles;
  return cachedArticles;
}

export function getArticleBySlug(slug: string): Article | null {
  if (!slug) return null;
  const normalized = slugify(slug);
  return getAllArticles().find((a) => a.slug === normalized) ?? null;
}

export function getArticlesByCategory(category: string): Article[] {
  const normalized = normalizeCategorySlug(category);
  return getAllArticles().filter((a) => a.category === normalized);
}

export function getArticlesByCategories(categories: string[]): Article[] {
  const normalized = categories.map((c) => normalizeCategorySlug(c));
  return getAllArticles().filter((a) => normalized.includes(a.category));
}

export function getArticlesByLocation(location: string): Article[] {
  const normalized = normalizeLocationSlug(location);
  if (!normalized) return [];
  return getAllArticles().filter(
    (a) => a.location === normalized || a.region === normalized
  );
}

export function getArticlesByRegion(region: string): Article[] {
  const normalized = normalizeRegionSlug(region);
  if (!normalized) return [];
  return getAllArticles().filter((a) => a.region === normalized);
}

export function getArticlesByTag(tagSlug: string): Article[] {
  if (!tagSlug) return [];
  return getAllArticles().filter((a) =>
    (a.tags ?? []).some((t) => tagToSlugLocal(t) === tagSlug)
  );
}

function tagToSlugLocal(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function getFeaturedArticles(limit?: number): Article[] {
  const featured = getAllArticles().filter((a) => a.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getBreakingArticles(limit?: number): Article[] {
  const breaking = getAllArticles().filter((a) => a.breaking);
  return typeof limit === "number" ? breaking.slice(0, limit) : breaking;
}

export function getRecentArticles(limit?: number): Article[] {
  const all = getAllArticles();
  return typeof limit === "number" ? all.slice(0, limit) : all;
}

export function getAllTags(): string[] {
  const tagSet = new Map<string, string>();
  for (const article of getAllArticles()) {
    for (const tag of article.tags ?? []) {
      const slug = tagToSlugLocal(tag);
      if (!tagSet.has(slug)) tagSet.set(slug, tag);
    }
  }
  return Array.from(tagSet.values());
}

export function getAllCategorySlugsInUse(): string[] {
  const set = new Set<string>();
  for (const article of getAllArticles()) set.add(article.category);
  return Array.from(set);
}

export function getAllLocationSlugsInUse(): string[] {
  const set = new Set<string>();
  for (const article of getAllArticles()) {
    if (article.location) set.add(article.location);
    if (article.region) set.add(article.region);
  }
  return Array.from(set);
}
