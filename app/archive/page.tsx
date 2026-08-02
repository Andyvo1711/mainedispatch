import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import { CATEGORIES } from "@/lib/categories";
import { REGIONS } from "@/lib/regions";
import { LOCATIONS } from "@/lib/locations";
import { paginate, parsePageParam } from "@/lib/pagination";
import { buildPaginatedMetadata } from "@/lib/metadata";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import DispatchBreadcrumb from "@/components/DispatchBreadcrumb";

interface ArchivePageProps {
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ searchParams }: ArchivePageProps): Promise<Metadata> {
  const { page } = await searchParams;
  return buildPaginatedMetadata({
    title: "Dispatch Archive",
    description: "Every report from every region of Maine, organized by section and place.",
    path: "/archive",
    page: parsePageParam(page),
  });
}

export default async function ArchivePage({ searchParams }: ArchivePageProps) {
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);
  const all = getAllArticles();
  const result = paginate(all, page, 12);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <DispatchBreadcrumb items={[{ label: "Dispatch Archive" }]} />

        <div className="max-w-2xl mt-4 mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl text-ink">Dispatch Archive</h1>
          <p className="text-muted mt-3 leading-relaxed">
            Every report from every region of Maine — {all.length} dispatches
            and counting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <aside className="lg:col-span-1 space-y-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
                Sections
              </span>
              <ul className="mt-3 space-y-2">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/category/${cat.slug}`}
                      className="text-sm text-ink hover:text-signal-red transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
                Regions
              </span>
              <ul className="mt-3 space-y-2">
                {REGIONS.map((region) => (
                  <li key={region.slug}>
                    <Link
                      href={`/local/${region.slug}`}
                      className="text-sm text-ink hover:text-signal-red transition-colors"
                    >
                      {region.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
                Towns &amp; Places
              </span>
              <ul className="mt-3 space-y-2 columns-2">
                {LOCATIONS.filter(
                  (l) => !REGIONS.some((r) => r.slug === l.slug)
                ).map((location) => (
                  <li key={location.slug}>
                    <Link
                      href={`/local/${location.slug}`}
                      className="text-sm text-ink hover:text-signal-red transition-colors"
                    >
                      {location.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <ArticleList articles={result.items} />
            <Pagination
              basePath="/archive"
              currentPage={result.currentPage}
              totalPages={result.totalPages}
              searchParams={{ page: pageParam }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
