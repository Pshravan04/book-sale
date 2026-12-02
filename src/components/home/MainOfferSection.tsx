"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

const SPECS = [
  { label: "Collection Size", value: "12,000+ eBooks across 16+ Folders" },
  { label: "Languages", value: "English & Hindi (where available)" },
  { label: "File Format", value: "Standard PDF · Mobile & Laptop Ready" },
  { label: "Delivery", value: "Instant Google Drive Link via Email" },
  { label: "Included Bonus", value: "500GB Premium Audiobooks + 5 Guides" },
  { label: "Access Terms", value: "One-Time Payment · Lifetime Access" },
];

export function MainOfferSection() {
  const { openCheckout } = useLibraryUI();

  return (
    <section
      id="offer"
      className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#183B32]/15"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Architectural Diptych of Actual Collection */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#183B32]/15 bg-[#F7F3EA]">
              <Image
                src="/images/source/books-english-1.jpg"
                alt="English Bestseller eBooks Collection — Think & Grow Rich, Atomic Habits, Ikigai"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden border border-[#183B32]/15 bg-[#F7F3EA]">
                <Image
                  src="/images/source/books-hindi-1.jpg"
                  alt="Hindi Bestseller eBooks Collection — Rich Dad, Body Language, Mind Power"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>

              <div className="bg-[#183B32] text-[#F7F3EA] p-5 sm:p-6 flex flex-col justify-between border border-[#183B32]">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D7A85B] font-semibold">
                  2027 Archive
                </span>
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl leading-tight">
                    12,000+
                  </p>
                  <p className="text-xs text-[#F7F3EA]/75 mt-1">
                    eBooks + 500GB Audiobooks
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#D7A85B]">
                  English &amp; Hindi
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Specification Ledger & Checkout */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#D7A85B]" />
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
                  The Mega Bundle
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#183B32] leading-[1.08]">
                One Library.{" "}
                <span className="italic font-normal">
                  Thousands of Possibilities.
                </span>
              </h2>
              <p className="text-base text-[#55524C] leading-relaxed">
                Unlock the complete 16-category digital vault with a single
                one-time payment — organized for instant reading on any phone,
                tablet, or laptop.
              </p>
            </div>

            {/* Price & Ruled Specification Table */}
            <div className="border-t border-[#183B32]/20">
              <div className="py-5 border-b border-[#183B32]/20 flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3.5">
                  <span className="font-editorial text-5xl font-semibold text-[#183B32] leading-none">
                    ₹{BUNDLE_PRODUCT.priceInr}
                  </span>
                  <span className="text-base line-through text-[#55524C]">
                    ₹{BUNDLE_PRODUCT.referencePriceInr.toLocaleString("en-IN")}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#183B32] font-semibold">
                  One-Time Payment
                </span>
              </div>

              <dl className="divide-y divide-[#183B32]/12">
                {SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-[#55524C] font-medium">
                      {spec.label}
                    </dt>
                    <dd className="text-[#183B32] font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => openCheckout("main-offer")}
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-4 sm:px-7 py-4 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#D7A85B] shrink-0" />
                <span>Unlock My Library — ₹{BUNDLE_PRODUCT.priceInr}</span>
              </button>

              <Link
                href="/bundle"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs uppercase tracking-[0.16em] font-semibold text-[#183B32] hover:text-[#B58539] transition-colors py-3"
              >
                <span>Full Product Specifications</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
