"use client";

import { useRef } from "react";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import DotPortrait from "./DotPortrait";

/** A dot portrait across the whole screen, and the name at the lower left. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.matchMedia().add(MQ.motion, () => {
        gsap.from(q("[data-letter]"), {
          yPercent: 110,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.05,
          delay: 0.5,
        });
        // The shade under the name leaves with the scroll, so no edge shows against the next section.
        gsap.to(q("[data-shade]"), {
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "20% top", scrub: true },
        });
        gsap.to(q("[data-name]"), {
          yPercent: -40,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      tabIndex={-1}
      aria-label="About"
      className="relative flex h-[100svh] min-h-[540px] flex-col justify-end overflow-clip"
    >
      <DotPortrait />
      <div
        data-shade
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-bg via-bg/50 to-transparent md:h-1/2 md:via-bg/30"
      />

      <div
        data-name
        data-intro
        className="pointer-events-none relative px-6 pb-24 md:px-12 xl:pb-10"
      >
        <h1 className="font-display text-[clamp(4.75rem,7.8vw,9rem)] font-bold uppercase leading-[0.95] tracking-[-0.01em]">
          <span className="sr-only">{site.title}</span>
          <span aria-hidden className="flex overflow-hidden pb-[0.04em]">
            {[...site.name].map((letter, i) => (
              <span key={i} data-letter className="inline-block whitespace-pre">
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="mt-2 text-lg text-text/85 md:text-xl">{site.tagline}</p>
      </div>
    </section>
  );
}
