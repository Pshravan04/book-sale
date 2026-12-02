import type { Metadata } from "next";
import { FaqSection } from "@/components/home/FaqSection";
import { SupportForm } from "@/components/faq/SupportForm";
import { BUSINESS_INFO } from "@/data/catalog";

export const metadata: Metadata = {
  title: "FAQ & Customer Support",
  description:
    "Answers about Divy Library digital delivery, Google Drive access, PDF formats, 500GB audiobook bonus, refund policy, and customer support.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#F7F3EA] min-h-screen">
      <FaqSection limit={0} />

      <section id="support" className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="bg-white border border-[#183B32]/15 p-8 md:p-10 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold mb-2">
                Customer Support
              </p>
              <h2 className="font-editorial text-3xl text-[#183B32]">
                Need Help With Your Access Link?
              </h2>
              <p className="text-sm text-[#55524C] mt-2">
                Submit a support request below or write directly to{" "}
                <a
                  href={`mailto:${BUSINESS_INFO.supportEmail}`}
                  className="underline text-[#183B32] font-medium"
                >
                  {BUSINESS_INFO.supportEmail}
                </a>
                .
              </p>
            </div>

            <SupportForm />
          </div>
        </div>
      </section>
    </div>
  );
}
