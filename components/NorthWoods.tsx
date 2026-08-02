import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface NorthWoodsProps {
  lead: ArticleSummary;
  fieldReports: ArticleSummary[];
}

export default function NorthWoods({ lead, fieldReports }: NorthWoodsProps) {
  return (
    <section aria-labelledby="north-woods-heading" className="bg-deep-pine text-fog">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
            North Woods
          </span>
          <h2 id="north-woods-heading" className="font-serif text-3xl sm:text-4xl text-white mt-2">
            North Woods
          </h2>
          <p className="text-fog/80 mt-3 leading-relaxed">
            Land, wildlife and communities beyond the interstate.
          </p>
        </div>

        <Link href={`/article/${lead.slug}`} className="group block">
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-pine">
            <Image
              src={safeImage(lead.image)}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red mt-5 block">
            {lead.location ? getLocationName(lead.location) : "Field Report"}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl leading-snug text-white group-hover:text-fog transition-colors mt-2 max-w-3xl">
            {lead.title}
          </h3>
          <p className="text-fog/80 mt-3 leading-relaxed max-w-2xl">{lead.excerpt}</p>
        </Link>

        {fieldReports.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-fog/20">
            {fieldReports.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-fog/60">
                  Field Report
                </span>
                <h4 className="font-serif text-lg leading-snug text-white group-hover:text-fog transition-colors mt-1.5">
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
