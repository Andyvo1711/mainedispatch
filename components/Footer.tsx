import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { REGIONS } from "@/lib/regions";

const FOOTER_CATEGORIES = [
  "maine",
  "politics",
  "business",
  "communities",
  "coast",
  "environment",
  "food-culture",
  "travel",
  "beauty-wellness",
  "sports",
  "opinion",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="font-display text-2xl tracking-[0.04em] text-white">
              MAINE DISPATCH
            </span>
            <p className="mt-3 text-sm text-fog/80 max-w-xs">
              Reporting from the Edge of New England.
            </p>
            <p className="mt-4 text-xs text-fog/60 max-w-sm leading-relaxed">
              A statewide news publication covering Portland, Bangor, Augusta,
              the Midcoast, DownEast, the Maine Highlands and Aroostook
              County.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                aria-label="Maine Dispatch on Facebook"
                className="text-fog/70 hover:text-white transition-colors"
              >
                <Facebook size={18} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Maine Dispatch on Instagram"
                className="text-fog/70 hover:text-white transition-colors"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Maine Dispatch on Twitter"
                className="text-fog/70 hover:text-white transition-colors"
              >
                <Twitter size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
              Sections
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {FOOTER_CATEGORIES.map((slug) => {
                const cat = CATEGORIES.find((c) => c.slug === slug);
                if (!cat) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/category/${slug}`}
                      className="text-fog/80 hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
              Regions
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {REGIONS.map((region) => (
                <li key={region.slug}>
                  <Link
                    href={`/local/${region.slug}`}
                    className="text-fog/80 hover:text-white transition-colors"
                  >
                    {region.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
              Newsroom
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/about" className="text-fog/80 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-fog/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="text-fog/80 hover:text-white transition-colors">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="text-fog/80 hover:text-white transition-colors">
                  Corrections
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-fog/80 hover:text-white transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-fog/80 hover:text-white transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/archive" className="text-fog/80 hover:text-white transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-fog/60">
          <span>&copy; {year} Maine Dispatch. All rights reserved.</span>
          <span className="font-mono">44°N — STATEWIDE EDITION</span>
        </div>
      </div>
    </footer>
  );
}
