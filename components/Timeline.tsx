"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { experience } from "@/data/experience";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import DotStop from "./DotStop";
import SectionHeading from "./SectionHeading";

/** How far down the screen the travelling light sits. */
const TIP = 0.6;
/** Length of the bright tail behind the light, in px. */
const TAIL = 170;

/**
 * A winding road from stop to stop. It draws itself with the scroll, led by a
 * light with a glowing tail. Each card swings open as it comes up, and switches
 * on when the light arrives. With reduced motion the whole road just shows.
 */
export default function Timeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const box = root.current!;
      const q = gsap.utils.selector(box);
      const svg = q("svg[data-road]")[0] as unknown as SVGSVGElement;
      const [base, drawn, glow, tail] = q("[data-road] path") as unknown as SVGPathElement[];
      const light = q("[data-light]")[0] as HTMLElement;
      const items = q("[data-item]") as HTMLElement[];
      const stops = items.map((item) => item.querySelector("[data-stop]") as HTMLElement);

      let total = 0;
      let reached: number[] = [];
      /** Road length every 8 px, to look up a height quickly. */
      let table: { y: number; at: number }[] = [];

      const layout = () => {
        const frame = box.getBoundingClientRect();
        const points = stops.map((stop) => {
          const r = stop.getBoundingClientRect();
          return { x: r.left + r.width / 2 - frame.left, y: r.top + r.height / 2 - frame.top };
        });
        const { width, height } = frame;
        const wide = window.matchMedia("(min-width: 1024px)").matches;
        const first = { x: wide ? width / 2 : points[0].x, y: 0 };
        const last = { x: wide ? width / 2 : points[points.length - 1].x, y: height };
        let d = `M${first.x} ${first.y}`;
        [first, ...points, last].reduce((a, b) => {
          const middle = (a.y + b.y) / 2;
          d += `C${a.x} ${middle} ${b.x} ${middle} ${b.x} ${b.y}`;
          return b;
        });
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        [base, drawn, glow, tail].forEach((path) => path.setAttribute("d", d));
        total = base.getTotalLength();
        table = Array.from({ length: Math.ceil(total / 8) + 1 }, (_, i) => {
          const at = Math.min(i * 8, total);
          return { y: base.getPointAtLength(at).y, at };
        });
        reached = points.map(({ y }) => y);
      };

      /** Draws the road down to a height, and moves the light there. */
      const draw = (y: number) => {
        let low = 0;
        let high = table.length - 1;
        while (low < high) {
          const middle = (low + high) >> 1;
          if (table[middle].y < y) low = middle + 1;
          else high = middle;
        }
        const { at } = table[low];
        const start = Math.max(at - TAIL, 0);
        drawn.style.strokeDasharray = `${at} ${total}`;
        [glow, tail].forEach((path) => {
          path.style.strokeDasharray = `${at - start} ${total * 2}`;
          path.style.strokeDashoffset = String(-start);
        });
        const point = base.getPointAtLength(at);
        gsap.set(light, { x: point.x, y: point.y });
        items.forEach((item, i) => item.toggleAttribute("data-on", y >= reached[i] - 4));
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const still = () => {
          layout();
          draw(box.offsetHeight);
          gsap.set([light, glow, tail], { opacity: 0 });
        };
        still();
        window.addEventListener("resize", still);
        return () => window.removeEventListener("resize", still);
      });

      mm.add({ wide: MQ.desktop, narrow: MQ.mobile }, (context) => {
        const { wide } = context.conditions as { wide: boolean };
        const goal = { y: 0 };
        let y = 0;
        let near = false;

        const measure = () => {
          layout();
          draw(y);
        };
        const aim = () => {
          const top = box.getBoundingClientRect().top;
          goal.y = gsap.utils.clamp(0, box.offsetHeight, window.innerHeight * TIP - top);
        };
        const tick = (time: number, delta: number) => {
          if (!near) return;
          aim();
          const gap = goal.y - y;
          y = Math.abs(gap) < 0.3 ? goal.y : y + gap * (1 - Math.pow(0.86, delta / 16.67));
          if (gap) draw(y);
          const pulse = 1 + Math.sin(time * 5) * 0.12;
          const ends = Math.min(y / 60, (box.offsetHeight - y) / 60, 1);
          gsap.set(light, { scale: pulse * Math.max(ends, 0) });
        };

        measure();
        ScrollTrigger.create({
          trigger: box,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            near = isActive;
          },
        });
        gsap.ticker.add(tick);
        ScrollTrigger.addEventListener("refresh", measure);

        items.forEach((item, i) => {
          // Cards open like doors, hinged on their outer edge.
          const side = wide && i % 2 === 0 ? -1 : 1;
          gsap.from(item.querySelector("[data-panel]"), {
            rotationY: side * (wide ? -68 : -38),
            x: side * (wide ? 90 : 40),
            opacity: 0,
            transformOrigin: side < 0 ? "0% 50%" : "100% 50%",
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 98%",
              end: wide ? "center 64%" : "top 60%",
              scrub: 0.5,
            },
          });
        });

        return () => {
          gsap.ticker.remove(tick);
          ScrollTrigger.removeEventListener("refresh", measure);
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-label="Experience"
      className="relative overflow-x-clip py-24 md:py-32"
    >
      <DotStop shape="pin" className="right-4 top-6 h-44 md:right-[7vw] md:top-16 md:h-80" />
      <div className="shell">
        <SectionHeading title="Journey." subtitle="Work, teams and study so far." />
        <div ref={root} className="relative pb-10 lg:pb-24">
          <svg
            data-road
            aria-hidden
            fill="none"
            strokeLinecap="round"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            <path className="stroke-line" strokeWidth="2" strokeDasharray="2 12" />
            <path className="stroke-accent" strokeWidth="3" />
            <path className="stroke-accent-soft opacity-50 blur-[7px]" strokeWidth="12" />
            <path className="stroke-text" strokeWidth="4" />
          </svg>
          <span data-light aria-hidden className="absolute left-0 top-0 z-10 size-0">
            <span className="absolute -left-2.5 -top-2.5 size-5 rounded-full bg-text shadow-[0_0_34px_12px] shadow-accent-soft/70" />
          </span>

          <ol className="relative space-y-8 lg:space-y-16">
            {experience.map((item, i) => {
              const Icon = item.kind === "education" ? GraduationCap : Briefcase;
              const left = i % 2 === 0;
              return (
                <li
                  key={`${item.role}-${item.org}`}
                  data-item
                  className={`group relative pl-14 [perspective:1300px] lg:w-[54%] lg:pl-0 ${left ? "" : "lg:ml-auto"}`}
                >
                  {/* Joins the card to its stop on the road. */}
                  <span
                    aria-hidden
                    className={`absolute top-1/2 hidden h-0.5 w-[34%] bg-accent transition-transform duration-500 ease-out lg:block ${left ? "left-full origin-right" : "right-full origin-left"} scale-x-0 group-data-[on]:scale-x-100`}
                  />
                  <span
                    data-stop
                    aria-hidden
                    className={`absolute top-10 grid size-6 place-items-center lg:top-1/2 lg:-translate-y-1/2 ${left ? "left-0 lg:left-[calc(134%-0.75rem)]" : "left-3.5 lg:left-auto lg:right-[calc(134%-0.75rem)]"}`}
                  >
                    <span className="absolute size-4 rounded-full border-2 border-line bg-bg transition-colors duration-300 group-data-[on]:border-accent group-data-[on]:bg-accent" />
                    <span className="absolute size-4 rounded-full border-2 border-accent-soft opacity-0 group-data-[on]:motion-safe:animate-[stop-ring_0.9s_ease-out]" />
                  </span>

                  <article
                    data-panel
                    className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-500 group-data-[on]:border-accent/70 group-data-[on]:shadow-[0_0_60px_-18px] group-data-[on]:shadow-accent/60 md:p-8"
                  >
                    <Icon
                      aria-hidden
                      strokeWidth={1}
                      className="absolute -right-5 -top-6 size-28 -rotate-12 md:-bottom-8 md:-right-6 md:top-auto md:size-40 text-line/50 transition duration-700 ease-out group-data-[on]:rotate-0 group-data-[on]:text-accent/25"
                    />
                    {item.period && (
                      <p className="relative w-fit rounded-full border border-line bg-surface-2 px-4 py-1.5 text-sm font-medium text-text">
                        {item.period}
                      </p>
                    )}
                    <h3 className="relative mt-5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.005em] md:text-5xl">
                      {item.role}
                    </h3>
                    <p className="relative mt-2 text-base text-accent-soft md:text-lg">{item.org}</p>
                    <ul className="relative mt-5 space-y-2 text-base leading-relaxed text-muted md:text-lg">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
