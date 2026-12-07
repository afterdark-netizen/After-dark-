import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AFTER DARK",
  description: "A creative space for stories, sound, and visual culture.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
