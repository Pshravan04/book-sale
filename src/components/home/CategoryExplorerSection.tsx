"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

export function CategoryExplorerSection() {
  const featuredShelves = CATEGORIES.slice(0, 4);
  const indexShelves = CATEGORIES.slice(4);

  return (
    <section
      id="categories"
      className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#183B32]/15"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#183B32]/20">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
              Explore the Library · 16+ Categories
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#183B32] leading-[1.08]">
              Whatever You Want to Learn,{" "}
              <span className="italic font-normal">It&apos;s Shelved Inside.</span>
            </h2>
          </div>
          <Link
            href="/library"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#183B32] border-b border-[#183B32] pb-1.5 hover:text-[#B58539] hover:border-[#B58539] transition-colors self-start md:self-auto"
          >
            <span>Open Full Directory</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Top 4 Curated Feature Shelves (Open Editorial Columns, No Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#183B32]/15 border-b border-[#183B32]/15">
          {featuredShelves.map((cat) => (
            <Link
              key={cat.id}
              href={`/library?category=${cat.slug}`}
              className="group py-8 sm:px-6 first:pl-0 last:pr-0 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="relative w-16 h-24 shrink-0 shadow-md overflow-hidden bg-[#F7F3EA] transition-transform duration-300 group-hover:-translate-y-1">
                    <Image
                      src={cat.coverImage}
                      alt={`${cat.title} featured book`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#B58539] font-semibold">
                    {cat.spineLabel}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl text-[#183B32] mb-2 group-hover:italic transition-all">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#55524C] leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-[#55524C]">{cat.languages.join(" & ")}</span>
                <span className="inline-flex items-center gap-1 uppercase tracking-[0.16em] font-semibold text-[#183B32] group-hover:text-[#B58539]">
                  Explore
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Remaining 12 Categories as a Crisp Editorial Index Ledger */}
        <div className="pt-12">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#55524C] font-semibold mb-6">
            Complete Subject Index (05 – 16)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10">
            {indexShelves.map((cat) => (
              <Link
                key={cat.id}
                href={`/library?category=${cat.slug}`}
                className="group py-5 border-t border-[#183B32]/15 flex items-center justify-between gap-4 hover:border-[#183B32] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative w-9 h-12 shrink-0 overflow-hidden bg-[#F7F3EA] shadow-xs">
                    <Image
                      src={cat.coverImage}
                      alt={cat.title}
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-editorial text-xl text-[#183B32] truncate group-hover:text-[#B58539] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#55524C] truncate">
                      {cat.sampleTitles.join(" · ")}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#183B32]/50 group-hover:text-[#183B32] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
