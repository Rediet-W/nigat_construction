"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { getLenis, setLenis } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling with the template's settings, kept in sync with ScrollTrigger.
 *
 * Lenis keeps its own scroll position, so on its own it would hold the old
 * position after a client-side page change. Every new page therefore starts
 * at the top, except:
 *   - Back / Forward, where the browser returns to where the visitor was;
 *   - links to an anchor (e.g. /services#enquiry), which scroll to that section.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const isHistoryNavigation = useRef(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, wheelMultiplier: 1.5, touchMultiplier: 1.5 });
    lenis.on("scroll", ScrollTrigger.update);
    setLenis(lenis);

    const onPopState = () => {
      isHistoryNavigation.current = true;
    };
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // The first load is the browser's business (it may restore a reloaded page's position).
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isHistoryNavigation.current) {
      isHistoryNavigation.current = false;
      return;
    }

    const hash = decodeURIComponent(window.location.hash.slice(1));
    const reset = () => {
      const lenis = getLenis();
      const target = hash ? document.getElementById(hash) : null;
      if (target) {
        if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
        else target.scrollIntoView();
      } else {
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      }
    };

    // ScrollTrigger remembers the scroll position and puts it back when it
    // refreshes, so forget it, recalculate for the new page, then reset, and
    // once more on the next frame after the new page's effects have run.
    ScrollTrigger.clearScrollMemory();
    ScrollTrigger.refresh();
    reset();
    const frame = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
