"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Lock, Filter } from "lucide-react";
import {
  BUNDLE_PRODUCT,
  CATEGORIES,
  FEATURED_BOOKS,
} from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function LibraryBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { openCheckout } = useLibraryUI();

  const initialCategory = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [languageFilter, setLanguageFilter] = useState<"All" | "English" | "Hindi">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    router.replace(`/library${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      const matchesCat =
        selectedCategory === "all" || cat.slug === selectedCategory;
      const matchesLang =
        languageFilter === "All" || cat.languages.includes(languageFilter);
      const matchesQuery =
        !q ||
        cat.title.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.sampleTitles.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesLang && matchesQuery;
    });
  }, [selectedCategory, languageFilter, searchQuery]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_BOOKS.filter((book) => {
      const matchesCat =
        selectedCategory === "all" || book.categorySlug === selectedCategory;
      const matchesLang =
        languageFilter === "All" ||
        (languageFilter === "English" && book.language.includes("English")) ||
        (languageFilter === "Hindi" && book.language.includes("Hindi"));
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.categoryName.toLowerCase().includes(q) ||
        book.summary.toLowerCase().includes(q);
      return matchesCat && matchesLang && matchesQuery;
    });
  }, [selectedCategory, languageFilter, searchQuery]);

  return (
    <div className="space-y-12">
      {/* Filter & Search Bar */}
      <div className="bg-white border border-[#183B32]/15 p-5 md:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-[#183B32] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search categories or featured titles (e.g. Atomic Habits, AI, Finance)..."
              aria-label="Search library categories and titles"
              className="w-full bg-[#F7F3EA] border border-[#183B32]/20 pl-10 pr-4 py-3 text-sm text-[#252525] focus:border-[#183B32] focus:outline-none"
            />
          </div>

          <div className="md:col-span-5 flex flex-wrap items-center justify-start md:justify-end gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#55524C] mr-1">
              <Filter className="w-3.5 h-3.5" />
              Language:
            </span>
            {(["All", "English", "Hindi"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageFilter(lang)}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.14em] font-medium border transition-colors cursor-pointer ${
                  languageFilter === lang
                    ? "bg-[#183B32] text-[#F7F3EA] border-[#183B32]"
                    : "bg-[#F7F3EA] text-[#252525] border-[#183B32]/20 hover:border-[#183B32]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-[#183B32]/10">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#183B32] text-[#D7A85B] border-[#183B32] font-semibold"
                : "bg-[#F7F3EA] text-[#252525] border-[#183B32]/15 hover:border-[#183B32]"
            }`}
          >
            All Categories ({CATEGORIES.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-[#183B32] text-[#D7A85B] border-[#183B32] font-semibold"
                  : "bg-[#F7F3EA] text-[#252525] border-[#183B32]/15 hover:border-[#183B32]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Titles Matching Filter */}
      {filteredBooks.length > 0 && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#183B32]">
              Featured Titles Included in the Bundle
            </h2>
            <span className="text-xs text-[#55524C]">
              Not sold individually — all included in the ₹{BUNDLE_PRODUCT.priceInr} Mega Bundle
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white border border-[#183B32]/15 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#B58539] font-semibold mb-3">
                    <span>{book.categoryName}</span>
                    <span className="text-[#55524C]">{book.language}</span>
                  </div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-14 h-20 shrink-0 border border-[#183B32]/20 shadow-sm overflow-hidden bg-white">
                      <Image
                        src={book.coverImage}
                        alt={`${book.title} cover`}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <h3 className="font-editorial text-xl text-[#183B32] mb-1">
                        {book.title}
                      </h3>
                      <p className="text-xs text-[#55524C] leading-relaxed">
                        {book.summary}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#183B32]/10 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#183B32] font-medium">
                    Included in Mega Bundle
                  </span>
                  <button
                    type="button"
                    onClick={() => openCheckout(`library-book-${book.id}`)}
                    className="text-xs uppercase tracking-[0.16em] font-semibold text-[#B58539] hover:text-[#183B32] transition-colors cursor-pointer"
                  >
                    Unlock Bundle →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Matching Category Folders */}
      <div className="space-y-5">
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#183B32]">
          Category Folders ({filteredCategories.length})
        </h2>

        {filteredCategories.length === 0 ? (
          <div className="bg-white border border-[#183B32]/15 p-10 text-center space-y-3">
            <p className="font-editorial text-xl text-[#183B32]">
              No categories matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setLanguageFilter("All");
                handleCategoryChange("all");
              }}
              className="text-xs uppercase tracking-[0.18em] font-semibold text-[#183B32] underline cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCategories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white border border-[#183B32]/15 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#B58539] font-semibold">
                      {cat.spineLabel}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#55524C]">
                      {cat.languages.join(" · ")}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl text-[#183B32] mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#55524C] leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#183B32]/10 flex items-center justify-between">
                  <span className="text-xs text-[#55524C]">
                    eBooks in PDF Folder
                  </span>
                  <button
                    type="button"
                    onClick={() => openCheckout(`library-cat-${cat.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#183B32] hover:text-[#B58539] transition-colors cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Unlock Access
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Bundle Banner */}
      <div className="bg-[#183B32] text-[#F7F3EA] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#D7A85B] font-semibold mb-1">
            All 16+ Categories · One Archive
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl">
            Unlock the Entire 12,000+ eBook Mega Bundle for ₹{BUNDLE_PRODUCT.priceInr}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => openCheckout("library-bottom-cta")}
          className="bg-[#D7A85B] hover:bg-[#c5964a] text-[#0F2822] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-bold transition-colors shrink-0 cursor-pointer"
        >
          Get Instant Access
        </button>
      </div>
    </div>
  );
}
