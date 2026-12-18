import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types/article";
import { formatDotDate } from "@/lib/dates";
import { safeImage } from "@/lib/images";
import { getCategoryName } from "@/lib/categories";
import ArticleCard from "@/components/ArticleCard";

export default function HomeHero({
  lead,
  teasers,
}: {
  lead: Article;
  teasers: Article[];
}) {
  return (
    <section aria-label="Top story">
      <Link
        href={`/article/${lead.slug}`}
        className="group relative block h-[62vh] min-h-[420px] max-h-[720px] w-full overflow-hidden bg-ink"
      >
        <Image
          src={safeImage(lead.image)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:pb-14 text-center text-white">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
            {getCategoryName(lead.category)}
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl font-sans text-2xl sm:text-4xl lg:text-[42px] font-medium leading-tight">
            {lead.title}
          </h1>
          <p className="mt-4 text-sm text-white/85">
            {formatDotDate(lead.date)} by {lead.author}
          </p>
        </div>
      </Link>

      {teasers.length > 0 && (
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 py-8">
          <div className="grid gap-8 md:grid-cols-3">
            {teasers.map((a) => (
              <ArticleCard key={a.slug} article={a} variant="thumb" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
