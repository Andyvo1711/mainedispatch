import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import { getLocationName } from "@/lib/locations";

interface AcrossMaineProps {
  lead: ArticleSummary;
  articles: ArticleSummary[];
}

const REGION_GROUPS: { title: string; locations: string[] }[] = [
  { title: "Southern Maine", locations: ["portland", "south-portland", "biddeford", "kennebunk"] },
  { title: "Central Maine", locations: ["augusta", "waterville", "lewiston", "auburn", "lewiston-auburn"] },
  { title: "Midcoast", locations: ["brunswick", "bath", "rockland", "camden"] },
  { title: "DownEast & Acadia", locations: ["ellsworth", "bar-harbor", "machias"] },
  { title: "Maine Highlands", locations: ["bangor", "greenville", "millinocket"] },
  { title: "Northern Maine", locations: ["presque-isle", "caribou", "houlton", "aroostook-county"] },
];

export default function AcrossMaine({ lead, articles }: AcrossMaineProps) {
  const usedSlugs = new Set([lead.slug]);

  const groupedReports = REGION_GROUPS.map((group) => {
    const match = articles.find(
      (a) => !usedSlugs.has(a.slug) && a.location && group.locations.includes(a.location)
    );
    if (match) usedSlugs.add(match.slug);
    return { ...group, article: match };
  });

  return (
    <section aria-labelledby="across-maine-heading" className="bg-fog-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <h2 id="across-maine-heading" className="font-serif text-3xl sm:text-4xl text-ink">
            Across Maine
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Reporting from the coast, cities, forests and northern communities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <Link href={`/article/${lead.slug}`} className="group block">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-fog">
                <Image
                  src={safeImage(lead.image)}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red mt-4 block">
                {getCategoryName(lead.category)}
                {lead.location ? ` / ${getLocationName(lead.location)}` : ""}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
                {lead.title}
              </h3>
              <p className="text-muted mt-3 leading-relaxed max-w-xl">{lead.excerpt}</p>
            </Link>
          </div>

          <div className="lg:col-span-5 relative lg:pl-14">
            <div
              className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-line"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-7">
              {groupedReports.map((group) => (
                <div key={group.title}>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {group.title}
                  </span>
                  {group.article ? (
                    <Link href={`/article/${group.article.slug}`} className="group block mt-1.5">
                      <h4 className="font-serif text-base leading-snug text-ink group-hover:text-signal-red transition-colors">
                        {group.article.title}
                      </h4>
                    </Link>
                  ) : (
                    <p className="text-sm text-granite mt-1.5">
                      Coverage in this region is forthcoming.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line">
          <span className="font-mono text-[11px] uppercase tracking-widest text-granite">
            Regional Index
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
            {REGION_GROUPS.map((group) => (
              <span key={group.title} className="text-sm text-muted">
                {group.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
