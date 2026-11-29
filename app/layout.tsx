import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import AmbientBackground from "@/components/AmbientBackground";
import { siteConfig } from "@/config/site";
import Footer from "@/components/Footer";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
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
      className={`${geist.variable} ${geistMono.variable} ${ibmPlexArabic.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#002B6B] antialiased selection:bg-[#EFF8FF] selection:text-[#002B6B]">
        <AmbientBackground />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:rounded-lg focus:bg-[#002B6B] focus:px-3 focus:py-2 focus:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#00A8F3] button-sm"
        >
          تخطي إلى المحتوى الرئيسي
        </a>
        <div className="relative z-10">{children}</div>
        <Footer />
      </body>
    </html>
  );
}