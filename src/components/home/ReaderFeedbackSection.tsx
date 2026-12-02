"use client";

import { useState } from "react";
import { ShieldCheck, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/catalog";

export function ReaderFeedbackSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedbackMsg("");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, note }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit reflection.");
      }
      setStatus("success");
      setFeedbackMsg(data.message);
      setName("");
      setEmail("");
      setNote("");
    } catch (err) {
      setStatus("error");
      setFeedbackMsg(
        err instanceof Error ? err.message : "Submission failed. Please try again."
      );
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#183B32]/12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Policy on Genuine Reviews */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B58539] font-semibold">
              Reader Notes &amp; Transparency
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#183B32] leading-tight">
              Only Genuine Reader Experiences. Never Fabricated.
            </h2>
            <p className="text-base text-[#55524C] leading-relaxed">
              We do not publish invented names, stock portraits, or synthetic
              star ratings. As our 2027 edition grows, verified buyer notes are
              reviewed against actual purchase records before appearing here.
            </p>

            <div className="bg-[#F7F3EA] border border-[#183B32]/15 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#183B32] font-semibold text-xs uppercase tracking-[0.18em]">
                <ShieldCheck className="w-4 h-4 text-[#D7A85B]" />
                <span>Our Review Verification Standard</span>
              </div>
              <p className="text-sm text-[#55524C] leading-relaxed">
                Every reader reflection submitted through this form or sent to{" "}
                <a
                  href={`mailto:${BUSINESS_INFO.supportEmail}`}
                  className="underline text-[#183B32]"
                >
                  {BUSINESS_INFO.supportEmail}
                </a>{" "}
                is matched with a verified order email prior to publication.
              </p>
            </div>
          </div>

          {/* Right: Genuine Reader Reflection Form */}
          <div className="lg:col-span-6 bg-[#F7F3EA] border border-[#183B32]/18 p-6 sm:p-8">
            <h3 className="font-editorial text-2xl text-[#183B32] mb-2">
              Already Reading With Divy Library?
            </h3>
            <p className="text-sm text-[#55524C] mb-6">
              Share which book or category has been most useful to your 2027
              goals.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First & last name"
                    className="w-full bg-white border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-email"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
                  >
                    Order Email (For Verification)
                  </label>
                  <input
                    id="review-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-note"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
                >
                  Your Reading Note
                </label>
                <textarea
                  id="review-note"
                  rows={3}
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Which category or eBook did you start with?"
                  className="w-full bg-white border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
                />
              </div>

              {status === "success" && (
                <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs p-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-900 text-xs p-3">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-[#D7A85B]" />
                <span>
                  {status === "submitting" ? "Submitting..." : "Submit Reader Note"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
