"use client";

import { useRef } from "react";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import DotPortrait from "./DotPortrait";

const ticker = [site.name, "Backend", "Full-Stack", "Embedded", ...site.tagline.split(" ")].map(
  (word) => word.replace(".", ""),
);

function Star({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path
        d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17"
        stroke="currentColor"
        strokeWidth="4.5"
        fill="none"
      />
    </svg>
  );
}

/** A dot portrait across the whole screen, the name at the lower left, and a moving strip of words. */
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
        const loop = gsap.to(q("[data-ticker]"), {
          xPercent: -50,
          duration: 32,
          ease: "none",
          repeat: -1,
        });
        gsap.to(q("[data-name]"), {
          yPercent: -40,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onToggle: ({ isActive }) => loop.paused(!isActive),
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

      <div
        aria-hidden
        className="relative h-14 shrink-0 overflow-hidden bg-surface"
      >
        <div data-ticker className="flex h-full w-max items-center">
          {/* Two identical halves, so moving by 50% loops without a seam. */}
          {[0, 1, 2, 3].flatMap((copy) =>
            ticker.map((word) => (
              <span
                key={`${copy}-${word}`}
                className="flex items-center whitespace-nowrap font-display text-xl font-bold uppercase tracking-[0.02em]"
              >
                {word}
                <Star className="mx-8 size-3 text-accent" />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
