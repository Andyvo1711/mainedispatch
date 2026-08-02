import type { PaginatedResult } from "@/types/article";

export const DEFAULT_PAGE_SIZE = 12;

export function parsePageParam(value: unknown): number {
  const num = typeof value === "string" ? parseInt(value, 10) : Number(value);
  if (!Number.isFinite(num) || Number.isNaN(num) || num < 1) return 1;
  return Math.floor(num);
}

export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number = DEFAULT_PAGE_SIZE
): PaginatedResult<T> {
  const safePageSize = pageSize > 0 ? pageSize : DEFAULT_PAGE_SIZE;
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize;
  const end = start + safePageSize;

  return {
    items: items.slice(start, end),
    currentPage: safePage,
    totalPages,
    totalItems,
    pageSize: safePageSize,
    hasNext: safePage < totalPages,
    hasPrev: safePage > 1,
  };
}
