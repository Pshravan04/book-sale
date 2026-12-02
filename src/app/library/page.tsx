import { Suspense } from "react";
import type { Metadata } from "next";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";

export const metadata: Metadata = {
  title: "Explore Library — 16+ Categories & Featured Titles",
  description:
    "Browse all 16+ categories inside the Divy Library 12,000+ eBook Mega Bundle — Business, AI & Tools, Digital Marketing, Personal Finance, Mindset, and more.",
};

export default function LibraryPage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-12 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
            Directory &amp; Previews
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#183B32] leading-tight">
            Explore the Divy Library
          </h1>
          <p className="text-base text-[#55524C] leading-relaxed">
            Filter across 16+ organized category folders and preview featured
            titles included in the 12,000+ eBook Mega Bundle.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="bg-white border border-[#183B32]/15 p-10 text-sm text-[#55524C]">
              Loading library directory...
            </div>
          }
        >
          <LibraryBrowser />
        </Suspense>
      </div>
    </div>
  );
}
