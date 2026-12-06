"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * True while the element is on screen (or within `rootMargin` of it).
 * With `once`, it stays true after the first time it becomes visible.
 * Used to pause carousels off-screen and to defer loading heavy media.
 */
export function useInView(
  ref: RefObject<Element | null>,
  { rootMargin = "0px", once = false }: { rootMargin?: string; once?: boolean } = {}
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && once) {
          setInView(true);
          io.disconnect();
          return;
        }
        setInView(entry.isIntersecting);
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);

  return inView;
}
