"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function AudiobookBonusSection() {
  const { openCheckout } = useLibraryUI();

  return (
    <section className="py-20 md:py-28 bg-[#183B32] text-[#F7F3EA] border-b border-[#D7A85B]/25">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7A85B]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D7A85B] font-semibold">
                Included Bonus · No Extra Charge
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] text-[#F7F3EA] leading-[1.08]">
              500GB Premium Audiobooks{" "}
              <span className="italic font-normal text-[#D7A85B]">
                for Life in Motion.
              </span>
            </h2>

            <p className="text-base text-[#F7F3EA]/80 leading-relaxed max-w-xl">
              Prefer listening during commutes, workouts, or evening walks? Every
              buyer who unlocks the 12,000+ eBook Mega Bundle is eligible to
              receive our 500GB Premium Audiobooks collection and five companion
              reading guides at no additional cost.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openCheckout("audiobook-bonus")}
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#D7A85B] hover:bg-[#c5964a] text-[#0F2822] px-4 sm:px-7 py-4 text-[11px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.16em] font-bold transition-colors cursor-pointer text-center"
              >
                <span>
                  Unlock Bundle + 500GB Audio — ₹{BUNDLE_PRODUCT.priceInr}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Editorial Still-Life Photograph */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
              <Image
                src="/images/audiobook-bonus.jpg"
                alt="Studio headphones beside linen-bound hardcover books on a deep forest green surface"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="mt-4 pt-3.5 border-t border-[#F7F3EA]/15 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D7A85B]">
              <span>Plate III · Audio &amp; Companion Guides</span>
              <span className="text-[#F7F3EA]/75">
                Delivered With Your ₹199 Access Link
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Open 3-Column Appendix (No Boxes) */}
        <div className="pt-12 border-t border-[#D7A85B]/30">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D7A85B] font-semibold mb-8">
            Included Bonus Appendix (01 – 06)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {BUNDLE_PRODUCT.bonusItems.map((bonus, idx) => (
              <div
                key={bonus.title}
                className="pt-4 border-t border-[#F7F3EA]/15 space-y-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial italic text-base text-[#D7A85B]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-xl text-[#F7F3EA]">
                    {bonus.title}
                  </h3>
                </div>
                <p className="text-sm text-[#F7F3EA]/72 leading-relaxed">
                  {bonus.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
