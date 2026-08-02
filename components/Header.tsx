"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Menu, ChevronDown } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";
import { REGIONS } from "@/lib/regions";

const NAV_ITEMS = [
  { label: "Maine", href: "/category/maine" },
  { label: "Politics", href: "/category/politics" },
  { label: "Business", href: "/category/business" },
  { label: "Communities", href: "/category/communities" },
  { label: "Coast", href: "/category/coast" },
  { label: "Environment", href: "/category/environment" },
  { label: "Food & Culture", href: "/category/food-culture" },
  { label: "Travel", href: "/category/travel" },
  { label: "Beauty & Wellness", href: "/category/beauty-wellness" },
  { label: "Sports", href: "/category/sports" },
  { label: "Opinion", href: "/category/opinion" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [regionsOpen, setRegionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-paper border-b border-line transition-shadow ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif font-semibold tracking-tight text-ink text-xl sm:text-2xl">
              MAINE DISPATCH
            </span>
            {!scrolled && (
              <span className="hidden sm:block font-mono text-[10px] tracking-widest text-muted mt-1 uppercase">
                Reporting from the Edge of New England
              </span>
            )}
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-ink hover:text-signal-red transition-colors"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="p-2 text-ink hover:text-signal-red transition-colors lg:hidden"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 border-t border-line py-2.5 text-[13px] font-medium tracking-wide"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-1.5 transition-colors hover:text-signal-red ${
                  active ? "text-ink" : "text-ink/80"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-signal-red" />
                )}
              </Link>
            );
          })}

          <div
            className="relative"
            onMouseEnter={() => setRegionsOpen(true)}
            onMouseLeave={() => setRegionsOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 pb-1.5 text-ink/80 hover:text-signal-red transition-colors"
              aria-expanded={regionsOpen}
              aria-haspopup="true"
              onClick={() => setRegionsOpen((v) => !v)}
            >
              Regions
              <ChevronDown size={14} strokeWidth={1.5} />
            </button>
            {regionsOpen && (
              <div className="absolute left-0 top-full w-64 border border-line bg-paper shadow-md py-2 grid grid-cols-1">
                {REGIONS.map((region) => (
                  <Link
                    key={region.slug}
                    href={`/local/${region.slug}`}
                    className="px-4 py-1.5 text-ink/80 hover:bg-fog-light hover:text-signal-red transition-colors text-[13px]"
                    onClick={() => setRegionsOpen(false)}
                  >
                    {region.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
      />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
