"use client";

import Image from "next/image";
import { useRef } from "react";
import { portrait } from "@/data/portrait";
import { site } from "@/data/site";
import { dotFlow, swing } from "@/lib/dotFlow";
import { shapePicture, type DotShape } from "@/lib/dotShapes";
import { createDots, TRAIL } from "@/lib/dots";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/**
 * A portrait drawn with thousands of dots. They fly together on load, burst
 * around the cursor and regroup into the next shot every few seconds. On scroll they
 * blow away, travel down the page behind the content, and gather into a shape at
 * every DotStop. At the end of the page they spell the name. With reduced motion, or without WebGL, a still picture shows instead.
 */
export default function DotPortrait() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    (_, contextSafe) => {
      gsap.matchMedia().add(MQ.motion, () => {
        const el = canvas.current!;
        const box = root.current!;
        const still = box.querySelector("[data-still]");
        const state = {
          frame: [0, 0, 1] as [number, number, number],
          turn: [0, 0] as [number, number],
          time: 0,
          enter: 0,
          leave: 0,
          morph: 0,
          from: 0,
          to: 0,
          grain: 1,
          dim: 0.38,
          back: 1,
          trail: new Float32Array(TRAIL * 3),
        };
        let live = true;
        // The shots the hero is showing. Further down the scroll decides instead.
        const hero = { from: 0, to: 0, morph: 0 };
        let heroFrame: [number, number, number] = [0, 0, 1];
        const stops = [...document.querySelectorAll<HTMLElement>("[data-dot-stop]")];
        const shapes: number[] = [];
        // Trails the real scroll a little, so jumps across the page stay fluid.
        let pos = window.scrollY;
        let dots: ReturnType<typeof createDots> = null;
        let quality = 1;
        let slow = 0;
        let next = 0;
        let lastMove = -10;
        const target = { x: 0, y: 0 };
        const last = { x: 0, y: 0 };

        const resize = () => {
          const w = el.clientWidth;
          const h = box.clientHeight;
          const ratio = Math.min(window.devicePixelRatio, 2) * quality;
          el.width = Math.round(w * ratio);
          el.height = Math.round(el.clientHeight * ratio);
          // Phones and upright tablets: lower, so the head only covers the lower part of the name.
          const wide = w >= 768 && w > window.innerHeight;
          const size = wide
            ? Math.min(h * 1.2, w * 1.25)
            : Math.min(h * 0.8, w * 1.4);
          heroFrame = [
            w * (wide ? 0.555 : 0.5),
            wide ? h * 0.05 + size / 2 : h * 0.17 + size / 2,
            size,
          ];
        };

        /** Sets the frame, the looseness and the two shapes for the current scroll position. */
        const place = (ease: number) => {
          const w = el.clientWidth;
          const h = box.clientHeight;
          const small = w < 768;
          const y = window.scrollY;
          pos += (y - pos) * ease;
          // Scroll position at which each stop sits in the middle of the screen.
          const rects = stops.map((stop) => stop.getBoundingClientRect());
          const end = document.documentElement.scrollHeight - h;
          const at = rects.map((r) => Math.min(r.top + y + r.height / 2 - h / 2, end));

          let next = at.findIndex((stop) => pos < stop);
          if (next < 0) next = at.length;
          const before = next ? at[next - 1] : 0;
          const t = next < at.length ? (pos - before) / (at[next] - before) : 0;
          const near = next && t < 0.5 ? next - 1 : next;

          // The name is much wider than the other shapes and gets more, finer dots.
          const wide = stops[near]?.dataset.dotStop === "name";
          const shape = shapes.length === at.length;
          const loose = (stop: number) =>
            gsap.utils.clamp(0, 1, (Math.abs(pos - stop) / h - 0.2) * 2.6);
          const heroLoose = gsap.utils.clamp(0, 1, (pos / h - 0.06) * 1.5);
          const toHero = !next && t < 0.5;
          state.leave = toHero || !shape ? heroLoose : loose(at[near]);

          // The change of shape happens halfway, while the dots are loose.
          const swap = gsap.utils.clamp(0, 1, (t - 0.3) / 0.4);
          if (!shape || (!next && swap === 0)) {
            state.from = hero.from;
            state.to = hero.to;
            state.morph = hero.morph;
          } else {
            state.from = next ? shapes[next - 1] : hero.morph > 0.5 ? hero.to : hero.from;
            state.to = shapes[Math.min(next, at.length - 1)];
            state.morph = next < at.length ? swap : 0;
          }

          // Loose dots sweep from the right side to the left and back as the page moves.
          const trips = next && next < at.length ? Math.max(1, Math.round((at[next] - before) / h / 3.2)) : 1;
          const side = next ? swing(t, trips) : -Math.sin(t * Math.PI * 1.5);
          const home = toHero || !shape
            ? [heroFrame[0], heroFrame[1] - y, heroFrame[2]]
            : [rects[near].left + rects[near].width / 2, rects[near].top + rects[near].height / 2, (rects[near].width / 0.8) * (wide ? 0.94 : 1)];
          const roam = [w * (0.5 + 0.34 * side), h * 0.5, Math.max(h * 0.55, w * 0.36)];
          const k = state.leave * state.leave * (3 - 2 * state.leave);
          state.frame = home.map((v, i) => v + (roam[i] - v) * k) as typeof state.frame;
          state.grain = toHero || !shape ? 1 + 0.45 * k : wide ? 0.95 + 0.5 * k : 1.7 + (small ? -0.6 : 0.25) * k;
          // Phones have no free space beside the text, so loose dots fade more there.
          state.back = toHero || !shape ? Math.max(0, 1 - k * 4) : 0;
          state.dim = small ? 0.78 : 0.38;

          dotFlow.on = true;
          dotFlow.pos = pos;
          dotFlow.stage = next;
          dotFlow.morph = next < at.length ? swap : 0;
          dotFlow.hold = toHero || !shape || wide ? 0 : 1 - k;
          dotFlow.home = home;
          dotFlow.way = t;
          dotFlow.trips = trips;
        };

        const tick = (time: number, delta: number) => {
          if (!dots) return;
          const idle = time - lastMove > 2.5;
          const x = idle ? Math.sin(time * 0.5) * 0.6 : target.x;
          const y = idle ? Math.cos(time * 0.4) * 0.15 : target.y;
          const ease = 1 - Math.pow(0.94, delta / 16.67);
          state.turn[0] += (x * 0.2 - state.turn[0]) * ease;
          state.turn[1] += (y * -0.07 - state.turn[1]) * ease;
          const fade = Math.pow(0.968, delta / 16.67);
          for (let i = 2; i < state.trail.length; i += 3)
            state.trail[i] *= fade;
          state.time = time;
          // Too slow for a second in a row: draw fewer pixels. Resizing clears the canvas, so it comes before the drawing.
          slow = delta > 34 ? slow + 1 : 0;
          if (slow > 30 && quality > 0.5) {
            quality *= 0.7;
            slow = 0;
            resize();
          }
          place(1 - Math.pow(0.86, delta / 16.67));
          dots.draw(state);
        };

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = e.clientX - r.left;
          const py = e.clientY - r.top;
          if (e.pointerType === "mouse") {
            target.x = (px / r.width) * 2 - 1;
            target.y = (py / r.height) * 2 - 1;
            lastMove = gsap.ticker.time;
          }
          const moved = Math.hypot(px - last.x, py - last.y);
          if (moved < 18) return;
          Object.assign(last, { x: px, y: py });
          state.trail.set([px, py, Math.min(0.35 + moved / 90, 1)], next * 3);
          next = (next + 1) % TRAIL;
        };

        const showStill = () => {
          dots = null;
          dotFlow.on = false;
          document.documentElement.classList.remove("has-dots");
          gsap.set(still, { opacity: 1 });
          gsap.set(el, { opacity: 0 });
        };
        // Fetches the next shot while the current one holds, so the page starts light.
        const ready: number[] = [];
        const goTo = contextSafe!((shot: number) => {
          if (!live) return;
          load(portrait.shots[shot]).then(
            (image) => {
              if (!live || !dots) return;
              ready[shot] ??= dots.add(image);
              hero.to = ready[shot];
              gsap.to(hero, {
                morph: 1,
                duration: 3.2,
                ease: "sine.inOut",
                onComplete: () => {
                  hero.from = hero.to;
                  hero.morph = 0;
                  queue(shot);
                },
              });
            },
            () => queue(shot),
          );
        });
        const queue = contextSafe!((shot: number) => {
          // A callback can still arrive just after leaving the page.
          if (!live) return;
          if (portrait.shots.length > 1) {
            gsap.delayedCall(5, goTo, [(shot + 1) % portrait.shots.length]);
          }
        });
        const start = contextSafe!((image: HTMLImageElement) => {
          if (!live) return;
          resize();
          dots = createDots(el, window.innerWidth < 768 ? 20000 : 60000);
          if (!dots) return showStill();
          ready[0] = dots.add(image);
          gsap.set(el, { opacity: 1 });
          gsap.to(state, {
            enter: 1,
            duration: 3,
            ease: "power2.out",
            delay: 0.2,
          });
          gsap.delayedCall(2.5, queue, [0]);
          // One shape at a time, so the opening never stutters.
          stops.forEach((stop, i) =>
            gsap.delayedCall(0.4 + i * 0.25, async () => {
              await document.fonts.ready;
              if (!live || !dots) return;
              const shape = stop.dataset.dotStop as DotShape;
              shapes[i] = dots.add(shapePicture(shape), shape === "name" ? 0.6 : 0.22);
              if (shape === "name") document.documentElement.classList.add("has-dots");
            }),
          );
        });
        gsap.set(still, { opacity: 0 });
        load(portrait.shots[0]).then(
          (image) => live && start(image),
          () => live && showStill(),
        );

        gsap.ticker.add(tick);
        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", onMove, { passive: true });
        el.addEventListener("webglcontextlost", showStill);
        return () => {
          live = false;
          showStill();
          gsap.ticker.remove(tick);
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", onMove);
          el.removeEventListener("webglcontextlost", showStill);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-figure className="absolute inset-0">
      <Image
        data-still
        src={portrait.still}
        alt={`Portrait of ${site.name}, drawn with small glowing dots`}
        width={portrait.width}
        height={portrait.height}
        unoptimized
        loading="eager"
        className="absolute left-1/2 top-[17%] h-auto w-[min(100%,112svh)] -translate-x-1/2 motion-safe:opacity-0 md:landscape:left-[55.5%] md:landscape:top-[5%] md:landscape:h-[120%] md:landscape:w-auto"
      />
      <canvas
        ref={canvas}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 h-lvh w-full opacity-0"
      />
    </div>
  );
}
