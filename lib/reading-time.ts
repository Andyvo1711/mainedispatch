const WORDS_PER_MINUTE = 220;

export function calculateReadingTime(content: unknown): number {
  if (!content || typeof content !== "string") return 1;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / WORDS_PER_MINUTE);
  return Math.max(1, minutes);
}
