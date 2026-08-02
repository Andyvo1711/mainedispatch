import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage, FALLBACK_PORTRAIT } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface BeautyWellnessSectionProps {
  lead: ArticleSummary;
  supporting: ArticleSummary[];
}

export default function BeautyWellnessSection({ lead, supporting }: BeautyWellnessSectionProps) {
  return (
    <section aria-labelledby="beauty-wellness-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <h2 id="beauty-wellness-heading" className="font-serif text-3xl sm:text-4xl text-ink">
            Beauty &amp; Wellness
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Care, standards and local service across Maine.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Link href={`/article/${lead.slug}`} className="group block">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-fog-light">
              <Image
                src={safeImage(lead.image, FALLBACK_PORTRAIT)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red mt-4 block">
              {lead.location ? getLocationName(lead.location) : "Beauty & Wellness"}
            </span>
            <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
              {lead.title}
            </h3>
            <p className="text-muted mt-3 leading-relaxed">{lead.excerpt}</p>
          </Link>

          <div className="flex flex-col divide-y divide-pine/20">
            {supporting.map((article) => (
              <Link
                key={article.slug}
                href={`/article/${article.slug}`}
                className="group py-5 first:pt-0"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {article.location ? getLocationName(article.location) : "Beauty & Wellness"}
                </span>
                <h4 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors mt-1.5">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
