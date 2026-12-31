"use client";

import { useRef } from "react";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

/** Two big lines below the front page that slide in from opposite sides with the scroll and meet. */
export default function Statement() {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-half]", root.current).forEach((line, i) => {
          gsap.from(line, {
            xPercent: i ? 45 : -45,
            opacity: 0,
            ease: "power2.out",
            scrollTrigger: { trigger: root.current, start: "top 98%", end: "center 58%", scrub: 0.6 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section aria-label="In short" className="relative flex min-h-[90svh] items-center overflow-x-clip py-20">
      <p
        ref={root}
        className="shell w-full space-y-8 font-display text-[clamp(2.5rem,6.6vw,6.5rem)] font-bold uppercase leading-[1.05] md:space-y-6"
      >
        {site.statement.map(([title, rest], i) => (
          <span key={title} data-half className={`block ${i ? "text-right text-accent-soft" : "text-text"}`}>
            {title} <span className="block text-[0.5em] font-medium text-text">{rest}</span>
          </span>
        ))}
      </p>
    </section>
  );
}
