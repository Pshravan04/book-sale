import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Divy Library digital products and orders.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen py-14 md:py-20">
      <article className="max-w-3xl mx-auto px-6 lg:px-10 bg-white border border-[#183B32]/15 p-8 md:p-12 space-y-6">
        <header className="border-b border-[#183B32]/15 pb-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B58539] font-semibold mb-2">
            Legal &amp; Governance
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#183B32]">
            Privacy Policy
          </h1>
        </header>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            1. Information We Collect
          </h2>
          <p>
            When you purchase a digital bundle or contact support at{" "}
            {BUSINESS_INFO.brandName}, we collect only the information necessary
            to fulfill your order and provide customer assistance, such as your
            name, email address for digital delivery, and transaction reference
            status provided by our payment checkout partner.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly to confirm purchases, deliver or
            restore Google Drive access links to digital products, respond to
            support inquiries, and comply with applicable accounting or legal
            requirements. We do not sell personal information to third parties.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            3. Payment Security
          </h2>
          <p>
            All payments are processed through secure third-party checkout
            providers. {BUSINESS_INFO.brandName} does not store raw card
            numbers, CVV codes, or banking credentials on its servers.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            4. Your Rights &amp; Contact
          </h2>
          <p>
            You may contact{" "}
            <a
              href={`mailto:${BUSINESS_INFO.supportEmail}`}
              className="underline text-[#183B32]"
            >
              {BUSINESS_INFO.supportEmail}
            </a>{" "}
            to request access to, correction of, or deletion of your contact
            details where applicable.
          </p>
        </section>
      </article>
    </div>
  );
}
