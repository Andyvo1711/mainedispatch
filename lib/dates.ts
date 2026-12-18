const DATE_FALLBACK = "Date unavailable";

export function isValidDate(value: unknown): value is string {
  if (!value || typeof value !== "string") return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
}

export function safeParseDate(value: unknown): Date | null {
  if (!value || typeof value !== "string") return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

export function formatDisplayDate(value: unknown): string {
  const parsed = safeParseDate(value);
  if (!parsed) return DATE_FALLBACK;
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatShortDate(value: unknown): string {
  const parsed = safeParseDate(value);
  if (!parsed) return DATE_FALLBACK;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatISODate(value: unknown): string | null {
  const parsed = safeParseDate(value);
  if (!parsed) return null;
  return parsed.toISOString();
}

export function compareByDateDesc(
  a: { date?: string },
  b: { date?: string }
): number {
  const aDate = safeParseDate(a.date);
  const bDate = safeParseDate(b.date);
  if (aDate && bDate) return bDate.getTime() - aDate.getTime();
  if (aDate && !bDate) return -1;
  if (!aDate && bDate) return 1;
  return 0;
}

export function getTodayDispatchLine(): { day: string; date: string } {
  const now = new Date();
  const day = now.toLocaleDateString("en-US", { weekday: "long" });
  const date = now
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();
  return { day: day.toUpperCase(), date };
}

export function formatDotDate(value: unknown): string {
  const parsed = safeParseDate(value);
  if (!parsed) return DATE_FALLBACK;
  const m = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  const d = String(parsed.getUTCDate()).padStart(2, "0");
  return `${m}.${d}.${parsed.getUTCFullYear()}`;
}
