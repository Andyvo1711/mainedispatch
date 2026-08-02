import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage, FALLBACK_PORTRAIT } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface NightShiftProps {
  portraitFeature: ArticleSummary;
  horizontalReports: ArticleSummary[];
  events: ArticleSummary[];
}

export default function NightShift({ portraitFeature, horizontalReports, events }: NightShiftProps) {
  return (
    <section aria-labelledby="night-shift-heading" className="bg-ink text-fog">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-dock-yellow">
            Night Shift
          </span>
          <h2 id="night-shift-heading" className="font-serif text-3xl sm:text-4xl text-white mt-2">
            Night Shift
          </h2>
          <p className="text-fog/70 mt-3 leading-relaxed">
            The people, places and institutions keeping Maine active after dark.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <Link href={`/article/${portraitFeature.slug}`} className="group block">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-pine">
              <Image
                src={safeImage(portraitFeature.image, FALLBACK_PORTRAIT)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-dock-yellow mt-4 block">
              {portraitFeature.location ? getLocationName(portraitFeature.location) : "Feature"}
            </span>
            <h3 className="font-serif text-xl leading-snug text-white group-hover:text-fog transition-colors mt-2">
              {portraitFeature.title}
            </h3>
          </Link>

          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {horizontalReports.map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-pine">
                    <Image
                      src={safeImage(article.image)}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <h4 className="font-serif text-lg leading-snug text-white group-hover:text-fog transition-colors mt-3">
                    {article.title}
                  </h4>
                </Link>
              ))}
            </div>

            <div className="border border-fog/20 p-5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-dock-yellow">
                This Week
              </span>
              <ul className="mt-3 divide-y divide-fog/10">
                {events.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/article/${article.slug}`}
                      className="group flex items-baseline justify-between py-2.5 first:pt-0 gap-4"
                    >
                      <span className="text-sm text-fog group-hover:text-white transition-colors">
                        {article.title}
                      </span>
                      <span className="font-mono text-[10px] text-granite shrink-0">
                        {article.location ? getLocationName(article.location) : "Statewide"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
