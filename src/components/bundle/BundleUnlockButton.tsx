"use client";

import { Lock } from "lucide-react";
import { BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

export function BundleUnlockButton() {
  const { openCheckout } = useLibraryUI();

  return (
    <button
      type="button"
      onClick={() => openCheckout("bundle-pdp")}
      className="w-full bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] py-4 px-8 text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
    >
      <Lock className="w-4 h-4 text-[#D7A85B]" />
      <span>Unlock My Library — ₹{BUNDLE_PRODUCT.priceInr}</span>
    </button>
  );
}
