"use client";

import { ArrowUpRight, Hammer, Layers, Mail, Milestone, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { site } from "@/data/site";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { colors } from "@/lib/theme";
import { useSmoothScroll } from "./SmoothScroll";

interface Row {
  id: string;
  title: string;
  line: string;
  /** Fills the screen when the row is clicked. */
  color: string;
  Icon: LucideIcon;
}

const rows: Row[] = [
  {
    id: "projects",
    title: "Projects",
    line: "What I've built",
    color: colors.accent,
    Icon: Layers,
  },
  {
    id: "skills",
    title: "Toolkit",
    line: "What I build with",
    color: colors.accentSoft,
    Icon: Hammer,
  },
  {
    id: "experience",
    title: "Journey",
    line: "Where I've been",
    color: "#D9A9D3",
    Icon: Milestone,
  },
  { id: "contact", title: "Contact", line: "Where we start", color: colors.text, Icon: Mail },
];
/** Twice around, so the wheel has rows above and below the one in front. */
const wheel = [...rows, ...rows];
/** Angle between two rows. */
const STEP = 36;
const words = site.tagline.split(" ");

/**
 * The section names on a wheel, once, after the hero. It turns with the scroll
 * and ends on Projects, the section that follows. A click on a name rolls it to
 * the front and opens it over the whole screen, with that section underneath.
 * Hidden from screen readers and with reduced motion: the menu has the same links.
 */
export default function SectionWheel() {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const open = useRef<(index: number) => void>(() => {});
  const { goToSection, stop, start } = useSmoothScroll();

  useGSAP(
    (_, contextSafe) => {
      gsap.matchMedia().add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        const items = q("[data-row-item]") as HTMLElement[];
        const at = { value: -rows.length };

        const render = () => {
          items.forEach((item, i) => {
            const offset = gsap.utils.wrap(-4, 4, i - at.value);
            const near = Math.max(0, 1 - Math.abs(offset));
            const angle = offset * STEP;
            // The row's place on a cylinder, seen from the front.
            gsap.set(item, {
              rotationX: -angle,
              y: Math.sin((angle * Math.PI) / 180) * item.offsetHeight * 1.62,
              z: (Math.cos((angle * Math.PI) / 180) - 1) * item.offsetHeight * 1.62,
              opacity: Math.abs(offset) < 2.4 ? 0.3 + 0.7 * near : 0,
              visibility: Math.abs(offset) < 2.4 ? "visible" : "hidden",
            });
            item.style.setProperty("--near", String(near * near));
          });
        };
        render();
        gsap.to(at, {
          value: 0,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 102%",
            scrub: true,
          },
        });
        gsap.from(q("[data-word]"), {
          yPercent: 110,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: root.current,
            start: "top 45%",
            once: true,
          },
        });

        let busy = false;
        open.current = contextSafe!((index: number) => {
          if (busy) return;
          busy = true;
          stop();
          const { id, title, color } = wheel[index];
          const cover = panel.current!;
          const name = cover.firstElementChild as HTMLElement;
          name.textContent = title;
          gsap.set(cover, { backgroundColor: color, visibility: "visible" });

          const offset = gsap.utils.wrap(-4, 4, index - at.value);
          gsap
            .timeline({
              onComplete: () => {
                gsap.set(cover, { visibility: "hidden" });
                busy = false;
                start();
              },
            })
            .to(at, {
              value: at.value + offset,
              duration: Math.min(Math.abs(offset) * 0.35, 0.8),
              ease: "power2.inOut",
              onUpdate: render,
            })
            .add(() => {
              // Starts exactly over the row, then grows past the edges of the screen.
              const row = items[index].getBoundingClientRect();
              const from = items[index].querySelector("[data-title]")!.getBoundingClientRect();
              const vw = window.innerWidth;
              const vh = window.innerHeight;
              gsap.set(name, { clearProps: "transform,opacity" });
              const to = name.getBoundingClientRect();
              gsap
                .timeline()
                .fromTo(
                  cover,
                  {
                    clipPath: `inset(${row.top}px ${vw - row.right}px ${vh - row.bottom}px ${row.left}px)`,
                  },
                  { clipPath: "inset(0px 0px 0px 0px)", duration: 0.75, ease: "expo.inOut" },
                  0,
                )
                .from(
                  name,
                  {
                    x: from.left + from.width / 2 - (to.left + to.width / 2),
                    y: from.top + from.height / 2 - (to.top + to.height / 2),
                    scale: from.width / to.width,
                    duration: 0.75,
                    ease: "expo.inOut",
                  },
                  0,
                );
            })
            .add(() => goToSection(id, true), "+=0.85")
            .to(
              cover,
              {
                clipPath: () => `inset(0px 0px ${window.innerHeight}px 0px)`,
                duration: 0.75,
                ease: "expo.inOut",
              },
              "+=0.12",
            )
            .to(name, { yPercent: -60, opacity: 0, duration: 0.5, ease: "power2.in" }, "<");
        });
        ScrollTrigger.addEventListener("refresh", render);
        return () => {
          ScrollTrigger.removeEventListener("refresh", render);
          open.current = () => {};
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden data-gate className="relative h-[200svh] motion-reduce:hidden">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-6 overflow-clip px-6 pb-20 md:grid md:grid-cols-[2fr_3fr] md:items-center md:gap-10 md:px-12">
        <p className="font-display text-[clamp(3rem,8vw,8.5rem)] font-bold leading-[1.08] tracking-[-0.01em]">
          {words.map((word, i) => (
            <span key={word} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span
                data-word
                className={`inline-block ${i === words.length - 1 ? "text-accent" : ""}`}
              >
                {word}
              </span>
            </span>
          ))}
        </p>

        <div className="relative h-[clamp(20rem,52svh,34rem)] [perspective:1100px]">
          <div className="pointer-events-none absolute inset-0 grid items-center [transform-style:preserve-3d]">
            {wheel.map(({ id: section, title, line, Icon }, i) => (
              <a
                key={i}
                data-row-item
                href={`#${section}`}
                tabIndex={-1}
                onClick={(e) => {
                  e.preventDefault();
                  open.current(i);
                }}
                className="pointer-events-auto flex h-[clamp(4.5rem,9vw,8.5rem)] items-center gap-4 [grid-area:1/1] md:gap-7"
              >
                <Icon
                  className="size-6 shrink-0 md:size-8"
                  strokeWidth={1.75}
                  style={{
                    color: `color-mix(in srgb, ${colors.accent} calc(var(--near, 0) * 100%), ${colors.text})`,
                  }}
                />
                <span
                  data-title
                  className="font-display text-[clamp(3.4rem,7.4vw,7.2rem)] font-bold uppercase leading-none tracking-[0.01em]"
                >
                  {title}
                </span>
                <span className="ml-auto flex shrink-0 items-center whitespace-nowrap gap-5 text-sm text-muted opacity-[var(--near,0)] md:text-lg">
                  <span className="hidden lg:inline">{line}</span>
                  <ArrowUpRight className="size-5 text-text md:size-6" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={panel}
        className="invisible fixed inset-0 z-30 grid place-items-center overflow-hidden text-ink"
      >
        <span className="font-display text-[clamp(6rem,24vw,24rem)] font-bold uppercase leading-none tracking-[0.01em]" />
      </div>
    </div>
  );
}
