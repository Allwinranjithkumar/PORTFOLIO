"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import Image from "next/image";
import DotStop from "./DotStop";
import { useRef, useState } from "react";
import { portrait } from "@/data/portrait";
import { site } from "@/data/site";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mailLink } from "@/lib/mail";

/** Positions of the dust in the spotlight, in percent of the section. */
const dust = [
  [14, 28],
  [22, 47],
  [9, 63],
  [27, 16],
  [44, 33],
  [47, 62],
  [18, 76],
  [41, 12],
  [52, 48],
  [31, 84],
];

/** A pass on a lanyard. It swings when the page scrolls or the cursor pushes it. */
function Pass() {
  const strap = `${site.name} • `.repeat(8);
  return (
    <div
      data-pass
      className="relative mx-auto w-[min(74vw,21rem)] origin-[50%_-14rem] pt-[13rem] md:w-[min(27vw,24rem)] md:pt-[15rem]"
    >
      {[-10, 10].map((tilt) => (
        <span
          key={tilt}
          aria-hidden
          className="absolute left-1/2 top-[-22rem] flex [mask-image:linear-gradient(transparent_13rem,black_23rem)] h-[33rem] w-8 origin-bottom items-center justify-start overflow-hidden whitespace-nowrap bg-accent font-display text-lg font-bold uppercase tracking-[0.06em] text-ink [writing-mode:vertical-rl] md:h-[35rem]"
          style={{
            transform: `translateX(-50%) rotate(${tilt}deg)`,
            filter: tilt < 0 ? "brightness(0.78)" : "",
          }}
        >
          {strap}
        </span>
      ))}
      {/* Clip */}
      <span
        aria-hidden
        className="absolute left-1/2 top-[10.7rem] h-6 w-11 -translate-x-1/2 rounded-sm bg-[#4a4744] md:top-[12.7rem]"
      />
      <span
        aria-hidden
        className="absolute left-1/2 top-[12rem] z-10 h-14 w-7 -translate-x-1/2 rounded-full border-[5px] border-[#cfcac2] md:top-[14rem]"
      />

      {/* Lights up when the road from the journey arrives (Timeline.tsx). */}
      <div
        data-pass-card
        className="relative overflow-hidden rounded-[1.4rem] border border-white/25 bg-white/15 p-2.5 shadow-2xl shadow-black transition-[box-shadow,border-color] duration-500 data-[on]:border-accent-soft data-[on]:shadow-[0_0_60px_4px] data-[on]:shadow-accent/60"
      >
        <div className="relative overflow-hidden rounded-xl bg-accent [container-type:inline-size]">
          <Image
            src={portrait.pass}
            alt={`${site.name} smiling, in a white shirt`}
            width={880}
            height={900}
            unoptimized
            draggable={false}
            className="aspect-[88/90] w-full object-cover"
          />
          <div className="px-[5.4cqw] pb-5 pt-4 text-ink">
            <div className="flex flex-col gap-1.5 xl:flex-row xl:items-center xl:justify-between">
              <span className="whitespace-nowrap font-display text-lg font-bold uppercase leading-none">
                {site.name}
              </span>
              <span className="whitespace-nowrap text-[clamp(8px,2.8cqw,11px)] font-bold uppercase tracking-[0.08em]">
                Backend • Full-stack • Embedded
              </span>
            </div>
            <p className="mt-3 whitespace-nowrap font-display text-[23.2cqw] font-bold uppercase leading-none tracking-[-0.01em]">
              Developer
            </p>
          </div>
          <span
            aria-hidden
            className="absolute left-1/2 top-3 h-4 w-20 -translate-x-1/2 rounded-full border-2 border-white/50 bg-bg"
          />
        </div>
        <span
          data-shine
          aria-hidden
          className="pointer-events-none absolute -inset-y-10 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
      </div>
    </div>
  );
}

