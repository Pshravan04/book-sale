"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Menu, X, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/catalog";
import { useLibraryUI } from "./CheckoutContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Library", href: "/library" },
  { label: "Categories", href: "/#categories" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const { openCheckout, openSearch } = useLibraryUI();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim New Year Campaign Announcement Bar */}
      <div className="bg-[#183B32] text-[#F7F3EA] border-b border-[#D7A85B]/25 px-4 py-2 text-center">
        <button
          type="button"
          onClick={() => openCheckout("announcement-bar")}
          className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium hover:text-[#D7A85B] transition-colors cursor-pointer"
        >
          <span className="text-[#D7A85B] mr-2">✦</span>
          {BUSINESS_INFO.announcementText}
          <span className="hidden sm:inline text-[#D7A85B] ml-2 font-semibold">
            · Unlock 12,000+ eBooks for ₹199 →
          </span>
        </button>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#F7F3EA]/95 backdrop-blur-md border-[#183B32]/15 shadow-sm"
            : "bg-[#F7F3EA]/80 backdrop-blur-sm border-[#183B32]/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Premium Editorial Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Divy Library Home"
          >
            <div className="w-9 h-9 bg-[#183B32] text-[#D7A85B] flex items-center justify-center font-editorial text-lg font-bold tracking-tight border border-[#D7A85B]/40">
              DL
            </div>
            <div className="leading-none">
              <span className="font-editorial text-lg md:text-xl font-semibold tracking-tight text-[#183B32] block">
                Divy Library
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[#55524C] block mt-0.5">
                Digital Editions
              </span>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-editorial text-xs uppercase tracking-[0.14em] text-[#252525] hover:text-[#183B32] font-bold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D7A85B] hover:after:w-full after:transition-all"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search library"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-[0.14em] text-[#252525] hover:text-[#183B32] border border-transparent hover:border-[#183B32]/20 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => openCheckout("navbar")}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
            >
              <span>Get the Library</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D7A85B]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 text-[#183B32] border border-[#183B32]/20"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#F7F3EA] border-t border-[#183B32]/15 px-6 py-6 space-y-4">
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1.5 text-sm uppercase tracking-[0.16em] text-[#252525] hover:text-[#183B32] font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#183B32]/15 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCheckout("mobile-navbar");
                }}
                className="w-full bg-[#183B32] text-[#F7F3EA] py-3 text-xs uppercase tracking-[0.18em] font-semibold"
              >
                Get the Library — ₹199
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
