import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/catalog";

export const metadata: Metadata = {
  title: "About Us — Our 2027 Reading Mission",
  description:
    "Learn about Divy Library and our mission to make organized digital reading accessible across India in English and Hindi.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen py-14 md:py-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 space-y-14">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
            About Divy Library
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#183B32] leading-[1.1]">
            A Quiet Destination for Meaningful Digital Reading.
          </h1>
          <p className="text-base sm:text-lg text-[#55524C] leading-relaxed max-w-3xl">
            Divy Library was created with a simple belief: access to structured,
            practical knowledge should not require expensive subscriptions or
            hours spent hunting through scattered corners of the internet.
          </p>
        </div>

        <div className="bg-white border border-[#183B32]/15 p-3">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src="/images/editorial-reading.jpg"
              alt="Reading in warm morning light"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#183B32]/15 p-8 space-y-3">
            <h2 className="font-editorial text-2xl text-[#183B32]">
              Why We Organize by Category
            </h2>
            <p className="text-sm text-[#55524C] leading-relaxed">
              Having thousands of files means very little if you cannot find
              what you need. That is why the 12,000+ eBooks in our archive are
              sorted into 16+ dedicated folders — from Personal Finance and
              Mindset to AI &amp; Tools and Copywriting — in both English and
              Hindi where available.
            </p>
          </div>

          <div className="bg-white border border-[#183B32]/15 p-8 space-y-3">
            <h2 className="font-editorial text-2xl text-[#183B32]">
              Honest Digital Delivery &amp; Support
            </h2>
            <p className="text-sm text-[#55524C] leading-relaxed">
              Every purchase is a single one-time payment delivered digitally
              via Google Drive to your email. No physical parcels, no hidden
              subscriptions, and direct email support at{" "}
              <a
                href={`mailto:${BUSINESS_INFO.supportEmail}`}
                className="underline text-[#183B32]"
              >
                {BUSINESS_INFO.supportEmail}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/library"
            className="inline-flex items-center gap-2 bg-[#183B32] text-[#F7F3EA] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold"
          >
            <span>Explore the Library</span>
            <ArrowRight className="w-4 h-4 text-[#D7A85B]" />
          </Link>
          <Link
            href="/bundle"
            className="inline-flex items-center gap-2 border border-[#183B32] text-[#183B32] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold"
          >
            <span>View Mega Bundle Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
