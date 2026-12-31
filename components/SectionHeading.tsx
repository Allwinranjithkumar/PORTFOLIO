"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import MaskedText from "./MaskedText";

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 80%", once: true } })
          .from("[data-word]", { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.08 })
          .from("[data-period]", { scale: 0, duration: 0.5, ease: "back.out(3)" }, "-=0.35")
          .from("[data-subtitle]", { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" }, 0.35);
      });
      mm.add(MQ.mobile, () => {
        gsap.from(root.current, {
          opacity: 0,
          duration: 0.8,
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mb-12 md:mb-16">
      <h2 className="font-display text-6xl font-bold tracking-[-0.01em] md:text-8xl">
        <MaskedText text={title} />
      </h2>
      {subtitle && (
        <p data-subtitle className="mt-5 max-w-2xl text-lg text-muted md:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
