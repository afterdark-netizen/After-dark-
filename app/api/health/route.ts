import { NextResponse } from "next/server";

export async function GET() {
  const databaseConfigured = Boolean(process.env.DATABASE_URL);
  const storageConfigured = Boolean(
    process.env.MEDIA_STORAGE_ENDPOINT &&
    process.env.MEDIA_STORAGE_BUCKET &&
    process.env.MEDIA_STORAGE_ACCESS_KEY_ID &&
    process.env.MEDIA_STORAGE_SECRET_ACCESS_KEY
  );

  return NextResponse.json({
    name: "After Dark",
    status: "ok",
    platform: "independent animation and creative publishing",
    databaseConfigured,
    authenticationConfigured: false,
    mediaStorageConfigured: storageConfigured,
    publishingEnabled: false,
    message: "Publishing stays disabled until authenticated creator accounts, private storage, and moderation are connected."
  });
}
