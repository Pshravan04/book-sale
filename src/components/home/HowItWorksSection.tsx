"use client";

import { ArrowRight } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

const STEPS = [
  {
    numeral: "I.",
    title: "Choose Your Library Bundle",
    description:
      "Select the 12,000+ eBook Mega Bundle (including the 500GB Premium Audiobooks bonus) and enter your delivery email address.",
    detail: "One-time ₹199 · No subscriptions",
  },
  {
    numeral: "II.",
    title: "Complete Secure Payment",
    description:
      "Finish checkout through our verified payment partner using UPI, cards, or net banking. No hidden charges or recurring renewals.",
    detail: "Encrypted merchant checkout",
  },
  {
    numeral: "III.",
    title: "Receive Access & Start Reading",
    description:
      "Receive your organized Google Drive link via email within minutes. Open PDFs directly or download them to your phone, tablet, or laptop.",
    detail: "PDF format · Mobile & laptop ready",
  },
];

export function HowItWorksSection() {
  const { openCheckout } = useLibraryUI();
  return (
    <section className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#183B32]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#183B32]/15">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
              Simple Digital Delivery
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#183B32]">
              From Checkout to Reading in Minutes.
            </h2>
          </div>
          <p className="text-sm text-[#55524C] max-w-sm">
            Delivered electronically via Google Drive — no shipping delays or
            physical parcels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#183B32]/15 pt-4">
          {STEPS.map((item) => (
            <div
              key={item.numeral}
              className="py-8 md:py-10 md:px-8 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <div>
                <span className="font-editorial italic text-4xl text-[#D7A85B] block mb-5">
                  {item.numeral}
                </span>
                <h3 className="font-editorial text-2xl text-[#183B32] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#55524C] leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#183B32] font-semibold">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[#183B32]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#55524C]">
            Ready to start? Instant Google Drive delivery to your email.
          </p>
          <button
            type="button"
            onClick={() => openCheckout("how-it-works")}
            className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-4 sm:px-7 py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
          >
            <span>Get Instant Access — ₹{BUNDLE_PRODUCT.priceInr}</span>
            <ArrowRight className="w-4 h-4 text-[#D7A85B] shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
