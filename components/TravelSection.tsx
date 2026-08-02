import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface TravelSectionProps {
  wide: ArticleSummary;
  reports: ArticleSummary[];
  roadNotes: ArticleSummary[];
}

export default function TravelSection({ wide, reports, roadNotes }: TravelSectionProps) {
  return (
    <section aria-labelledby="travel-heading" className="bg-salt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <h2 id="travel-heading" className="font-serif text-3xl sm:text-4xl text-ink">
            Travel
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Roads, islands, parks and places worth understanding.
          </p>
        </div>

        <Link href={`/article/${wide.slug}`} className="group block">
          <div className="relative w-full aspect-[16/9] overflow-hidden bg-fog-light">
            <Image
              src={safeImage(wide.image)}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red mt-4 block">
            {wide.location ? getLocationName(wide.location) : "Travel"}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2 max-w-3xl">
            {wide.title}
          </h3>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10 pt-8 border-t border-line">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6">
            {reports.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {article.region ? article.region.replace(/-/g, " ") : "Regional"}
                </span>
                <h4 className="font-serif text-base leading-snug text-ink group-hover:text-signal-red transition-colors mt-1.5">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>

          <div className="border border-line p-5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-pine">
              Road Notes
            </span>
            <ul className="mt-3 divide-y divide-line">
              {roadNotes.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/article/${article.slug}`}
                    className="group block py-2.5 first:pt-0"
                  >
                    <span className="text-sm text-ink group-hover:text-signal-red transition-colors">
                      {article.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
