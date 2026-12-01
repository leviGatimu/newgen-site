import type { Metadata } from "next";
import { fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · NGA Admin" },
  // The admin must never be indexed, and must never be served from a CDN cache.
  robots: { index: false, follow: false, nocache: true },
};

/**
 * The admin is its own document root — no marketing Header, Footer or Lenis
 * smooth-scroll. It deliberately does not nest inside the public layout: an
 * admin table wants native scrolling and a plain chrome.
 */
export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} antialiased`}
    >
      <body className="min-h-dvh bg-muted text-foreground">{children}</body>
    </html>
  );
}
