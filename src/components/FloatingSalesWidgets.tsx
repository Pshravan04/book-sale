"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock, Sparkles, X } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function FloatingSalesWidgets() {
  const { openCheckout } = useLibraryUI();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!popupDismissed) {
        setPopupOpen(true);
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, [popupDismissed]);

  return (
    <>
      {/* Small Corner Side Purchase Popup (Desktop/Tablet) */}
      <AnimatePresence>
        {popupOpen && !popupDismissed && (
          <motion.aside
            initial={{ opacity: 0, x: -24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -24, y: 12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            aria-label="Mega Bundle Offer"
            className="hidden md:block fixed bottom-5 left-5 z-40 w-[310px] bg-[#183B32] text-[#F7F3EA] border border-[#D7A85B]/50 shadow-2xl p-4"
          >
            <button
              type="button"
              onClick={() => {
                setPopupOpen(false);
                setPopupDismissed(true);
              }}
              aria-label="Dismiss offer popup"
              className="absolute top-3 right-3 p-1 text-[#F7F3EA]/60 hover:text-[#F7F3EA] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#D7A85B] font-semibold mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D7A85B] animate-pulse" />
              <span>2027 Library Offer</span>
            </div>

            <p className="font-editorial text-base font-bold leading-snug pr-5">
              12,000+ eBooks + 500GB Audiobooks
            </p>
            <p className="text-xs text-[#F7F3EA]/75 mt-1 leading-relaxed">
              Instant Google Drive access in English &amp; Hindi. One-time
              payment, lifetime access.
            </p>

            <div className="mt-3 pt-3 border-t border-[#F7F3EA]/15 flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-1.5">
                <span className="font-editorial text-xl font-bold text-[#F7F3EA]">
                  ₹{BUNDLE_PRODUCT.priceInr}
                </span>
                <span className="text-[11px] line-through text-[#F7F3EA]/50">
                  ₹{BUNDLE_PRODUCT.referencePriceInr.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => openCheckout("corner-popup")}
                className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#D7A85B] hover:bg-[#c5964a] text-[#0F2822] px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer"
              >
                <span>Unlock Now</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Quick-Buy Button (Desktop/Tablet after hero scroll) */}
      <AnimatePresence>
        {scrolledPastHero && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="hidden md:block fixed bottom-5 right-5 z-40"
          >
            <button
              type="button"
              onClick={() => openCheckout("floating-desktop-cta")}
              className="inline-flex items-center gap-2.5 whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] border border-[#D7A85B]/60 shadow-2xl px-5 py-3.5 text-xs uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#D7A85B] shrink-0" />
              <span>Get Instant Access — ₹{BUNDLE_PRODUCT.priceInr}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#D7A85B] shrink-0" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Conversion Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#183B32] border-t border-[#D7A85B]/45 px-4 py-3 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#D7A85B] block font-semibold">
              12,000+ eBooks + 500GB Audio
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-editorial text-lg font-bold text-[#F7F3EA]">
                ₹{BUNDLE_PRODUCT.priceInr}
              </span>
              <span className="text-[11px] line-through text-[#F7F3EA]/55">
                ₹{BUNDLE_PRODUCT.referencePriceInr.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openCheckout("mobile-sticky-bar")}
            className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#D7A85B] text-[#0F2822] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] font-bold shrink-0 cursor-pointer"
          >
            <span>Unlock Library</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </>
  );
}
