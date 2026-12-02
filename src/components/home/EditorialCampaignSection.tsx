"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

gsap.registerPlugin(ScrollTrigger);

const STATEMENTS = [
  {
    numeral: "01",
    title: "Learn Something New",
    body: "Step away from reactive feeds and spend twenty quiet minutes each morning with ideas that sharpen your craft.",
  },
  {
    numeral: "02",
    title: "Build Better Habits",
    body: "Consistent reading compounds. Replace passive scrolling with deliberate study across mindset, finance, and communication.",
  },
  {
    numeral: "03",
    title: "Invest in Yourself",
    body: "A single well-timed insight from a great book can reshape how you work, create, and make decisions all year.",
  },
];

export function EditorialCampaignSection() {
  const { openCheckout } = useLibraryUI();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".editorial-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 78%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 bg-[#F7F3EA] border-b border-[#183B32]/12"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Large Editorial Photograph */}
          <div className="lg:col-span-6 editorial-reveal">
            <div className="relative border border-[#183B32]/20 p-3 bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/editorial-reading.jpg"
                  alt="Person reading a hardcover book in warm morning light"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#55524C]">
                <span>Campaign Essay · 2027</span>
                <span className="text-[#183B32] font-medium">
                  Deep Reading Over Endless Scrolling
                </span>
              </div>
            </div>
          </div>

          {/* Copy + Three Statements */}
          <div className="lg:col-span-6 space-y-8">
            <div className="editorial-reveal space-y-4">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
                New Year. New Mindset. New You.
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#183B32] leading-[1.12]">
                Make This Year Count.
              </h2>
              <p className="text-base text-[#55524C] leading-relaxed">
                Most hours slip away in short-form noise that leaves nothing
                behind. Start 2027 by reclaiming your attention — building a
                personal digital bookshelf you can open anytime on your phone or
                laptop.
              </p>
            </div>

            <div className="divide-y divide-[#183B32]/14 border-y border-[#183B32]/14">
              {STATEMENTS.map((item) => (
                <div
                  key={item.numeral}
                  className="editorial-reveal py-5 flex items-start gap-5"
                >
                  <span className="font-editorial text-lg text-[#D7A85B] font-semibold pt-0.5 shrink-0">
                    {item.numeral}
                  </span>
                  <div>
                    <h3 className="font-editorial text-xl text-[#183B32] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#55524C] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="editorial-reveal pt-2">
              <button
                type="button"
                onClick={() => openCheckout("editorial-campaign")}
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-4 sm:px-7 py-4 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
              >
                <span>Start Your 2027 Library — ₹{BUNDLE_PRODUCT.priceInr}</span>
                <ArrowRight className="w-4 h-4 text-[#D7A85B] shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
