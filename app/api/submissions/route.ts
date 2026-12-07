import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Deliberately closed until the platform has working authentication,
// independent adult verification, participant-consent checks, and moderation.
export async function POST() {
  return NextResponse.json(
    {
      error: "Media submissions are not enabled yet.",
      requirements: [
        "Authenticated account",
        "Independent adult-age verification",
        "Documented permission and release from every person depicted",
        "Creator rights confirmation",
        "Pre-publication moderation and reporting workflow",
      ],
    },
    { status: 503 },
  );
}
