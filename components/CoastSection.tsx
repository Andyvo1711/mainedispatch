import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/types/article";
import { safeImage } from "@/lib/images";
import { getLocationName } from "@/lib/locations";

interface CoastSectionProps {
  panoramic: ArticleSummary;
  supporting: ArticleSummary[];
}

export default function CoastSection({ panoramic, supporting }: CoastSectionProps) {
  return (
    <section aria-labelledby="coast-heading" className="bg-atlantic-dark text-fog">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-dock-yellow">
            The Coast
          </span>
          <h2 id="coast-heading" className="font-serif text-3xl sm:text-4xl text-white mt-2">
            The Coast
          </h2>
          <p className="text-fog/80 mt-3 leading-relaxed">
            Working harbors, island communities and a changing Atlantic.
          </p>
        </div>

        <Link href={`/article/${panoramic.slug}`} className="group block">
          <div className="relative w-full aspect-[21/9] overflow-hidden bg-atlantic">
            <Image
              src={safeImage(panoramic.image)}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-dock-yellow mt-5 block">
            {panoramic.location ? getLocationName(panoramic.location) : "Coastal Dispatch"}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl leading-snug text-white group-hover:text-fog transition-colors mt-2 max-w-3xl">
            {panoramic.title}
          </h3>
          <p className="text-fog/80 mt-3 leading-relaxed max-w-2xl">{panoramic.excerpt}</p>
        </Link>

        {supporting.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 mt-10 pt-8 border-t border-fog/20">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-dock-yellow">
                  Coastal Dispatch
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
