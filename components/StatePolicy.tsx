import Link from "next/link";
import type { ArticleSummary } from "@/types/article";
import { getLocationName } from "@/lib/locations";
import { formatShortDate } from "@/lib/dates";

interface StatePolicyProps {
  lead: ArticleSummary;
  supporting: ArticleSummary[];
}

export default function StatePolicy({ lead, supporting }: StatePolicyProps) {
  return (
    <section aria-labelledby="state-policy-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
            Politics
          </span>
          <h2 id="state-policy-heading" className="font-serif text-3xl sm:text-4xl text-ink mt-2">
            State &amp; Policy
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Government, public institutions and decisions affecting Maine communities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          <div className="lg:col-span-2">
            <Link href={`/article/${lead.slug}`} className="group block border-b border-line pb-8">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {lead.location ? `${getLocationName(lead.location)} Report` : "State House Report"}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
                {lead.title}
              </h3>
              <p className="text-muted mt-3 leading-relaxed max-w-2xl">{lead.excerpt}</p>
              <span className="font-mono text-xs text-granite mt-4 block">
                {lead.author} — {formatShortDate(lead.date)}
              </span>
            </Link>

            <div className="grid sm:grid-cols-3 gap-x-8 gap-y-6 mt-8">
              {supporting.map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {article.location ? getLocationName(article.location) : "Statewide"}
                  </span>
                  <h4 className="font-serif text-base leading-snug text-ink group-hover:text-signal-red transition-colors mt-1.5">
                    {article.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

          <aside className="border border-line p-6 h-fit bg-fog-light/40">
            <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
              What Changes
            </span>
            <div className="mt-4 space-y-4 text-sm text-ink leading-relaxed">
              <div>
                <span className="font-semibold block mb-1">What happened</span>
                <p className="text-muted">{lead.excerpt}</p>
              </div>
              <div>
                <span className="font-semibold block mb-1">Who is affected</span>
                <p className="text-muted">
                  Residents, local officials and institutions in{" "}
                  {lead.location ? getLocationName(lead.location) : "communities across Maine"}.
                </p>
              </div>
              <div>
                <span className="font-semibold block mb-1">What happens next</span>
                <p className="text-muted">
                  Maine Dispatch will continue following this story as state and
                  local officials respond.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
