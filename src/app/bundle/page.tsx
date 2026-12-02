import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Headphones, Smartphone, FolderOpen, MailCheck } from "lucide-react";
import { BUNDLE_PRODUCT, CATEGORIES } from "@/data/catalog";
import { BundleUnlockButton } from "@/components/bundle/BundleUnlockButton";

export const metadata: Metadata = {
  title: "12,000+ eBook Mega Bundle — Product Details",
  description:
    "Complete product specifications for the Divy Library 12,000+ eBook Mega Bundle (₹199 one-time) with 500GB Premium Audiobooks bonus.",
};

export default function BundlePage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16">
        {/* Product Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Visuals */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-[#183B32]/15 p-8 flex items-center justify-center min-h-[380px]">
              <div className="relative w-72 h-72">
                <Image
                  src="/images/source/ebook-stack.png"
                  alt="12,000+ eBook Mega Bundle"
                  fill
                  className="object-contain"
                  sizes="320px"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {BUNDLE_PRODUCT.sourceGallery.slice(0, 2).map((item) => (
                <div
                  key={item.src}
                  className="bg-white border border-[#183B32]/15 overflow-hidden"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Product Specs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold mb-2">
                Digital Product Specification
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl text-[#183B32] leading-tight">
                {BUNDLE_PRODUCT.name}
              </h1>
              <p className="text-base text-[#55524C] mt-3 leading-relaxed">
                {BUNDLE_PRODUCT.deliveryMethod}
              </p>
            </div>

            <div className="bg-white border border-[#183B32]/20 p-6 flex items-baseline justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#55524C] block">
                  One-Time Payment
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-editorial text-4xl font-bold text-[#183B32]">
                    ₹{BUNDLE_PRODUCT.priceInr}
                  </span>
                  <span className="text-base line-through text-[#55524C]">
                    ₹{BUNDLE_PRODUCT.referencePriceInr.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
              <span className="text-xs uppercase tracking-[0.18em] bg-[#183B32] text-[#D7A85B] px-3 py-1.5 font-semibold">
                Lifetime Access
              </span>
            </div>

            <BundleUnlockButton />

            {/* Technical & Delivery Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#183B32]/12 p-4 flex items-start gap-3">
                <MailCheck className="w-5 h-5 text-[#183B32] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183B32]">
                    Delivery Method
                  </h2>
                  <p className="text-xs text-[#55524C] mt-1">
                    Google Drive link delivered to your email after payment.
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#183B32]/12 p-4 flex items-start gap-3">
                <FolderOpen className="w-5 h-5 text-[#183B32] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183B32]">
                    File Format
                  </h2>
                  <p className="text-xs text-[#55524C] mt-1">
                    Standard PDF files organized into 16+ category folders.
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#183B32]/12 p-4 flex items-start gap-3">
                <Smartphone className="w-5 h-5 text-[#183B32] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183B32]">
                    Supported Devices
                  </h2>
                  <p className="text-xs text-[#55524C] mt-1">
                    Android, iOS, iPad, Windows, and macOS.
                  </p>
                </div>
              </div>
              <div className="bg-white border border-[#183B32]/12 p-4 flex items-start gap-3">
                <Headphones className="w-5 h-5 text-[#183B32] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183B32]">
                    Included Bonus
                  </h2>
                  <p className="text-xs text-[#55524C] mt-1">
                    500GB Premium Audiobooks + 5 companion reading guides.
                  </p>
                </div>
              </div>
            </div>

            {/* Category Checklist */}
            <div className="bg-white border border-[#183B32]/15 p-6">
              <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#183B32] mb-4">
                All 16 Included Categories
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/library?category=${cat.slug}`}
                    className="flex items-center gap-2 text-xs text-[#252525] hover:text-[#183B32]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#D7A85B] shrink-0" />
                    <span>{cat.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
