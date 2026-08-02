import Link from "next/link";
import type { ArticleSummary } from "@/types/article";
import { formatShortDate } from "@/lib/dates";

interface OpinionAnalysisProps {
  lead: ArticleSummary;
  supporting: ArticleSummary[];
}

export default function OpinionAnalysis({ lead, supporting }: OpinionAnalysisProps) {
  return (
    <section aria-labelledby="opinion-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex items-baseline justify-between max-w-3xl mb-10 flex-wrap gap-2">
          <div>
            <h2 id="opinion-heading" className="font-serif text-3xl sm:text-4xl text-ink">
              Opinion &amp; Analysis
            </h2>
            <p className="text-muted mt-3 leading-relaxed max-w-xl">
              Commentary, essays and long-form analysis from Maine voices.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
            Second Edition
          </span>
        </div>

        <Link href={`/article/${lead.slug}`} className="group block max-w-3xl border-b border-line pb-10">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
            {lead.author}
            {lead.authorRole ? ` — ${lead.authorRole}` : ""}
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl leading-tight text-ink group-hover:text-signal-red transition-colors mt-3">
            {lead.title}
          </h3>
          <p className="text-lg text-muted mt-4 leading-relaxed font-serif italic">
            &ldquo;{lead.excerpt}&rdquo;
          </p>
          <span className="font-mono text-xs text-granite mt-4 block">
            {formatShortDate(lead.date)} — {lead.readingTime} min read
          </span>
        </Link>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-8 mt-10">
          {supporting.map((article) => (
            <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {article.author}
              </span>
              <h4 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors mt-1.5">
                {article.title}
              </h4>
              <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
