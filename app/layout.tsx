import type { Metadata } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createMetadata, organizationSchema } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  ...createMetadata(),
  metadataBase: new URL("https://aether-airways.vercel.app"),
  applicationName: "Aether Airways",
  keywords: [
    "luxury airline",
    "premium cabins",
    "first class travel",
    "international destinations",
    "Aether Airways"
  ],
  authors: [{ name: "Aether Airways" }],
  creator: "Aether Airways",
  publisher: "Aether Airways",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-graphite focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
