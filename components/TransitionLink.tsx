"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "./PageTransition";

interface Props extends ComponentProps<typeof Link> {
  href: string;
  /** Color that fills the screen. The accent color by default. */
  color?: string;
}

/** A link to another page of the site, opened with the shape reveal. */
export default function TransitionLink({ color, onClick, ...props }: Props) {
  const navigate = usePageTransition();
  return (
    <Link
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) navigate(e, props.href, color);
      }}
    />
  );
}
