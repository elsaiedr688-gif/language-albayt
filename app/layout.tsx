import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { siteConfig } from "@/config/site";
import { SiteNavbar, SiteFooter } from "@/components/SiteChrome";
import FloatingPhoneButton from "@/components/FloatingPhoneButton";
import "./globals.css";

const SITE_URL = "https://language-albayt.com";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
  preload: true,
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
        width: 1536,
        height: 1024,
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
      className={`${ibmPlexArabic.variable} bg-[#001233]`}
    >
      <body className="min-h-screen bg-[#001233] text-[#FFFFFF] antialiased selection:bg-[#0052B4] selection:text-[#FFFFFF]">
        <a
          href="#main-content"
          title="تخطي إلى المحتوى الرئيسي"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[1100] focus:rounded-lg focus:bg-[#0052B4] focus:px-3 focus:py-2 focus:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#38C6FF] button-sm"
        >
          تخطي إلى المحتوى الرئيسي
        </a>
        <SiteNavbar />
        <div className="relative z-10 min-h-screen bg-[#001233]">{children}</div>
        <SiteFooter />
        <FloatingPhoneButton />
      </body>
    </html>
  );
}