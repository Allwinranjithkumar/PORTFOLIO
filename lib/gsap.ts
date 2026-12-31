"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Motion tiers for gsap.matchMedia(). With prefers-reduced-motion none of
 * them match, so nothing is hidden or animated.
 */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** True while ScrollTrigger measures the page. The flag exists at runtime but not in GSAP's types. */
export const isRefreshing = () =>
  (ScrollTrigger as unknown as { isRefreshing?: boolean }).isRefreshing === true;
