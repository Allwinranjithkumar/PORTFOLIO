"use client";

import { ArrowUp } from "lucide-react";
import { useRef } from "react";
import { gsap, isRefreshing, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "./SmoothScroll";

export default function ScrollToTop() {
  const button = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(() => {
    const duration = window.matchMedia(MQ.motion).matches ? 0.3 : 0;
    let shown = false;
    gsap.set(button.current, { autoAlpha: 0, scale: 0.8 });
    const sync = () => {
      // A refresh jumps to the top for a moment while it measures the page.
      if (isRefreshing()) return;
      const next = window.scrollY > 600;
      if (next === shown) return;
      shown = next;
      gsap.to(button.current, {
        autoAlpha: next ? 1 : 0,
        scale: next ? 1 : 0.8,
        duration,
        overwrite: true,
      });
    };
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: sync });
    ScrollTrigger.addEventListener("refresh", sync);
    return () => ScrollTrigger.removeEventListener("refresh", sync);
  });

  return (
    <button
      ref={button}
      type="button"
      aria-label="Scroll to top"
      onClick={() => scrollTo(0)}
      className="invisible fixed bottom-6 right-4 z-30 grid size-12 place-items-center rounded-full border border-line bg-bg text-text transition-colors duration-300 hover:border-accent hover:text-accent md:right-6"
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}
