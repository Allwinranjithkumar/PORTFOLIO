"use client";

import { useRef } from "react";
import { marqueeRows } from "@/data/skills";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import TechLogo, { hasLogo } from "./TechLogo";

/** Decorative: every name here is also listed in the Toolkit section. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        const loops = gsap.utils.toArray<HTMLElement>("[data-row]").map((row, i) =>
          gsap.fromTo(
            row,
            { xPercent: i ? -50 : 0 },
            { xPercent: i ? 0 : -50, duration: marqueeRows[i].length * 4, ease: "none", repeat: -1, paused: true },
          ),
        );
        // Scrolling pushes the rows along, then they ease back to normal speed.
        const speed = { value: 1 };
        const settle = gsap.quickTo(speed, "value", {
          duration: 0.6,
          ease: "power2.out",
          onUpdate: () => loops.forEach((loop) => loop.timeScale(speed.value)),
        });
        const rest = gsap.delayedCall(0.15, () => settle(1)).pause();

        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => loops.forEach((loop) => loop.paused(!isActive)),
          onUpdate: (self) => {
            settle(1 + Math.min(Math.abs(self.getVelocity()) / 800, 3));
            rest.restart(true);
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="space-y-8 overflow-hidden py-10 md:space-y-12 md:py-16"
    >
      {marqueeRows.map((row, i) => (
        <div key={i} data-row className="flex w-max">
          {/* Two identical halves, so moving by 50% loops without a seam. */}
          {[0, 1, 2, 3].flatMap((copy) =>
            row.filter(hasLogo).map((name) => (
              <span
                key={`${copy}-${name}`}
                className="flex items-center gap-4 whitespace-nowrap pr-12 text-2xl font-bold tracking-tight md:gap-5 md:pr-20 md:text-3xl"
              >
                <TechLogo name={name} className="size-12 md:size-16" />
                {name}
              </span>
            )),
          )}
        </div>
      ))}
    </div>
  );
}
