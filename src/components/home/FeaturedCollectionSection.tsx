"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { BUNDLE_PRODUCT, FEATURED_BOOKS } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function FeaturedCollectionSection() {
  const { openCheckout } = useLibraryUI();
  return (
    <section className="py-20 md:py-28 bg-[#F7F3EA] border-b border-[#183B32]/12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
            Featured Collection
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#183B32] leading-tight">
            Knowledge for Every Ambition.
          </h2>
          <p className="text-base text-[#55524C] leading-relaxed">
            A glimpse at notable titles featured inside the{" "}
            <strong className="text-[#183B32] font-medium">
              {BUNDLE_PRODUCT.name}
            </strong>
            . All titles shown are included together in the complete digital
            library — not sold individually.
          </p>
        </div>

        {/* Interactive Real Book Cover Previews */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {FEATURED_BOOKS.map((book) => (
            <motion.div
              key={book.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group flex flex-col"
            >
              <Link
                href={`/library?category=${book.categorySlug}`}
                className="relative aspect-[2/3] bg-white border border-[#183B32]/15 book-shadow overflow-hidden transition-shadow duration-300"
              >
                <Image
                  src={book.coverImage}
                  alt={`${book.title} book cover`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <div className="book-spine-effect absolute inset-0 pointer-events-none" />
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
                  <span className="bg-[#183B32]/90 text-[#F7F3EA] text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 backdrop-blur-xs">
                    {book.categoryName}
                  </span>
                </div>
              </Link>

              <div className="mt-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-base font-semibold text-[#183B32] leading-snug">
                    {book.title}
                  </h3>
                </div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#B58539] font-semibold">
                  {book.language} · Included in Bundle
                </p>
                <p className="text-xs text-[#55524C] leading-relaxed line-clamp-2">
                  {book.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real Source Collection Preview Gallery */}
        <div className="bg-white border border-[#183B32]/15 p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B58539] font-semibold">
                Inside the Archive · Hindi &amp; English
              </p>
              <h3 className="font-editorial text-2xl text-[#183B32] mt-1">
                Verified Previews from the Divy Library Collection
              </h3>
            </div>
            <Link
              href="/bundle"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#183B32] hover:text-[#B58539] transition-colors"
            >
              <span>Inspect Bundle Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUNDLE_PRODUCT.sourceGallery.map((item) => (
              <div
                key={item.src}
                className="border border-[#183B32]/12 bg-[#F7F3EA] overflow-hidden"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <p className="px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#252525] font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#183B32]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#55524C]">
              All 12,000+ eBooks in English &amp; Hindi are unlocked together in one bundle.
            </p>
            <button
              type="button"
              onClick={() => openCheckout("featured-collection")}
              className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-4 sm:px-6 py-3.5 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#D7A85B] shrink-0" />
              <span>Unlock All 12,000+ Titles — ₹{BUNDLE_PRODUCT.priceInr}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
