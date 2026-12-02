"use client";

import { ArrowRight } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function FinalCtaSection() {
  const { openCheckout } = useLibraryUI();

  return (
    <section className="py-24 md:py-32 bg-[#183B32] text-[#F7F3EA] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-[#D7A85B]/25"
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#D7A85B] font-semibold">
          New Year 2027 Campaign
        </p>
        <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.12] text-[#F7F3EA]">
          Don&apos;t Enter Another Year With the Same Mindset.
        </h2>
        <p className="font-editorial italic text-xl sm:text-2xl text-[#D7A85B]">
          Start your next chapter with Divy Library.
        </p>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => openCheckout("final-cta")}
            className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#D7A85B] hover:bg-[#c5964a] text-[#0F2822] px-4 sm:px-8 py-4 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.18em] font-bold transition-colors cursor-pointer"
          >
            <span>Start Reading Today — ₹{BUNDLE_PRODUCT.priceInr}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
        <p className="text-xs text-[#F7F3EA]/70 pt-2">
          12,000+ eBooks · 16+ Categories · 500GB Premium Audiobooks Bonus ·
          One-Time Payment
        </p>
      </div>
    </section>
  );
}
