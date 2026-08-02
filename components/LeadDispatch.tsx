import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";
import { formatShortDate } from "@/lib/dates";

interface LeadDispatchProps {
  lead: ArticleSummary;
  supporting: ArticleSummary[];
}

export default function LeadDispatch({ lead, supporting }: LeadDispatchProps) {
  const locationLabel = lead.location ? getLocationName(lead.location) : null;

  return (
    <section aria-labelledby="lead-dispatch-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <h2 id="lead-dispatch-heading" className="sr-only">
          Lead Dispatch
        </h2>

        <Link href={`/article/${lead.slug}`} className="group block">
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-fog-light">
            <Image
              src={safeImage(lead.image)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-6 max-w-4xl">
            <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
              {getCategoryName(lead.category)}
              {locationLabel ? ` / ${locationLabel}` : ""}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-ink mt-3 group-hover:text-signal-red transition-colors">
              {lead.title}
            </h1>
            <p className="text-base sm:text-lg text-muted mt-4 max-w-2xl leading-relaxed">
              {lead.excerpt}
            </p>
          </div>
        </Link>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 max-w-4xl border-t border-line pt-5">
          <span className="font-mono text-xs text-granite uppercase tracking-wide">
            {lead.author} — {formatShortDate(lead.date)} — {lead.readingTime} min read
          </span>
          <Link
            href={`/article/${lead.slug}`}
            className="font-medium text-sm text-signal-red hover:underline underline-offset-4"
          >
            Read Dispatch →
          </Link>
        </div>

        {supporting.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-line">
            {supporting.map((article) => {
              const loc = article.location ? getLocationName(article.location) : null;
              return (
                <Link
                  key={article.slug}
                  href={`/article/${article.slug}`}
                  className="group block"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {loc ? `${loc} Report` : `${getCategoryName(article.category)} Report`}
                  </span>
                  <h3 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors mt-1.5">
                    {article.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
