import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface CommunitiesSectionProps {
  featured: ArticleSummary;
  supporting: ArticleSummary[];
}

export default function CommunitiesSection({ featured, supporting }: CommunitiesSectionProps) {
  return (
    <section aria-labelledby="communities-heading" className="bg-fog-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <h2 id="communities-heading" className="font-serif text-3xl sm:text-4xl text-ink">
            Communities
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Local institutions, families and everyday life across Maine.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-fog">
              <Image
                src={safeImage(featured.image)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red mt-4 block">
              {featured.location ? getLocationName(featured.location) : "Community Report"}
            </span>
            <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
              {featured.title}
            </h3>
            <p className="text-muted mt-3 leading-relaxed">{featured.excerpt}</p>
          </Link>

          <div className="flex flex-col divide-y divide-pine/20">
            {supporting.map((article) => (
              <Link
                key={article.slug}
                href={`/article/${article.slug}`}
                className="group py-5 first:pt-0"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {article.location ? getLocationName(article.location) : "Communities"}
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
