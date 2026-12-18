import HomeHero from "@/components/HomeHero";
import HomeSection from "@/components/HomeSection";
import DispatchArchive from "@/components/DispatchArchive";
import Newsletter from "@/components/Newsletter";
import {
  getAllArticles,
  getArticlesByCategories,
} from "@/lib/articles";
import { getCategoryName } from "@/lib/categories";
import type { Article } from "@/types/article";

// Slug of the story pinned to the top of the home page as the hero.
const PINNED_SLUG = "aroostook-lakes-water-quality-monitoring";

// Slugs of the two stories shown in the "Featured" block, in order.
const FEATURED_SLUGS = [
  "umaine-s-morse-arena-is-on-schedule-and-will-open-next-december",
  "a-new-belfast-program-helps-homeless-families-find-permanent-housing",
];

const SECTIONS: { slug: string; extra?: string[] }[] = [
  { slug: "maine" },
  { slug: "politics" },
  { slug: "business", extra: ["technology"] },
  { slug: "coast" },
  { slug: "food-culture", extra: ["culture"] },
  { slug: "travel" },
  { slug: "beauty-wellness" },
  { slug: "sports" },
  { slug: "communities" },
  { slug: "environment" },
  { slug: "opinion" },
];

export default function HomePage() {
  const all = getAllArticles();
  const used = new Set<string>();
  const fresh = (list: Article[]) => list.filter((a) => !used.has(a.slug));
  const claim = (list: Article[]) => {
    list.forEach((a) => used.add(a.slug));
    return list;
  };

  const lead = all.find((a) => a.slug === PINNED_SLUG) ?? all[0];
  if (lead) used.add(lead.slug);
  if (lead) used.add(lead.slug);
  const features = claim(
    FEATURED_SLUGS.map((slug) => all.find((a) => a.slug === slug)).filter(
      (a): a is Article => !!a && a.slug !== lead?.slug
    )
  );
  const teasers = claim(fresh(all).slice(0, 3));

  const sections = SECTIONS.map((s) => ({
    ...s,
    articles: claim(fresh(getArticlesByCategories([s.slug, ...(s.extra ?? [])])).slice(0, 3)),
  }));

  return (
    <>
      {lead && <HomeHero lead={lead} teasers={teasers} />}

      <HomeSection title="Featured" href="/archive" articles={features} variant="portrait" columns={2} />

      {sections.map((s) => (
        <HomeSection
          key={s.slug}
          title={getCategoryName(s.slug)}
          href={`/category/${s.slug}`}
          articles={s.articles}
        />
      ))}

      <div className="mt-16">
        <DispatchArchive />
        <Newsletter />
      </div>
    </>
  );
}
