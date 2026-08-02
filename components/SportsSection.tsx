import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface SportsSectionProps {
  lead: ArticleSummary;
  supporting: ArticleSummary[];
}

const SAMPLE_SCORES = [
  { matchup: "Portland HS 3 — Bangor HS 1", note: "Hockey · Sample" },
  { matchup: "Lewiston 21 — Sanford 14", note: "Football · Sample" },
  { matchup: "Orono 2 — Presque Isle 2", note: "Soccer · Sample" },
  { matchup: "Brunswick 58 — Camden Hills 52", note: "Basketball · Sample" },
];

export default function SportsSection({ lead, supporting }: SportsSectionProps) {
  return (
    <section aria-labelledby="sports-heading" className="bg-fog-light border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <h2 id="sports-heading" className="font-serif text-3xl sm:text-4xl text-ink">
            Sports
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            High school, college and community athletics across the state.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <Link href={`/article/${lead.slug}`} className="group lg:col-span-2 block">
            <div className="relative w-full aspect-[3/2] overflow-hidden bg-fog">
              <Image
                src={safeImage(lead.image)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red mt-4 block">
              {lead.location ? getLocationName(lead.location) : "Sports"}
            </span>
            <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
              {lead.title}
            </h3>
            <p className="text-muted mt-3 leading-relaxed max-w-xl">{lead.excerpt}</p>
          </Link>

          <div className="border border-line p-5 bg-paper h-fit">
            <span className="font-mono text-[11px] uppercase tracking-widest text-pine">
              Scoreboard
            </span>
            <p className="text-[11px] text-granite mt-1">Sample interface content</p>
            <ul className="mt-3 divide-y divide-line">
              {SAMPLE_SCORES.map((score) => (
                <li key={score.matchup} className="py-2.5 first:pt-0">
                  <span className="block text-sm text-ink">{score.matchup}</span>
                  <span className="block font-mono text-[10px] text-granite mt-0.5">
                    {score.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {supporting.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-line">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {article.location ? getLocationName(article.location) : "Sports"}
                </span>
                <h4 className="font-serif text-base leading-snug text-ink group-hover:text-signal-red transition-colors mt-1.5">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
