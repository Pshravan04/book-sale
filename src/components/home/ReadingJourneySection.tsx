"use client";

import { ArrowRight } from "lucide-react";
import { BUNDLE_PRODUCT, READING_JOURNEY } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function ReadingJourneySection() {
  const { openCheckout } = useLibraryUI();
  return (
    <section className="py-20 md:py-28 bg-[#F7F3EA] border-b border-[#183B32]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#183B32]/18">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
              Optional Suggested Roadmap
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#183B32]">
              Your First 30 Days of a Better You.
            </h2>
          </div>
          <p className="text-xs text-[#55524C] max-w-sm leading-relaxed">
            A suggested pacing guide to help you turn a 12,000+ eBook archive
            into a calm, sustainable daily habit. Outcomes depend on your own
            consistency and practice.
          </p>
        </div>

        {/* Open Horizontal Chapter Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#183B32]/15">
          {READING_JOURNEY.map((item, idx) => (
            <div
              key={item.week}
              className="py-8 sm:px-7 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-5">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#B58539] font-semibold">
                    {item.week}
                  </span>
                  <span className="font-editorial italic text-3xl text-[#183B32]/25">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl text-[#183B32] mb-1">
                  {item.phase}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#55524C] mb-4">
                  {item.focus}
                </p>
                <p className="text-sm text-[#55524C] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[#183B32]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#55524C]">
            Start Week 01 tonight with instant access to all 16+ categories.
          </p>
          <button
            type="button"
            onClick={() => openCheckout("reading-journey")}
            className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-4 sm:px-7 py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
          >
            <span>Begin Day 1 Today — ₹{BUNDLE_PRODUCT.priceInr}</span>
            <ArrowRight className="w-4 h-4 text-[#D7A85B] shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
