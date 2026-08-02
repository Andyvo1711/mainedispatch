import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface WorkingMaineProps {
  featured: ArticleSummary;
  brief: ArticleSummary | undefined;
  supporting: ArticleSummary[];
  profile: ArticleSummary | undefined;
}

const SUBLABELS = ["WORKFORCE", "WATERFRONT", "FOREST ECONOMY", "SMALL BUSINESS", "NEW INDUSTRIES"];

export default function WorkingMaine({ featured, brief, supporting, profile }: WorkingMaineProps) {
  return (
    <section aria-labelledby="working-maine-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 id="working-maine-heading" className="font-serif text-3xl sm:text-4xl text-ink">
              Working Maine
            </h2>
            <p className="text-muted mt-3 leading-relaxed">
              The industries, workers and businesses sustaining the state.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {SUBLABELS.map((label) => (
              <span key={label} className="font-mono text-[10px] tracking-widest text-pine">
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <Link href={`/article/${featured.slug}`} className="group lg:col-span-2 block">
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-fog-light">
              <Image
                src={safeImage(featured.image)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red mt-4 block">
              {featured.location ? getLocationName(featured.location) : "Working Maine"}
            </span>
            <h3 className="font-serif text-2xl leading-snug text-ink group-hover:text-signal-red transition-colors mt-2">
              {featured.title}
            </h3>
            <p className="text-muted mt-3 leading-relaxed max-w-xl">{featured.excerpt}</p>
          </Link>

          <div className="flex flex-col gap-6">
            {brief && (
              <div className="border border-line p-5 bg-fog-light/40">
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal-red">
                  Economy Brief
                </span>
                <Link href={`/article/${brief.slug}`} className="group block mt-2">
                  <h4 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors">
                    {brief.title}
                  </h4>
                  <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-3">
                    {brief.excerpt}
                  </p>
                </Link>
              </div>
            )}
            {profile && (
              <div className="border border-line p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-pine">
                  Employer Profile
                </span>
                <Link href={`/article/${profile.slug}`} className="group block mt-2">
                  <h4 className="font-serif text-lg leading-snug text-ink group-hover:text-signal-red transition-colors">
                    {profile.title}
                  </h4>
                </Link>
              </div>
            )}
          </div>
        </div>

        {supporting.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-line">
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
        )}
      </div>
    </section>
  );
}
