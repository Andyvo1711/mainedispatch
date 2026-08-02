import { NextRequest, NextResponse } from "next/server";
import { searchArticles } from "@/lib/search";
import { paginate, parsePageParam } from "@/lib/pagination";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const page = parsePageParam(searchParams.get("page"));

  const results = searchArticles(query);
  const paginated = paginate(results, page, 12);

  return NextResponse.json({
    query,
    totalResults: paginated.totalItems,
    currentPage: paginated.currentPage,
    totalPages: paginated.totalPages,
    results: paginated.items.map((article) => ({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      category: article.category,
      location: article.location ?? null,
      region: article.region ?? null,
      date: article.date,
      readingTime: article.readingTime,
      image: article.image ?? null,
    })),
  });
}