export default function CTA() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        const pass = q("[data-pass]")[0] as HTMLElement;
        const swing = { angle: 0, speed: 0, push: 0 };
        const card = q("[data-pass-card]")[0] as HTMLElement;
        let lit = card.hasAttribute("data-on");
        let visible = false;
        let lastX = 0;

        // A damped pendulum. Scrolling and the cursor give it pushes.
        const tick = (_: number, delta: number) => {
          if (!visible) return;
          const step = Math.min(delta / 16.67, 3);
          // The light of the road bumps into the pass.
          if (card.hasAttribute("data-on") !== lit) {
            lit = !lit;
            if (lit) swing.speed += window.innerWidth >= 1024 ? 0.45 : -0.45;
          }
          swing.speed += (swing.push - swing.angle * 0.006) * step;
          swing.speed *= Math.pow(0.978, step);
          swing.angle = gsap.utils.clamp(
            -16,
            16,
            swing.angle + swing.speed * step,
          );
          swing.push = 0;
          gsap.set(pass, {
            rotation: swing.angle,
            rotationY: swing.speed * 14,
          });
          gsap.set(q("[data-shine]"), { xPercent: 100 + swing.angle * 22 });
        };
        const onMove = (e: PointerEvent) => {
          const by = e.clientX - lastX;
          lastX = e.clientX;
          swing.push = gsap.utils.clamp(-0.16, 0.16, by * -0.012);
        };
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            visible = isActive;
          },
          onEnter: () => {
            swing.angle = 11;
          },
          onUpdate: (self) => {
            swing.push = gsap.utils.clamp(
              -0.1,
              0.1,
              self.getVelocity() * 0.00004,
            );
          },
        });
        gsap.ticker.add(tick);
        pass.addEventListener("pointermove", onMove);
        const onEnter = (e: PointerEvent) => {
          lastX = e.clientX;
        };
        pass.addEventListener("pointerenter", onEnter);

        gsap.from(q("[data-line]"), {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: q("[data-lines]"),
            start: "top 85%",
            once: true,
          },
        });
        q("[data-dust]").forEach((dot, i) => {
          gsap.to(dot, {
            x: gsap.utils.random(-40, 40),
            y: gsap.utils.random(-60, 30),
            opacity: 0.2,
            duration: 4 + (i % 4),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });
        return () => {
          gsap.ticker.remove(tick);
          pass.removeEventListener("pointermove", onMove);
          pass.removeEventListener("pointerenter", onEnter);
        };
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Blocked by the browser: the address next to the button can still be selected.
    }
  };

  return (
    <section
      id="contact"
      ref={root}
      tabIndex={-1}
      aria-label="Contact"
      className="relative overflow-x-clip pb-24 md:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-bg/10 to-40%"
      />
      {/* Spotlight from above */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-1/2 h-[115%] w-[130vw] -translate-x-1/2 blur-2xl md:left-[29%] md:w-[70vw]"
      >
        <div className="size-full bg-gradient-to-b from-transparent via-white/20 via-30% to-transparent to-85% [clip-path:polygon(41%_0,59%_0,82%_100%,18%_100%)]" />
      </div>
      {dust.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          data-dust
          aria-hidden
          className="absolute size-1 rounded-full bg-accent-soft/80"
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      ))}

      <div className="shell relative grid items-center gap-14 md:grid-cols-[5fr_7fr] md:gap-[6vw]">
        <Pass />
        <div data-lines className="relative min-w-0 text-center md:pt-40 md:text-left">
          <DotStop shape="plane" className="-top-14 right-0 h-32 md:-top-24 md:right-[6%] md:h-64" />
          <h2
            data-line
            className="text-xl font-medium tracking-normal text-muted md:text-2xl"
          >
            {site.role}
          </h2>
          <a
            data-line
            {...mailLink}
            className="group mt-4 flex items-center justify-center gap-4 text-[clamp(1.25rem,5.4vw,2rem)] font-semibold tracking-tight md:justify-start md:text-[clamp(1.05rem,2.5vw,2.4rem)]"
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {site.email}
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-6 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-8"
              strokeWidth={1.5}
            />
          </a>
          <button
            data-line
            type="button"
            onClick={copy}
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-base text-muted transition-colors hover:text-text"
          >
            {copied ? (
              <Check aria-hidden className="size-4" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
          <p data-line className="mt-6 text-sm text-muted">
            Open to new projects • Quick reply
          </p>
        </div>
      </div>
    </section>
  );
}
