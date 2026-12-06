"use client";

import { Suspense, useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/*
 * usePathname() suspends on routes whose params are only known at request time
 * (Cache Components). If the navbar/footer called it directly, React would put
 * each of them in the HTML twice (fallback + streamed copy), duplicating their
 * headings and links for crawlers.
 *
 * Instead, one tiny <PathnameSync/> (renders nothing) reads the pathname inside
 * its own Suspense and publishes it to a store. The navbar and footer render
 * once, server-side with no active link, and pick up the active link after
 * hydration and on every client navigation.
 */

let currentPath = "";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function useCurrentPath() {
  return useSyncExternalStore(
    subscribe,
    () => currentPath,
    () => ""
  );
}

function PathnameSync() {
  const pathname = usePathname() ?? "/";
  useEffect(() => {
    if (pathname !== currentPath) {
      currentPath = pathname;
      listeners.forEach((listener) => listener());
    }
  }, [pathname]);
  return null;
}

export function SiteNavbar() {
  const pathname = useCurrentPath();
  return (
    <>
      {/* Always mounted, so the path keeps updating even while hidden on /studio. */}
      <Suspense fallback={null}>
        <PathnameSync />
      </Suspense>
      {!pathname.startsWith("/studio") && <Navbar pathname={pathname} />}
    </>
  );
}

export function SiteFooter() {
  const pathname = useCurrentPath();
  if (pathname.startsWith("/studio")) return null;
  return <Footer pathname={pathname} />;
}
