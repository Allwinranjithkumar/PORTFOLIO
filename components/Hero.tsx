"use client";

import { useRef } from "react";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import DotPortrait from "./DotPortrait";

/** The name across the whole screen, with the dot portrait standing in front of it. */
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
      {/* Before the portrait, so the dots stand in front of it. */}
      <div
        data-name
        data-intro
        className="pointer-events-none absolute inset-x-0 top-[6%] flex flex-col-reverse px-[4vw] md:landscape:top-[15%] md:landscape:tall:flex-col"
      >
        <h1 className="font-display text-[29vw] font-bold uppercase leading-[1.02] tracking-[-0.01em] md:landscape:text-[min(28.5vw,72svh)]">
          <span className="sr-only">{site.title}</span>
          <span aria-hidden className="flex justify-between overflow-hidden pb-[0.04em]">
            {[...site.name].map((letter, i) => (
              <span key={i} data-letter className="inline-block whitespace-pre">
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="mb-1 text-lg text-text/85 md:text-3xl md:landscape:mb-0 md:landscape:text-[clamp(1rem,2.1vw,1.875rem)] md:landscape:tall:mt-2">{site.role}</p>
      </div>
      <DotPortrait />
    </section>
  );
}
