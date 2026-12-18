"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Menu } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";
import SearchModal from "@/components/SearchModal";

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-line/70">
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div
          className={`grid grid-cols-3 items-center transition-all duration-200 ${
            scrolled ? "h-14" : "h-16 sm:h-20"
          }`}
        >
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 justify-self-start text-[11px] font-semibold uppercase tracking-[0.18em] text-ink hover:opacity-60 transition-opacity"
          >
            <Menu size={20} strokeWidth={1.5} />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <Link
            href="/"
            className={`justify-self-center font-display text-ink leading-none tracking-[0.04em] whitespace-nowrap transition-all duration-200 ${
              scrolled ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl"
            }`}
          >
            MAINE DISPATCH
          </Link>

          <div className="flex items-center gap-5 justify-self-end text-[11px] font-semibold uppercase tracking-[0.18em]">
            <Link
              href="/archive"
              className="hidden sm:inline text-ink hover:opacity-60 transition-opacity"
            >
              All Stories
            </Link>
            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className="text-ink hover:opacity-60 transition-opacity"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <nav
          aria-label="Primary"
          className={`hidden xl:flex items-center justify-center gap-7 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] overflow-hidden transition-all duration-200 ${
            scrolled ? "max-h-0 opacity-0" : "max-h-12 pb-4 opacity-100"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-opacity hover:opacity-60 ${
                  active ? "text-ink underline underline-offset-[6px] decoration-1" : "text-ink/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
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
