import { NextResponse } from "next/server";

// Publishing is intentionally closed until authenticated creator sessions,
// private object storage, and moderation are configured.
export async function POST() {
  return NextResponse.json(
    {
      error: "VIDEO_PUBLISHING_NOT_CONFIGURED",
      message: "Sign-in and private media storage must be configured before uploads are accepted."
    },
    { status: 503 }
  );
}
