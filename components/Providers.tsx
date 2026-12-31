"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import PageTransition from "./PageTransition";
import SmoothScroll from "./SmoothScroll";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);
const Background = dynamic(() => import("./Background"), { ssr: false });
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

/** Mounts decorative extras once the browser is idle, so they never delay the page itself. */
function Extras() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const show = () => setReady(true);
    // Safari has no requestIdleCallback.
    if (!("requestIdleCallback" in window)) {
      const timer = setTimeout(show, 300);
      return () => clearTimeout(timer);
    }
    const idle = requestIdleCallback(show, { timeout: 1200 });
    return () => cancelIdleCallback(idle);
  }, []);

  return ready ? (
    <>
      <Background />
      <Cursor />
    </>
  ) : null;
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <PageTransition>{children}</PageTransition>
        </SmoothScroll>
      </MotionConfig>
      <Extras />
    </LazyMotion>
  );
}
