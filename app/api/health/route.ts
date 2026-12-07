import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "After Dark",
    status: "ok",
    platform: "independent animation and creative publishing",
    authenticationConfigured: false,
    mediaStorageConfigured: false,
    publishingEnabled: false,
    message: "The public experience is online. Creator accounts and media publishing require secure service configuration."
  });
}
