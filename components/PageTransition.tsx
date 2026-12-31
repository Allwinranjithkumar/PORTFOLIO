"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { dealShape, shapePath } from "@/lib/shapes";
import { colors } from "@/lib/theme";
import { useSmoothScroll } from "./SmoothScroll";

type Navigate = (event: MouseEvent<HTMLAnchorElement>, href: string, color?: string) => void;

const TransitionContext = createContext<Navigate | null>(null);

export function usePageTransition() {
  const navigate = useContext(TransitionContext);
  if (!navigate) throw new Error("usePageTransition must be used inside <PageTransition>");
  return navigate;
}

/**
 * Shape reveal between pages. A soft shape grows out of the click until its
 * color fills the screen. Then a second shape opens in that color like a
 * window, with the next page holding still behind it.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const busy = useRef(false);
  const covered = useRef(false);
  const fallback = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();
  const router = useRouter();
  const { stop, start } = useSmoothScroll();

  useGSAP({ scope: svg });

  const reveal = useCallback(() => {
    clearTimeout(fallback.current);
    if (!covered.current) return;
    covered.current = false;
    start();

    const w = window.innerWidth;
    const h = window.innerHeight;
    const kind = dealShape();
    const hole = { size: 0, turn: -0.5 };
    gsap.to(hole, {
      size: Math.hypot(w, h) / 2 + 20,
      turn: 0,
      duration: 1.1,
      delay: 0.1,
      ease: "power3.inOut",
      onUpdate: () =>
        path.current?.setAttribute(
          "d",
          `M0 0H${w}V${h}H0Z${shapePath(kind, w / 2, h / 2, hole.size, hole.turn)}`,
        ),
      onComplete: () => {
        gsap.set(svg.current, { autoAlpha: 0 });
        path.current?.setAttribute("d", "");
        busy.current = false;
      },
    });
  }, [start]);

  useEffect(() => reveal(), [pathname, reveal]);
  useEffect(() => () => clearTimeout(fallback.current), []);

  const navigate = useCallback<Navigate>(
    (event, href, color = colors.accent) => {
      const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (newTab || event.button !== 0 || !window.matchMedia(MQ.motion).matches) return;
      if (new URL(href, window.location.href).pathname === window.location.pathname) return;
      event.preventDefault();
      if (busy.current) return;
      busy.current = true;
      stop();
      router.prefetch(href);

      // Start at the pointer, or at the link's center for keyboard users.
      const box = event.currentTarget.getBoundingClientRect();
      const keyboard = event.detail === 0;
      const x = keyboard ? box.left + box.width / 2 : event.clientX;
      const y = keyboard ? box.top + box.height / 2 : event.clientY;
      const reach = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      const kind = dealShape();
      const shape = { size: 0, turn: -0.9 };

      path.current?.setAttribute("fill", color);
      gsap.set(svg.current, { autoAlpha: 1 });
      gsap.to(shape, {
        size: reach + 20,
        turn: 0,
        duration: 0.85,
        ease: "power3.inOut",
        onUpdate: () =>
          path.current?.setAttribute("d", shapePath(kind, x, y, shape.size, shape.turn)),
        onComplete: () => {
          covered.current = true;
          router.push(href);
          // Never leave the screen covered if navigation fails.
          fallback.current = setTimeout(reveal, 6000);
        },
      });
    },
    [reveal, router, stop],
  );

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <svg
        ref={svg}
        aria-hidden
        data-sheet
        className="invisible fixed inset-0 z-[60] size-full"
      >
        <path ref={path} fillRule="evenodd" />
      </svg>
    </TransitionContext.Provider>
  );
}
