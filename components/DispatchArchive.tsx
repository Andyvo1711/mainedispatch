import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { REGIONS } from "@/lib/regions";

const CATEGORY_LINKS = [
  { label: "All Stories", href: "/archive" },
  { label: "Maine", href: "/category/maine" },
  { label: "State & Policy", href: "/category/politics" },
  { label: "Working Maine", href: "/category/business" },
  { label: "The Coast", href: "/category/coast" },
  { label: "Environment", href: "/category/environment" },
  { label: "Communities", href: "/category/communities" },
  { label: "Maine Table", href: "/category/food-culture" },
  { label: "Culture", href: "/category/culture" },
  { label: "Travel", href: "/category/travel" },
  { label: "Beauty & Wellness", href: "/category/beauty-wellness" },
  { label: "Sports", href: "/category/sports" },
  { label: "Opinion", href: "/category/opinion" },
];

const PLACE_LINKS = [
  { label: "Portland", href: "/local/portland" },
  { label: "Bangor", href: "/local/bangor" },
  { label: "Augusta", href: "/local/augusta" },
  { label: "Midcoast", href: "/local/midcoast" },
  { label: "DownEast", href: "/local/downeast" },
  { label: "Acadia", href: "/local/acadia" },
  { label: "Maine Highlands", href: "/local/maine-highlands" },
  { label: "Aroostook County", href: "/local/aroostook-county" },
];

export default function DispatchArchive() {
  return (
    <section aria-labelledby="dispatch-archive-heading" className="bg-fog-light border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl mb-10">
          <h2 id="dispatch-archive-heading" className="font-serif text-3xl sm:text-4xl text-ink">
            Dispatch Archive
          </h2>
          <p className="text-muted mt-3 leading-relaxed">
            Every report from every region of Maine.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
              Sections
            </span>
            <ul className="mt-3 space-y-2">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink hover:text-signal-red transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
              Places
            </span>
            <ul className="mt-3 space-y-2">
              {PLACE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink hover:text-signal-red transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-signal-red">
              All Regions
            </span>
            <ul className="mt-3 space-y-2 columns-2">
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
        </div>
      </div>
    </section>
  );
}
