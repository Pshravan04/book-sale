"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/catalog";

export function SupportForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Order Access / Google Drive Link");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send support request.");
      }
      setStatus("success");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : `Please email ${BUSINESS_INFO.supportEmail} directly.`
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="sup-name"
            className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="sup-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full bg-[#F7F3EA] border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="sup-email"
            className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="sup-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-[#F7F3EA] border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="sup-subject"
          className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
        >
          Topic
        </label>
        <select
          id="sup-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full bg-[#F7F3EA] border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
        >
          <option>Order Access / Google Drive Link</option>
          <option>500GB Audiobook Bonus Help</option>
          <option>Duplicate Payment / Refund Inquiry</option>
          <option>General Question</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="sup-message"
          className="block text-[11px] uppercase tracking-[0.16em] text-[#252525] font-medium mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="sup-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include your payment email or transaction reference if asking about an order."
          className="w-full bg-[#F7F3EA] border border-[#183B32]/20 px-3.5 py-2.5 text-sm focus:border-[#183B32] focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs p-3">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-900 text-xs p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors disabled:opacity-60 cursor-pointer"
      >
        <Send className="w-3.5 h-3.5 text-[#D7A85B]" />
        <span>
          {status === "submitting" ? "Sending..." : "Send Support Request"}
        </span>
      </button>
    </form>
  );
}
