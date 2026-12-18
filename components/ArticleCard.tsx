import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { formatDotDate } from "@/lib/dates";
import { safeImage, FALLBACK_PORTRAIT } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";

interface ArticleCardProps {
  article: ArticleSummary;
  variant?: "thumb" | "horizontal" | "vertical" | "portrait" | "row" | "minimal";
  showCategory?: boolean;
  showExcerpt?: boolean;
  imageSizes?: string;
}

export default function ArticleCard({
  article,
  variant = "vertical",
  showCategory = true,
  showExcerpt = true,
  imageSizes = "(max-width: 768px) 100vw, 400px",
}: ArticleCardProps) {
  const locationLabel = article.location ? getLocationName(article.location) : null;

  if (variant === "thumb") {
    return (
      <Link href={`/article/${article.slug}`} className="group flex gap-4 items-start">
        <div className="relative w-24 h-24 shrink-0 overflow-hidden bg-fog-light">
          <Image src={safeImage(article.image)} alt="" fill sizes="96px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
            {getCategoryName(article.category)}
          </span>
          <h3 className="font-sans font-semibold text-[15px] leading-snug text-ink group-hover:opacity-60 transition-opacity mt-1.5 line-clamp-3">
            {article.title}
          </h3>
          <span className="block text-xs text-muted mt-1.5">
            {formatDotDate(article.date)} by {article.author}
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "row") {
    return (
      <Link
        href={`/article/${article.slug}`}
        className="group flex gap-4 py-4 border-b border-line last:border-0"
      >
        <div className="relative w-24 h-20 sm:w-32 sm:h-24 shrink-0 overflow-hidden bg-fog-light">
          <Image
            src={safeImage(article.image)}
            alt=""
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center min-w-0">
          {showCategory && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink mb-1">
              {getCategoryName(article.category)}
              {locationLabel ? ` / ${locationLabel}` : ""}
            </span>
          )}
          <h3 className="font-sans font-semibold text-base sm:text-lg leading-snug text-ink group-hover:opacity-60 transition-opacity">
            {article.title}
          </h3>
        </div>
      </Link>
    );
  }

  if (variant === "minimal") {
    return (
      <Link href={`/article/${article.slug}`} className="group block py-3 border-b border-line/70 last:border-0">
        {showCategory && (
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
            {getCategoryName(article.category)}
          </span>
        )}
        <h3 className="font-sans font-semibold text-[15px] leading-snug text-ink group-hover:opacity-60 transition-opacity mt-1">
          {article.title}
        </h3>
      </Link>
    );
  }

  if (variant === "portrait") {
    return (
      <Link href={`/article/${article.slug}`} className="group block">
        <div className="relative w-full aspect-[4/5] overflow-hidden bg-fog-light">
          <Image
            src={safeImage(article.image, FALLBACK_PORTRAIT)}
            alt=""
            fill
            sizes={imageSizes}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-3">
          {showCategory && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              {getCategoryName(article.category)}
              {locationLabel ? ` / ${locationLabel}` : ""}
            </span>
          )}
          <h3 className="font-sans font-semibold text-lg leading-snug text-ink group-hover:opacity-60 transition-opacity mt-1.5">
            {article.title}
          </h3>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link href={`/article/${article.slug}`} className="group grid sm:grid-cols-2 gap-5 items-start">
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-fog-light">
          <Image
            src={safeImage(article.image)}
            alt=""
            fill
            sizes={imageSizes}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div>
          {showCategory && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              {getCategoryName(article.category)}
              {locationLabel ? ` / ${locationLabel}` : ""}
            </span>
          )}
          <h3 className="font-sans font-semibold text-xl leading-snug text-ink group-hover:opacity-60 transition-opacity mt-2">
            {article.title}
          </h3>
          {showExcerpt && (
            <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-3">
              {article.excerpt}
            </p>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <div className="relative w-full aspect-[3/2] overflow-hidden bg-fog-light">
        <Image
          src={safeImage(article.image)}
          alt=""
          fill
          sizes={imageSizes}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-3">
        {showCategory && (
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
            {getCategoryName(article.category)}
            {locationLabel ? ` / ${locationLabel}` : ""}
          </span>
        )}
        <h3 className="font-sans font-semibold text-lg leading-snug text-ink group-hover:opacity-60 transition-opacity mt-1.5">
          {article.title}
        </h3>
        {showExcerpt && (
          <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        )}
        <span className="block text-xs text-muted mt-2">
          {formatDotDate(article.date)} by {article.author}
        </span>
      </div>
    </Link>
  );
}
