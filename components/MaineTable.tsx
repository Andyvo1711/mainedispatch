import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface MaineTableProps {
  lead: ArticleSummary;
  producerProfile: ArticleSummary | undefined;
  diningReport: ArticleSummary | undefined;
  cultureStories: ArticleSummary[];
}

export default function MaineTable({
  lead,
  producerProfile,
  diningReport,
  cultureStories,
}: MaineTableProps) {
  return (
    <section aria-labelledby="maine-table-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-pine">
            Food &amp; Culture
          </span>
          <h2 id="maine-table-heading" className="font-serif text-3xl sm:text-4xl text-ink mt-2">
            Maine Table
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Food, craft and culture from coast to county.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <Link href={`/article/${lead.slug}`} className="group lg:col-span-2 block">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-fog-light">
              <Image
                src={safeImage(lead.image)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red mt-4 block">
              {lead.location ? getLocationName(lead.location) : "Maine Table"}
            </span>
            <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
              {lead.title}
            </h3>
            <p className="text-muted mt-3 leading-relaxed max-w-xl">{lead.excerpt}</p>
          </Link>

          <div className="flex flex-col gap-6">
            {producerProfile && (
              <div className="border border-line p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-pine">
                  Producer Profile
                </span>
                <Link href={`/article/${producerProfile.slug}`} className="group block mt-2">
                  <h4 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors">
                    {producerProfile.title}
                  </h4>
                </Link>
              </div>
            )}
            {diningReport && (
              <div className="border border-line p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-pine">
                  Dining Report
                </span>
                <Link href={`/article/${diningReport.slug}`} className="group block mt-2">
                  <h4 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors">
                    {diningReport.title}
                  </h4>
                </Link>
              </div>
            )}
          </div>
        </div>

        {cultureStories.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-line">
            {cultureStories.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {article.location ? getLocationName(article.location) : "Culture"}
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
