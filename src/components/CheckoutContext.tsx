"use client";

import React, { createContext, useContext, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Search,
  Lock,
  ArrowRight,
  Check,
  AlertCircle,
  Loader2,
  BookOpen,
} from "lucide-react";
import {
  BUNDLE_PRODUCT,
  BUSINESS_INFO,
  CATEGORIES,
  FEATURED_BOOKS,
} from "@/data/catalog";
import { initiateBundleCheckout } from "@/lib/commerce";

interface UIContextValue {
  openCheckout: (source?: string) => void;
  openSearch: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function useLibraryUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useLibraryUI must be used within LibraryUIProvider");
  }
  return ctx;
}

export function LibraryUIProvider({ children }: { children: React.ReactNode }) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutSource, setCheckoutSource] = useState("website");
  const [searchOpen, setSearchOpen] = useState(false);

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [query, setQuery] = useState("");

  const openCheckout = (source = "website") => {
    setCheckoutSource(source);
    setErrorMsg(null);
    setCheckoutOpen(true);
  };

  const openSearch = () => {
    setQuery("");
    setSearchOpen(true);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!buyerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
      setErrorMsg("Please enter a valid email address for Google Drive delivery.");
      return;
    }

    setSubmitting(true);
    try {
      const session = await initiateBundleCheckout({
        buyerName: buyerName.trim(),
        buyerEmail: buyerEmail.trim(),
        source: checkoutSource,
      });

      if (session.mode === "merchant_redirect" && session.checkoutUrl) {
        window.location.href = session.checkoutUrl;
        return;
      }

      if (session.mode === "razorpay" && session.razorpayOrderId) {
        // Redirect to merchant checkout if Razorpay script is not loaded
        setErrorMsg(
          `Order ${session.orderId} initialized. Redirecting to secure payment...`
        );
        window.location.href = BUSINESS_INFO.checkoutUrl;
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to start checkout. Please try again."
      );
      setSubmitting(false);
    }
  };

  const normalizedQuery = query.trim().toLowerCase();
  const matchedCategories = normalizedQuery
    ? CATEGORIES.filter(
        (c) =>
          c.title.toLowerCase().includes(normalizedQuery) ||
          c.description.toLowerCase().includes(normalizedQuery)
      )
    : CATEGORIES.slice(0, 6);

  const matchedBooks = normalizedQuery
    ? FEATURED_BOOKS.filter(
        (b) =>
          b.title.toLowerCase().includes(normalizedQuery) ||
          b.categoryName.toLowerCase().includes(normalizedQuery)
      )
    : FEATURED_BOOKS.slice(0, 4);

  return (
    <UIContext.Provider value={{ openCheckout, openSearch }}>
      {children}

      {/* Checkout Drawer / Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0F2822]/70 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg bg-[#F7F3EA] text-[#252525] border border-[#183B32]/20 shadow-2xl p-6 md:p-8"
            >
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="absolute top-5 right-5 p-2 text-[#252525]/70 hover:text-[#183B32] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-[11px] uppercase tracking-[0.22em] text-[#183B32] font-semibold mb-2">
                Instant Digital Access
              </p>
              <h2
                id="checkout-modal-title"
                className="font-editorial text-2xl md:text-3xl text-[#183B32] mb-2"
              >
                {BUNDLE_PRODUCT.name}
              </h2>
              <p className="text-sm text-[#55524C] mb-5">
                Enter your delivery email below to proceed to secure payment. Your
                Google Drive library link is sent directly to this email.
              </p>

              {/* Order Summary Box */}
              <div className="bg-white border border-[#183B32]/15 p-4 mb-5">
                <div className="flex items-baseline justify-between border-b border-[#183B32]/10 pb-3 mb-3">
                  <div>
                    <span className="font-semibold text-sm text-[#252525] block">
                      Complete Digital Library + 500GB Audiobooks
                    </span>
                    <span className="text-xs text-[#55524C]">
                      One-time payment · Lifetime access
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs line-through text-[#55524C] mr-2">
                      ₹{BUNDLE_PRODUCT.referencePriceInr.toLocaleString("en-IN")}
                    </span>
                    <span className="font-editorial text-2xl font-bold text-[#183B32]">
                      ₹{BUNDLE_PRODUCT.priceInr}
                    </span>
                  </div>
                </div>
                <ul className="space-y-1.5 text-xs text-[#252525]">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#183B32] shrink-0" />
                    12,000+ eBooks across 16+ organized category folders
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#183B32] shrink-0" />
                    500GB Premium Audiobooks bonus included
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#183B32] shrink-0" />
                    PDF format · Mobile, tablet &amp; laptop compatible
                  </li>
                </ul>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs uppercase tracking-wider text-[#252525] font-medium mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-white border border-[#183B32]/25 px-3.5 py-2.5 text-sm text-[#252525] focus:border-[#183B32] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs uppercase tracking-wider text-[#252525] font-medium mb-1.5"
                  >
                    Delivery Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-[#183B32]/25 px-3.5 py-2.5 text-sm text-[#252525] focus:border-[#183B32] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-800 text-xs p-3">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] py-3.5 px-6 text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Connecting to Checkout...
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 text-[#D7A85B]" />
                      Proceed to Secure Payment — ₹{BUNDLE_PRODUCT.priceInr}
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#55524C]">
                  Digital product delivered via Google Drive link. Need help?{" "}
                  <a
                    href={`mailto:${BUSINESS_INFO.supportEmail}`}
                    className="underline text-[#183B32]"
                  >
                    {BUSINESS_INFO.supportEmail}
                  </a>
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-[#0F2822]/70 backdrop-blur-sm p-4 pt-16 md:pt-24"
            role="dialog"
            aria-modal="true"
            aria-label="Search Divy Library"
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="w-full max-w-2xl bg-[#F7F3EA] text-[#252525] border border-[#183B32]/20 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center border-b border-[#183B32]/15 px-5 py-4 bg-white">
                <Search className="w-4 h-4 text-[#183B32] mr-3 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 16+ categories or featured titles (e.g. Atomic Habits, AI, Finance)..."
                  className="w-full text-sm text-[#252525] bg-transparent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 text-[#55524C] hover:text-[#183B32]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 max-h-[65vh] overflow-y-auto space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#55524C] font-semibold mb-3">
                    Categories ({matchedCategories.length})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/library?category=${cat.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between p-3 bg-white border border-[#183B32]/10 hover:border-[#D7A85B] transition-colors group"
                      >
                        <div>
                          <span className="text-sm font-medium text-[#183B32] block">
                            {cat.title}
                          </span>
                          <span className="text-[11px] text-[#55524C]">
                            {cat.languages.join(" · ")}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#183B32]/50 group-hover:text-[#183B32] group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#55524C] font-semibold mb-3">
                    Featured Titles in Bundle ({matchedBooks.length})
                  </p>
                  <div className="space-y-2">
                    {matchedBooks.map((book) => (
                      <Link
                        key={book.id}
                        href={`/library?category=${book.categorySlug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between p-3 bg-white border border-[#183B32]/10 hover:border-[#183B32]/40 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-4 h-4 text-[#D7A85B] shrink-0" />
                          <div>
                            <span className="text-sm font-editorial font-semibold text-[#252525] block">
                              {book.title}
                            </span>
                            <span className="text-[11px] text-[#55524C]">
                              {book.categoryName} · {book.language} · Included in
                              Bundle
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] uppercase tracking-wider text-[#183B32] font-medium">
                          View
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {matchedCategories.length === 0 && matchedBooks.length === 0 && (
                  <p className="text-sm text-[#55524C] text-center py-6">
                    No matching categories or featured previews found.{" "}
                    <Link
                      href="/library"
                      onClick={() => setSearchOpen(false)}
                      className="underline text-[#183B32]"
                    >
                      Browse all 16+ categories
                    </Link>
                    .
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </UIContext.Provider>
  );
}
