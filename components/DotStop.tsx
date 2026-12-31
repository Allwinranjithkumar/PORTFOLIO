import type { DotShape } from "@/lib/dotShapes";

/** A place on the page where the portrait's dots gather into a shape. Empty until they arrive. */
export default function DotStop({ shape, className }: { shape: DotShape; className: string }) {
  return (
    <div aria-hidden data-dot-stop={shape} className={`pointer-events-none absolute ${shape === "name" ? "aspect-[1200/210]" : "aspect-[4/5]"} ${className}`} />
  );
}
