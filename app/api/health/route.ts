import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    name: "After Dark API",
    status: "ok",
    uploadsEnabled: false,
    message: "Media submissions remain disabled until authentication, adult verification, consent review, and moderation are configured.",
  });
}
