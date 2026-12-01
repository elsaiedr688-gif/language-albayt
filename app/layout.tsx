import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { siteConfig } from "@/config/site";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";

const SITE_URL = "https://language-albayt.com";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-mono",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#001233",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  authors: [{ name: siteConfig.brandName, url: SITE_URL }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: SITE_URL,
    locale: "ar_SA",
    type: "website",
    siteName: siteConfig.brandName,
    images: [
      {
        url: siteConfig.logoPath,
        width: 1200,
        height: 630,
        alt: siteConfig.brandName,
      },
    ],
  },
  icons: {
    icon: siteConfig.logoPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geist.variable} ${geistMono.variable} ${ibmPlexArabic.variable} bg-[#001233]`}
    >
      <body className="min-h-screen bg-[#001233] text-[#FFFFFF] antialiased selection:bg-[#0052B4] selection:text-[#FFFFFF]">
        <Suspense fallback={<div className="min-h-screen bg-[#001233]">{children}</div>}>
          <SiteChrome>{children}</SiteChrome>
        </Suspense>
      </body>
    </html>
  );
}