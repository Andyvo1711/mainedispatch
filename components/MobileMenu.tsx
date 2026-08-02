"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X, ChevronDown } from "lucide-react";
import { REGIONS } from "@/lib/regions";

interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export default function MobileMenu({ open, onClose, navItems }: MobileMenuProps) {
  const [regionsExpanded, setRegionsExpanded] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-paper border-l border-line overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-5 border-b border-line">
          <span className="font-serif font-semibold text-lg">MAINE DISPATCH</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="p-2 text-ink hover:text-signal-red"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="py-3 border-b border-line text-ink font-medium"
          >
            Home
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="py-3 border-b border-line text-ink font-medium"
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            className="flex items-center justify-between py-3 border-b border-line text-ink font-medium"
            onClick={() => setRegionsExpanded((v) => !v)}
            aria-expanded={regionsExpanded}
          >
            Regions
            <ChevronDown
              size={16}
              strokeWidth={1.5}
              className={`transition-transform ${regionsExpanded ? "rotate-180" : ""}`}
            />
          </button>
          {regionsExpanded && (
            <div className="flex flex-col pl-3 bg-fog-light/50">
              {REGIONS.map((region) => (
                <Link
                  key={region.slug}
                  href={`/local/${region.slug}`}
                  onClick={onClose}
                  className="py-2.5 border-b border-line/60 text-[14px] text-ink/80"
                >
                  {region.name}
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/search"
            onClick={onClose}
            className="py-3 mt-2 text-signal-red font-medium"
          >
            Search Maine Dispatch →
          </Link>
        </nav>
      </div>
    </div>
  );
}
