"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingPhoneButton from "@/components/FloatingPhoneButton";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const isStudio = pathname.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        title="تخطي إلى المحتوى الرئيسي"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[1100] focus:rounded-lg focus:bg-[#0052B4] focus:px-3 focus:py-2 focus:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#38C6FF] button-sm"
      >
        تخطي إلى المحتوى الرئيسي
      </a>
      <Navbar />
      <div className="relative z-10 min-h-screen bg-[#001233]">{children}</div>
      <Footer />
      <FloatingPhoneButton />
    </>
  );
}