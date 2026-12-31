import type { MouseEvent } from "react";
import { site } from "@/data/site";

/**
 * Props for a link that writes an email. On a computer it opens Gmail in a new tab
 * with the address filled in. On a phone it opens the mail app.
 */
export const mailLink = {
  href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`,
  target: "_blank",
  rel: "noopener noreferrer",
  onClick: (e: MouseEvent) => {
    if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    e.preventDefault();
    window.location.href = `mailto:${site.email}`;
  },
};
