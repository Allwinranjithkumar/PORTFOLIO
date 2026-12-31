"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface SmoothScrollApi {
  /** Scrolls to an element or a page offset in px. Instant with reduced motion. */
  scrollTo: (target: HTMLElement | number, duration?: number) => void;
  /** Scrolls to a section by id, or jumps there, updates the URL and moves focus. */
  goToSection: (id: string, jump?: boolean) => void;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

export function useSmoothScroll() {
  const api = useContext(SmoothScrollContext);
  if (!api) throw new Error("useSmoothScroll must be used inside <SmoothScroll>");
  return api;
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      const lenis = new Lenis({ duration: 1.2, easing: easeOutExpo });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisRef.current = null;
      };
    });
  });

  // Child layout effects have set their start states by now, so reveal the page.
  useEffect(() => {
    document.documentElement.classList.add("ready");
  }, []);

  // Each route has its own height: resync, and measure again once fonts settle.
  useEffect(() => {
    let live = true;
    const sync = () => {
      if (!live) return;
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    };
    lenisRef.current?.start();
    const frame = requestAnimationFrame(sync);
    document.fonts?.ready.then(sync);
    return () => {
      live = false;
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const api = useMemo<SmoothScrollApi>(() => {
    const scrollTo: SmoothScrollApi["scrollTo"] = (target, duration = 1.2) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { duration, easing: easeOutExpo });
      } else {
        const top =
          typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "instant" });
      }
    };
    return {
      scrollTo,
      goToSection: (id, jump) => {
        const section = document.getElementById(id);
        if (!section) return;
        window.history.pushState(null, "", `#${id}`);
        section.focus({ preventScroll: true });
        const lenis = lenisRef.current;
        if (jump && lenis) lenis.scrollTo(section, { immediate: true, force: true });
        else scrollTo(section);
      },
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    };
  }, []);

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}
