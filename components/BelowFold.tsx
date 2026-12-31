"use client";

import dynamic from "next/dynamic";

// Still in the static HTML, but their scripts load in separate chunks.
export const Marquee = dynamic(() => import("./Marquee"));
export const Skills = dynamic(() => import("./Skills"));
export const Statement = dynamic(() => import("./Statement"));
export const Timeline = dynamic(() => import("./Timeline"));
export const CTA = dynamic(() => import("./CTA"));
