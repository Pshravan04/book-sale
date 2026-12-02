import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const note = String(body.note || "").trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || note.length < 12) {
      return NextResponse.json(
        {
          error:
            "Please provide your name, purchase email, and a short reflection (at least 12 characters).",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for sharing your reading experience. Submissions are reviewed against verified order emails before publication.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit feedback right now." },
      { status: 500 }
    );
  }
}
