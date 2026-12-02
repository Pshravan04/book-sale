"use client";

import { Check, Minus } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function ValueComparisonSection() {
  const { openCheckout } = useLibraryUI();

  return (
    <section className="py-20 md:py-28 bg-[#F7F3EA] border-b border-[#183B32]/12">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
            Transparent Value Comparison
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#183B32]">
            Single Books vs. The Complete Archive
          </h2>
          <p className="text-sm sm:text-base text-[#55524C]">
            Individual non-fiction books typically retail around ₹299–₹499+
            each. Here is how one-by-one buying compares with unlocking the
            bundle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Individual Books */}
          <div className="bg-white border border-[#183B32]/15 p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#55524C] font-semibold mb-2">
                Traditional Approach
              </p>
              <h3 className="font-editorial text-2xl text-[#252525] mb-4">
                Buying Individual Books
              </h3>
              <div className="pb-6 mb-6 border-b border-[#183B32]/12">
                <span className="font-editorial text-3xl font-bold text-[#252525]">
                  ₹299 – ₹499+
                </span>
                <span className="text-xs text-[#55524C] ml-2">per book</span>
              </div>
              <ul className="space-y-3.5 text-sm text-[#55524C]">
                <li className="flex items-start gap-3">
                  <Minus className="w-4 h-4 text-[#55524C] shrink-0 mt-0.5" />
                  <span>One title or topic per purchase</span>
                </li>
                <li className="flex items-start gap-3">
                  <Minus className="w-4 h-4 text-[#55524C] shrink-0 mt-0.5" />
                  <span>Costs accumulate quickly across multiple categories</span>
                </li>
                <li className="flex items-start gap-3">
                  <Minus className="w-4 h-4 text-[#55524C] shrink-0 mt-0.5" />
                  <span>No bundled audiobook collection included</span>
                </li>
                <li className="flex items-start gap-3">
                  <Minus className="w-4 h-4 text-[#55524C] shrink-0 mt-0.5" />
                  <span>Separate files or physical storage needed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Complete Bundle */}
          <div className="bg-[#183B32] text-[#F7F3EA] border border-[#D7A85B]/50 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D7A85B] font-semibold">
                  Complete Digital Library
                </p>
                <span className="text-[10px] uppercase tracking-[0.2em] border border-[#D7A85B]/50 text-[#D7A85B] px-2.5 py-0.5">
                  One-Time
                </span>
              </div>
              <h3 className="font-editorial text-2xl text-[#F7F3EA] mb-4">
                {BUNDLE_PRODUCT.name}
              </h3>
              <div className="pb-6 mb-6 border-b border-[#F7F3EA]/15 flex items-baseline gap-3">
                <span className="font-editorial text-4xl font-bold text-[#F7F3EA]">
                  ₹{BUNDLE_PRODUCT.priceInr}
                </span>
                <span className="text-sm line-through text-[#F7F3EA]/55">
                  ₹{BUNDLE_PRODUCT.referencePriceInr.toLocaleString("en-IN")}
                </span>
              </div>
              <ul className="space-y-3.5 text-sm text-[#F7F3EA]/90 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D7A85B] shrink-0 mt-0.5" />
                  <span>12,000+ eBooks across 16+ organized categories</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D7A85B] shrink-0 mt-0.5" />
                  <span>English &amp; Hindi content where available</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D7A85B] shrink-0 mt-0.5" />
                  <span>500GB Premium Audiobooks bonus included</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D7A85B] shrink-0 mt-0.5" />
                  <span>Lifetime digital access on mobile, tablet &amp; laptop</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openCheckout("value-comparison")}
              className="w-full bg-[#D7A85B] hover:bg-[#c5964a] text-[#0F2822] py-3.5 px-6 text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
            >
              Unlock Full Library — ₹{BUNDLE_PRODUCT.priceInr}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
