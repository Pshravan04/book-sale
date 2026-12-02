import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Digital product refund and access restoration policy for Divy Library.",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen py-14 md:py-20">
      <article className="max-w-3xl mx-auto px-6 lg:px-10 bg-white border border-[#183B32]/15 p-8 md:p-12 space-y-6">
        <header className="border-b border-[#183B32]/15 pb-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B58539] font-semibold mb-2">
            Digital Product Policy
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#183B32]">
            Refund Policy
          </h1>
        </header>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            1. Eligible Scenarios for Help or Refund
          </h2>
          <p>
            Because {BUSINESS_INFO.brandName} delivers instant downloadable
            digital products, you may request support or a refund in the
            following situations:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Payment was completed, but the digital access link was not
              delivered or access could not be restored.
            </li>
            <li>You were charged more than once for the same order.</li>
            <li>
              A file is damaged or cannot be opened, and a working replacement
              cannot be provided.
            </li>
            <li>
              The delivered product is materially different from what was
              described at checkout.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            2. Resolution Process &amp; Change of Mind
          </h2>
          <p>
            Where possible, our support team will first provide a working file
            or restore your Google Drive access link. Refunds are generally not
            available solely due to a change of mind after digital access has
            been successfully delivered.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#55524C] leading-relaxed">
          <h2 className="font-editorial text-xl text-[#183B32]">
            3. How to Request Support
          </h2>
          <p>
            Email{" "}
            <a
              href={`mailto:${BUSINESS_INFO.supportEmail}`}
              className="underline text-[#183B32]"
            >
              {BUSINESS_INFO.supportEmail}
            </a>{" "}
            with your purchase email address and transaction ID so we can
            assist you promptly.
          </p>
        </section>
      </article>
    </div>
  );
}
