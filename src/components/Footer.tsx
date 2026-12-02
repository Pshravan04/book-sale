import Link from "next/link";
import { Mail } from "lucide-react";
import { BUSINESS_INFO, CATEGORIES } from "@/data/catalog";

export function Footer() {
  const featuredCats = CATEGORIES.slice(0, 8);

  return (
    <footer className="bg-[#0F2822] text-[#F7F3EA] border-t border-[#D7A85B]/25">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F7F3EA]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#183B32] text-[#D7A85B] flex items-center justify-center font-editorial text-lg font-bold border border-[#D7A85B]/45">
                DL
              </div>
              <div>
                <span className="font-editorial text-xl font-semibold tracking-tight block">
                  {BUSINESS_INFO.brandName}
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#D7A85B]">
                  2027 Reading Campaign
                </span>
              </div>
            </div>
            <p className="text-sm text-[#F7F3EA]/75 leading-relaxed max-w-sm">
              A curated digital library built for curious minds — 12,000+ eBooks
              across 16+ practical categories, organized for lifelong learning
              on mobile and laptop.
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${BUSINESS_INFO.supportEmail}`}
                className="inline-flex items-center gap-2 text-xs text-[#D7A85B] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                {BUSINESS_INFO.supportEmail}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D7A85B] font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3EA]/80">
              <li>
                <Link href="/" className="hover:text-[#F7F3EA] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/library"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  Explore Library
                </Link>
              </li>
              <li>
                <Link
                  href="/bundle"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  12,000+ Mega Bundle
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  FAQ &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Category Links */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D7A85B] font-semibold">
              Popular Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#F7F3EA]/80">
              {featuredCats.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/library?category=${cat.slug}`}
                    className="hover:text-[#F7F3EA] transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#D7A85B] font-semibold">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3EA]/80">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/faq#support"
                  className="hover:text-[#F7F3EA] transition-colors"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#F7F3EA]/60">
          <p className="max-w-2xl leading-relaxed">
            {BUSINESS_INFO.digitalDisclaimer}
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
