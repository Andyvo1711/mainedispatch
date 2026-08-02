import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
  searchParams?: Record<string, string | undefined>;
}

function buildHref(
  basePath: string,
  page: number,
  searchParams: Record<string, string | undefined> = {}
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page") continue;
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
  searchParams = {},
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-2 mt-14 flex-wrap"
    >
      {currentPage > 1 ? (
        <Link
          href={buildHref(basePath, currentPage - 1, searchParams)}
          className="flex items-center gap-1 px-3 py-2 border border-line text-sm text-ink hover:border-signal-red hover:text-signal-red transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} strokeWidth={1.5} />
          Previous
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 border border-line text-sm text-granite cursor-not-allowed">
          <ChevronLeft size={16} strokeWidth={1.5} />
          Previous
        </span>
      )}

      {start > 1 && (
        <>
          <Link
            href={buildHref(basePath, 1, searchParams)}
            className="px-3 py-2 border border-line text-sm text-ink hover:border-signal-red hover:text-signal-red transition-colors"
          >
            1
          </Link>
          {start > 2 && <span className="px-1 text-granite">…</span>}
        </>
      )}

      {pages.map((p) =>
        p === currentPage ? (
          <span
            key={p}
            aria-current="page"
            className="px-3 py-2 border border-signal-red bg-signal-red text-white text-sm"
          >
            {p}
          </span>
        ) : (
          <Link
            key={p}
            href={buildHref(basePath, p, searchParams)}
            className="px-3 py-2 border border-line text-sm text-ink hover:border-signal-red hover:text-signal-red transition-colors"
          >
            {p}
          </Link>
        )
      )}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-1 text-granite">…</span>}
          <Link
            href={buildHref(basePath, totalPages, searchParams)}
            className="px-3 py-2 border border-line text-sm text-ink hover:border-signal-red hover:text-signal-red transition-colors"
          >
            {totalPages}
          </Link>
        </>
      )}

      {currentPage < totalPages ? (
        <Link
          href={buildHref(basePath, currentPage + 1, searchParams)}
          className="flex items-center gap-1 px-3 py-2 border border-line text-sm text-ink hover:border-signal-red hover:text-signal-red transition-colors"
          aria-label="Next page"
        >
          Next
          <ChevronRight size={16} strokeWidth={1.5} />
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-3 py-2 border border-line text-sm text-granite cursor-not-allowed">
          Next
          <ChevronRight size={16} strokeWidth={1.5} />
        </span>
      )}
    </nav>
  );
}
