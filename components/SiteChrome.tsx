"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/*
 * usePathname() suspends on routes whose dynamic params are unknown at build
 * time (Cache Components). Only the navbar and footer read it, so each gets its
 * own small Suspense boundary. The page content ({children}) must NOT sit inside
 * such a boundary: that made the whole page stream twice (fallback + hidden
 * copy) and pushed LCP back by several seconds.
 *
 * Fallbacks render the same chrome with no active link, so there is no layout
 * shift while the real pathname resolves.
 */

function NavbarWithPath() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/studio")) return null;
  return <Navbar pathname={pathname} />;
}

function FooterWithPath() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/studio")) return null;
  return <Footer pathname={pathname} />;
}

export function SiteNavbar() {
  return (
    <Suspense fallback={<Navbar pathname="" />}>
      <NavbarWithPath />
    </Suspense>
  );
}

export function SiteFooter() {
  return (
    <Suspense fallback={<Footer pathname="" />}>
      <FooterWithPath />
    </Suspense>
  );
}
