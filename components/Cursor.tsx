"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

/** Desktop only: a dot that tracks the pointer, with a ring that trails behind it. */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MQ.desktop} and (hover: hover) and (pointer: fine)`, () => {
        const html = document.documentElement;
        const [dot, ring, ringShape, view] = ["dot", "ring", "ring-shape", "view"].map(
          (name) => root.current!.querySelector(`[data-cursor-${name}]`)!,
        );
        const setDot = [gsap.quickSetter(dot, "x", "px"), gsap.quickSetter(dot, "y", "px")];
        const setRing = [gsap.quickSetter(ring, "x", "px"), gsap.quickSetter(ring, "y", "px")];
        const mouse = { x: 0, y: 0 };
        const trail = { x: 0, y: 0 };
        let seen = false;
        let mode = "";

        const setMode = (target: Element) => {
          const next = target.closest("[data-cursor='view']")
            ? "view"
            : target.closest("a, button")
              ? "link"
              : "idle";
          if (next === mode) return;
          mode = next;
          const vars = { duration: 0.35, ease: "power3.out", overwrite: true };
          gsap.to(ringShape, { scale: next === "link" ? 1.7 : 1, opacity: next === "view" ? 0 : 1, ...vars });
          gsap.to(view, { scale: next === "view" ? 1 : 0, ...vars });
          gsap.to(dot, { opacity: next === "view" ? 0 : 1, duration: 0.2, overwrite: "auto" });
        };

        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          mouse.x = e.clientX;
          mouse.y = e.clientY;
          if (!seen) {
            seen = true;
            Object.assign(trail, mouse);
            html.classList.add("has-cursor");
            gsap.to(root.current, { opacity: 1, duration: 0.3, overwrite: true });
          }
        };
        const over = (e: PointerEvent) => e.target instanceof Element && setMode(e.target);
        const leave = () => {
          seen = false;
          gsap.to(root.current, { opacity: 0, duration: 0.2, overwrite: true });
        };
        const tick = () => {
          // Lerp that behaves the same at any frame rate.
          const k = 1 - Math.pow(0.82, gsap.ticker.deltaRatio());
          trail.x += (mouse.x - trail.x) * k;
          trail.y += (mouse.y - trail.y) * k;
          setDot[0](mouse.x);
          setDot[1](mouse.y);
          setRing[0](trail.x);
          setRing[1](trail.y);
        };

        gsap.set(view, { scale: 0 });
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerover", over, { passive: true });
        html.addEventListener("pointerleave", leave);
        gsap.ticker.add(tick);
        return () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerover", over);
          html.removeEventListener("pointerleave", leave);
          gsap.ticker.remove(tick);
          html.classList.remove("has-cursor");
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80] opacity-0">
      <div data-cursor-ring className="absolute">
        <div
          data-cursor-ring-shape
          className="absolute -left-[18px] -top-[18px] size-9 rounded-full border-[1.5px] border-accent"
        />
        <div
          data-cursor-view
          className="absolute -left-10 -top-10 grid size-20 place-items-center rounded-full bg-ink text-sm font-semibold text-text ring-1 ring-accent"
        >
          View
        </div>
      </div>
      <div data-cursor-dot className="absolute">
        <div className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-text" />
      </div>
    </div>
  );
}
