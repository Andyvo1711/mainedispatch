export function normalizeTag(value: unknown): string | null {
  if (!value || typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed;
}

export function tagToSlug(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export function normalizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    const tag = normalizeTag(item);
    if (!tag) continue;
    const slug = tagToSlug(tag);
    if (seen.has(slug)) continue;
    seen.add(slug);
    result.push(tag);
  }
  return result;
}

export function slugToTagLabel(slug: string, allTags: string[]): string {
  const match = allTags.find((t) => tagToSlug(t) === slug);
  if (match) return match;
  return slug
    .split("-")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}
