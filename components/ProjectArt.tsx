"use client";

import {
  Activity,
  CodeXml,
  FileCode2,
  FileText,
  Flag,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Route,
  Utensils,
  Waves,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import type { ImageSize } from "@/lib/media";
import { colors, rgba } from "@/lib/theme";
import ProjectLoop, { hasLoop } from "./ProjectLoop";

export const projectIcons: Record<Project["icon"], LucideIcon> = {
  code: CodeXml,
  health: HeartPulse,
  learn: GraduationCap,
  food: Utensils,
  vehicle: Wrench,
  signal: Activity,
  inverter: Waves,
  compiler: FileCode2,
  track: Flag,
  lane: Route,
  headlight: Lightbulb,
  document: FileText,
};

const sine = (amp: number, cycles: number, harmonic = 0) =>
  Array.from({ length: 161 }, (_, i) => {
    const t = (i / 160) * Math.PI * 2 * cycles;
    const y = 250 - amp * (Math.sin(t) + harmonic * Math.sin(5 * t));
    return `${i ? "L" : "M"}${i * 5} ${y.toFixed(1)}`;
  }).join("");

/** Seven-level staircase following a sine, like a multilevel inverter's output. */
const staircase = () => {
  let d = "";
  for (let i = 0; i <= 80; i++) {
    const y = 250 - Math.round(3 * Math.sin((i / 80) * Math.PI * 4)) * 44;
    d += i ? `H${i * 10}V${y}` : `M0 ${y}`;
  }
  return d;
};

function Motif({ icon }: { icon: Project["icon"] }) {
  switch (icon) {
    case "code":
      return [150, 240, 190, 300, 120, 220, 170, 260].map((w, i) => (
        <g key={i} stroke="none" transform="translate(250 0)">
          <rect x={40 + (i % 3) * 32} y={42 + i * 54} width={w} height="16" rx="8" />
          <rect x={64 + (i % 3) * 32 + w} y={42 + i * 54} width={w * 0.6} height="16" rx="8" opacity=".5" />
        </g>
      ));
    case "health":
      return (
        <path
          fill="none"
          strokeLinejoin="round"
          d="M0 250H210l28-46 36 92 48-210 56 286 34-122h70l24-40 28 40H800"
        />
      );
    case "learn":
    case "food":
      return Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          stroke="none"
          x={40 + (i % 4) * 184}
          y={36 + Math.floor(i / 4) * 146}
          width="168"
          height="130"
          rx="20"
          opacity={(icon === "food" ? i % 3 : i % 4) === 0 ? 1 : 0.45}
        />
      ));
    case "vehicle":
      return (
        <g fill="none" strokeLinejoin="round">
          {[60, 110, 160, 340, 390, 440].map((y, i) => {
            const end = y + (i < 3 ? 46 : -46);
            return (
              <g key={y}>
                <path d={`M0 ${y}H${150 + i * 26}L${200 + i * 26} ${end}H800`} />
                <circle cx={330 + i * 62} cy={end} r="9" />
              </g>
            );
          })}
        </g>
      );
    case "signal":
      return (
        <g fill="none">
          <path d={sine(150, 2, 0.16)} />
          <path d={sine(150, 2)} opacity=".5" />
        </g>
      );
    case "inverter":
      return (
        <g fill="none">
          <path d={staircase()} />
          <path d={sine(132, 2)} opacity=".5" />
        </g>
      );
    case "compiler":
      return (
        <g fill="none" strokeLinejoin="round">
          <path d="M300 90 140 250l160 160M500 90l160 160-160 160" />
          <path d="M440 60 360 440" opacity=".5" />
        </g>
      );
    case "track":
      return (
        <g fill="none">
          <rect x="60" y="60" width="680" height="380" rx="190" />
          <rect x="170" y="170" width="460" height="160" rx="80" />
          <rect x="115" y="115" width="570" height="270" rx="135" strokeDasharray="34 28" opacity=".5" />
        </g>
      );
    case "lane":
      return (
        <g fill="none">
          <path d="M60 500C200 340 330 230 470 0M760 500C690 330 620 180 620 0" />
          <path d="M410 500C450 330 500 200 545 0" strokeDasharray="56 40" opacity=".5" />
        </g>
      );
    case "headlight":
      return Array.from({ length: 9 }, (_, i) => (
        <circle
          key={i}
          stroke="none"
          cx={220 + (i % 3) * 180}
          cy={90 + Math.floor(i / 3) * 160}
          r="62"
          opacity={i === 1 ? 0.35 : 1}
        />
      ));
    case "document":
      return [90, 300, 510].map((x, i) => (
        <g key={x} fill="none" opacity={i === 1 ? 1 : 0.6}>
          <rect x={x} y="70" width="180" height="360" rx="14" />
          <path d={`M${x + 32} 150h116M${x + 32} 210h116M${x + 32} 270h70`} />
        </g>
      ));
  }
}

/** Every project's color glows out of the site's dark plum and orange. */
export const artBackground = ({ bg }: Project["theme"]) =>
  [
    `radial-gradient(110% 100% at 10% 0%, ${bg}, ${rgba(bg, 0)} 68%)`,
    `radial-gradient(90% 90% at 100% 100%, ${colors.accent}, ${rgba(colors.accent, 0)} 72%)`,
    colors.accentDeep,
  ].join(", ");

interface Props {
  project: Project;
  size: ImageSize | null;
  preload?: boolean;
  sizes: string;
  /** Tilts the screenshot and lets it run off the edge, as on the cards. */
  tilted?: boolean;
}

/** The project's screenshot on its own color, or else its cartoon loop or a drawn motif. */
export default function ProjectArt({ project, size, preload = false, sizes, tilted = false }: Props) {
  if (!size && hasLoop(project)) return <ProjectLoop project={project} />;
  const Icon = projectIcons[project.icon];
  return (
    <div
      className="relative size-full overflow-hidden"
      style={{ background: artBackground(project.theme) }}
    >
      {size ? (
        <div
          data-art
          className={
            tilted
              ? "absolute left-[12%] top-[17%] w-[150%] origin-top-left -rotate-6"
              : "flex size-full items-center justify-center p-4 sm:p-8 md:p-14"
          }
        >
          <Image
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            width={size.width}
            height={size.height}
            sizes={sizes}
            preload={preload}
            draggable={false}
            className="h-auto w-full rounded-xl shadow-2xl shadow-black/50"
          />
        </div>
      ) : (
        <>
          <svg
            data-art
            aria-hidden
            viewBox="0 0 800 500"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 size-full scale-110 fill-text stroke-text opacity-40"
            strokeWidth="7"
          >
            <Motif icon={project.icon} />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <Icon
              aria-hidden
              strokeWidth={1.5}
              className="size-24 rounded-[28px] bg-ink p-6 text-text shadow-2xl shadow-black/50"
            />
          </div>
        </>
      )}
    </div>
  );
}
