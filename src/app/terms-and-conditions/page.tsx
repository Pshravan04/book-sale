import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Divy Library digital editions.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen py-14 md:py-20">
      <article className="max-w-3xl mx-auto px-6 lg:px-10 bg-white border border-[#183B32]/15 p-8 md:p-12 space-y-6">
        <header className="border-b border-[#183B32]/15 pb-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B58539] font-semibold mb-2">
            Legal &amp; Governance
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#183B32]">
            Terms &amp; Conditions
          </h1>
        </header>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            1. Nature of Digital Products
          </h2>
          <p>
            {BUSINESS_INFO.brandName} provides digital eBook collections,
            audiobook bonuses, and reading guides delivered electronically via
            Google Drive. No physical books or hardware are shipped.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            2. Personal Use &amp; Access
          </h2>
          <p>
            Access links are intended for the purchasing reader&apos;s personal
            learning and reference across their own devices (mobile, tablet, or
            laptop). Redistribution or unauthorized commercial resale of access
            links is not permitted unless explicitly licensed in writing.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            3. Educational Disclaimer
          </h2>
          <p>
            Digital resources are provided for educational and informational
            purposes. Reading any book or guide does not guarantee specific
            financial, career, health, or business outcomes; results depend on
            individual effort and judgment.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            4. Support Contact
          </h2>
          <p>
            For questions regarding these terms or your order access, contact{" "}
            <a
              href={`mailto:${BUSINESS_INFO.supportEmail}`}
              className="underline text-[#183B32]"
            >
              {BUSINESS_INFO.supportEmail}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
