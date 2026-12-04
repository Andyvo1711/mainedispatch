export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (url && typeof url === "string" && url.trim()) {
    return url.trim().replace(/\/$/, "");
  }
  return "https://www.mainedispatch.cloud";
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname) return base;
  return `${base}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
