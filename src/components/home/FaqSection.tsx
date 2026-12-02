"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/catalog";

export function FaqSection({ limit = 8 }: { limit?: number }) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <section className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#183B32]/12">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
            Questions &amp; Policies
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#183B32]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#55524C]">
            Clear answers on digital delivery, file formats, languages, bonuses,
            and our refund policy.
          </p>
        </div>

        <div className="divide-y divide-[#183B32]/15 border-y border-[#183B32]/15">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="font-editorial text-lg sm:text-xl text-[#183B32] group-hover:text-[#0F2822]">
                    {item.question}
                  </span>
                  <span className="w-7 h-7 border border-[#183B32]/20 flex items-center justify-center shrink-0 text-[#183B32]">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 pr-10 text-sm text-[#55524C] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {limit && FAQS.length > limit && (
          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-[#183B32] border-b border-[#183B32] pb-1 hover:text-[#B58539] hover:border-[#B58539] transition-colors"
            >
              View All {FAQS.length} Questions &amp; Support Form
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
