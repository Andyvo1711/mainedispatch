import Link from "next/link";
import type { ArticleSummary } from "@/types/article";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";

interface MorningWireProps {
  articles: ArticleSummary[];
}

function timeForIndex(index: number): string {
  const baseMinutes = 8 * 60 + 52;
  const minutes = baseMinutes - index * 31;
  const h = Math.floor(((minutes % (24 * 60)) + 24 * 60) % (24 * 60) / 60);
  const m = ((minutes % 60) + 60) % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export default function MorningWire({ articles }: MorningWireProps) {
  if (!articles.length) return null;

  return (
    <section aria-labelledby="morning-wire-heading" className="bg-salt border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-baseline justify-between mb-6">
          <h2 id="morning-wire-heading" className="font-serif text-2xl text-ink">
            Morning Wire
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-widest text-granite">
            Latest Reports
          </span>
        </div>

        <ul className="divide-y divide-line">
          {articles.map((article, index) => {
            const loc = article.location ? getLocationName(article.location) : getCategoryName(article.category);
            return (
              <li key={article.slug}>
                <Link
                  href={`/article/${article.slug}`}
                  className="group flex items-baseline gap-4 py-3 hover:bg-fog-light/50 -mx-2 px-2 transition-colors"
                >
                  <span className="font-mono text-xs text-granite w-12 shrink-0">
                    {timeForIndex(index)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red w-28 sm:w-36 shrink-0">
                    {loc}
                  </span>
                  <span className="text-sm sm:text-[15px] text-ink group-hover:text-signal-red transition-colors">
                    {article.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
