export const FALLBACK_LANDSCAPE = "/images/placeholder-landscape.svg";
export const FALLBACK_PORTRAIT = "/images/placeholder-portrait.svg";

function isValidImageUrl(value: unknown): value is string {
  if (!value || typeof value !== "string") return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return true;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function safeImage(
  value: unknown,
  fallback: string = FALLBACK_LANDSCAPE
): string {
  if (isValidImageUrl(value)) return value as string;
  return fallback;
}
