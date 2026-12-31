"use client";

import { useRef } from "react";
import { skillGroups } from "@/data/skills";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import DotStop from "./DotStop";
import SectionHeading from "./SectionHeading";
import TechLogo from "./TechLogo";

export default function Skills() {
  const grid = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.utils.toArray<HTMLElement>("[data-group]").forEach((group) => {
          gsap
            .timeline({ scrollTrigger: { trigger: group, start: "top 80%", once: true } })
            .from(group, { opacity: 0, y: 40, duration: 0.8, ease: "power3.out" })
            .from(
              group.querySelectorAll("[data-skill]"),
              {
                opacity: 0,
                x: () => gsap.utils.random(-40, 40),
                y: () => gsap.utils.random(-40, 40),
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.02,
              },
              0.2,
            );
        });
      });
      mm.add(MQ.mobile, () => {
        gsap.utils.toArray<HTMLElement>("[data-group]").forEach((group) => {
          gsap.from(group, {
            opacity: 0,
            duration: 0.8,
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });
      });
    },
    { scope: grid },
  );

  return (
    <section id="skills" tabIndex={-1} aria-label="Skills" className="relative py-24 md:py-32">
      <DotStop shape="gear" className="right-4 top-6 h-44 md:right-[7vw] md:top-16 md:h-80" />
      <div className="shell">
        <SectionHeading title="Toolkit." subtitle="The tools I build with." />
        <div ref={grid} className="grid gap-4 md:grid-cols-2 md:gap-6">
          {skillGroups.map(({ title, skills }) => (
            <div key={title} data-group className="rounded-3xl border border-line bg-surface p-6 md:p-8 md:last:odd:col-span-2">
              <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <li key={skill} data-skill>
                    <span className="chip inline-flex items-center gap-2.5">
                      <TechLogo name={skill} className="size-5" />
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
