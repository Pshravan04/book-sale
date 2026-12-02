"use client";

import { ArrowRight } from "lucide-react";
import { AUDIENCE_PROFILES, BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function WhoIsItForSection() {
  const { openCheckout } = useLibraryUI();
  return (
    <section className="py-20 md:py-28 bg-[#F7F3EA] border-b border-[#183B32]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
              Built for Practical Learners
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#183B32] leading-[1.08]">
              Who Is Divy Library{" "}
              <span className="italic font-normal">Written For?</span>
            </h2>
            <p className="text-base text-[#55524C] leading-relaxed max-w-md">
              Whether you are building foundational habits or sharpening a
              specialized career skill, every shelf is organized around
              practical application.
            </p>
            <blockquote className="pt-4 border-t border-[#183B32]/15 font-editorial italic text-xl text-[#183B32]">
              &ldquo;Reading is not an escape from work — it is how you sharpen
              the mind that does the work.&rdquo;
            </blockquote>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openCheckout("who-is-it-for")}
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-4 sm:px-6 py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
              >
                <span>Unlock Full Archive — ₹{BUNDLE_PRODUCT.priceInr}</span>
                <ArrowRight className="w-4 h-4 text-[#D7A85B] shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Open Editorial Ledger (No Boxes) */}
          <div className="lg:col-span-7 divide-y divide-[#183B32]/18 border-y border-[#183B32]/18">
            {AUDIENCE_PROFILES.map((profile, idx) => (
              <article
                key={profile.id}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-4">
                  <span className="font-editorial italic text-lg text-[#B58539]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-editorial text-2xl text-[#183B32]">
                      {profile.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#55524C]">
                      {profile.subtitle}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2.5">
                  <p className="text-sm text-[#55524C] leading-relaxed">
                    {profile.description}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#183B32] font-medium">
                    Shelves: {profile.focusCategories.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
