import Image from "next/image";
import { logos } from "@/data/logos";

export const hasLogo = (name: string) => name in logos;

/** Decorative: always shown next to the technology's name, or inside a list that names it. */
export default function TechLogo({ name, className }: { name: string; className: string }) {
  const file = logos[name];
  if (!file) return null;
  return (
    <Image
      src={`/logos/${file}.svg`}
      alt=""
      width={64}
      height={64}
      unoptimized
      draggable={false}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
