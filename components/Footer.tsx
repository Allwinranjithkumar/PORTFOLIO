"use client";

import { useRef } from "react";
import { site, wordmark } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { mailLink } from "@/lib/mail";
import DotStop from "./DotStop";

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Email", href: mailLink.href, onClick: mailLink.onClick },
].filter(({ href }) => href);

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.from("[data-row]", {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });
        // The letters tumble in from below and bounce into place.
        gsap.from("[data-letter]", {
          yPercent: 130,
          xPercent: () => gsap.utils.random(-60, 60),
          rotation: () => gsap.utils.random(-50, 50),
          transformOrigin: "50% 50%",
          duration: 1.3,
          ease: "back.out(1.6)",
          stagger: { each: 0.05, from: "random" },
          scrollTrigger: { trigger: "[data-wordmark]", start: "top 88%", once: true },
        });
      });
      mm.add(MQ.mobile, () => {
        gsap.from("[data-row]", {
          opacity: 0,
          duration: 0.8,
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-clip bg-surface">
      <div data-wordmark aria-hidden className="group relative px-4 pt-16 md:px-6">
        {/* On the home page the dots spell the name here, in place of the outlined letters. */}
        <DotStop shape="name" className="inset-x-4 top-16 md:inset-x-6" />
        <svg viewBox="0 0 1200 210" className="block w-full select-none font-extrabold">
          {wordmark.map(([letter, x], i) => (
            <g key={i} data-letter fontSize="250">
              {/* The fill covers the stroke's inner half, which hides overlapping outlines in the font. */}
              <text
                x={x}
                y="196"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                paintOrder="stroke"
                className="fill-surface stroke-line"
              >
                {letter}
              </text>
              <text
                x={x}
                y="196"
                className="fill-accent opacity-0 transition-opacity duration-500 group-hover:opacity-[0.15]"
              >
                {letter}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div
        data-row
        className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-28 pt-6 text-sm text-muted"
      >
        <p>© 2026 {site.name}</p>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(({ label, href, onClick }) => (
            <li key={label}>
              <a
                href={href}
                onClick={onClick}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="link inline-block py-2"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
