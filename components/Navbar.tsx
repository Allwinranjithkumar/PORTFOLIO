"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navLinks } from "@/data/site";
import { gsap, isRefreshing, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "./SmoothScroll";
import TransitionLink from "./TransitionLink";

const HIDE_VELOCITY = 900;
const STRIP_HEIGHT = 56;

export default function Navbar() {
  const dock = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuOpen = useRef(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { goToSection, stop, start } = useSmoothScroll();

  // Slides out of the way on a fast scroll down, and back once it settles.
  useGSAP(
    () => {
      const el = dock.current;
      if (!el || !window.matchMedia(MQ.motion).matches) return;
      let hidden = false;
      const setHidden = (next: boolean) => {
        if (hidden === next) return;
        hidden = next;
        gsap.to(el, {
          yPercent: next ? 160 : 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        });
      };
      const trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          // A refresh jumps to the top for a moment while it measures the page.
          if (isRefreshing()) return;
          if (menuOpen.current || self.direction === -1 || self.progress > 0.995) setHidden(false);
          else if (self.getVelocity() > HIDE_VELOCITY) setHidden(true);
        },
      });
      const show = () => setHidden(false);
      ScrollTrigger.addEventListener("scrollEnd", show);
      el.addEventListener("focusin", show);
      gsap.from(el, { yPercent: 160, duration: 1, ease: "power4.out", delay: 0.4 });

      return () => {
        trigger.kill();
        ScrollTrigger.removeEventListener("scrollEnd", show);
        el.removeEventListener("focusin", show);
      };
    },
    { scope: dock },
  );

  // The hero ends in a strip of moving words. Float above it until it scrolls away.
  useEffect(() => {
    const el = dock.current;
    if (!el) return;
    const lift = () => {
      const px = isHome ? Math.max(0, STRIP_HEIGHT - window.scrollY) : 0;
      el.style.marginBottom = `${px}px`;
    };
    lift();
    window.addEventListener("scroll", lift, { passive: true });
    return () => window.removeEventListener("scroll", lift);
  }, [isHome]);

  // Track the section around the middle of the screen.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [isHome]);

  // Full-screen menu: lock the page behind it, and support Esc.
  useEffect(() => {
    menuOpen.current = open;
    const page = document.getElementById("page");
    if (!open || !page) return;
    const button = toggle.current;
    stop();
    page.inert = true;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector("a")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button?.focus();
    };
    // The menu exists only below the md breakpoint.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      page.inert = false;
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      start();
    };
  }, [open, stop, start]);

  const onNav = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    const wasOpen = open;
    setOpen(false);
    if (!isHome) return;
    e.preventDefault();
    // Let the menu release the scroll lock first.
    if (wasOpen) setTimeout(() => goToSection(id), 60);
    else goToSection(id);
  };

  return (
    <>
      <nav
        ref={dock}
        aria-label="Main"
        data-intro
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center md:bottom-6"
      >
        <div className="pointer-events-auto flex items-center rounded-full border border-line bg-surface/90 p-2 shadow-2xl backdrop-blur-md">
          <div className="hidden px-2 md:block">
            <ul className="flex items-center">
              {navLinks.map(({ id, label }) => {
                const current = isHome && active === id;
                return (
                  <li key={id}>
                    <TransitionLink
                      href={`/#${id}`}
                      onClick={(e) => onNav(e, id)}
                      aria-current={current ? "location" : undefined}
                      className={`relative block rounded-lg px-3 py-2 text-[15px] font-medium transition-colors duration-300 hover:text-text ${current ? "text-text" : "text-muted"}`}
                    >
                      {label}
                      <span
                        aria-hidden
                        className={`absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition duration-300 ${current ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                      />
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-text md:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menu}
            id="mobile-menu"
            role="dialog"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-6 pb-40 pt-24 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobile" className="mt-auto">
              <ul className="space-y-3">
                {navLinks.map(({ id, label }, i) => (
                  <m.li
                    key={id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <TransitionLink
                      href={`/#${id}`}
                      onClick={(e) => onNav(e, id)}
                      className="block py-1 text-5xl font-extrabold tracking-tight"
                    >
                      {label}
                      {isHome && active === id && <span className="text-accent">.</span>}
                    </TransitionLink>
                  </m.li>
                ))}
              </ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
