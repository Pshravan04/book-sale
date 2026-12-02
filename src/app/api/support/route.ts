import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/data/catalog";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "Order / Access Support").trim();
    const message = String(body.message || "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your name." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please include at least 10 characters describing your inquiry." },
        { status: 400 }
      );
    }

    const ticketId = `SUP-${Date.now().toString(36).toUpperCase()}`;
    const webhookUrl = process.env.SUPPORT_WEBHOOK_URL;

    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketId,
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
    }

    return NextResponse.json({
      ok: true,
      ticketId,
      supportEmail: BUSINESS_INFO.supportEmail,
      message: `Your support request (${ticketId}) has been recorded. For urgent order access issues, you can also email ${BUSINESS_INFO.supportEmail} directly.`,
    });
  } catch (error) {
    console.error("Support API error:", error);
    return NextResponse.json(
      {
        error: `Unable to submit request right now. Please email ${BUSINESS_INFO.supportEmail} directly.`,
      },
      { status: 500 }
    );
  }
}
