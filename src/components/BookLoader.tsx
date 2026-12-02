"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function BookLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen = sessionStorage.getItem("divy_loader_seen");

    if (prefersReduced || seen) {
      return;
    }

    const showFrame = requestAnimationFrame(() => {
      setVisible(true);
      sessionStorage.setItem("divy_loader_seen", "1");
    });

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1650);

    return () => {
      cancelAnimationFrame(showFrame);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#183B32] text-[#F7F3EA] px-6"
          aria-live="polite"
          role="status"
        >
          {/* Minimalist opening book animation */}
          <div className="relative w-24 h-20 mb-8 perspective-1200">
            {/* Spine */}
            <div className="absolute left-1/2 top-1 bottom-1 w-1 -translate-x-1/2 bg-[#D7A85B] rounded-full z-20" />
            {/* Left Cover / Page */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: -28 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "right center" }}
              className="absolute left-2 top-1 bottom-1 w-10 bg-[#F7F3EA] rounded-l-sm border border-[#D7A85B]/40 shadow-md"
            />
            {/* Right Cover / Page */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: 28 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="absolute right-2 top-1 bottom-1 w-10 bg-[#F7F3EA] rounded-r-sm border border-[#D7A85B]/40 shadow-md"
            />
            {/* Turning inner page */}
            <motion.div
              initial={{ rotateY: 165, opacity: 0.9 }}
              animate={{ rotateY: 12, opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="absolute right-2 top-1.5 bottom-1.5 w-9 bg-[#EFE9DC] rounded-r-sm border border-[#183B32]/15 z-10"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-editorial text-xl md:text-2xl tracking-wide text-center text-[#F7F3EA]"
          >
            Every great beginning starts with a page.
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[#D7A85B]"
          >
            Divy Library · 2027 Edition
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
