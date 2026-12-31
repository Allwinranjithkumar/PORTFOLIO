"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

/** Fades the case study in, then reveals each [data-reveal] block on scroll. */
export default function CaseStudyMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reveal = (y: number) => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      };
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.from("[data-enter]", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.15,
        });
        reveal(40);
      });
      // The mobile intro fade is in globals.css.
      mm.add(MQ.mobile, () => reveal(0));
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
