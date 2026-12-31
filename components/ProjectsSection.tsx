"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import type { ImageSize, ProjectMedia } from "@/lib/media";
import DotStop from "./DotStop";
import ProjectArt from "./ProjectArt";
import ProjectLoop, { hasLoop } from "./ProjectLoop";
import TransitionLink from "./TransitionLink";

const external = { target: "_blank", rel: "noopener noreferrer" };

/** A pill that opens up to show an arrow. */
const pill =
  "group/pill inline-flex min-h-12 items-center rounded-full border border-text/50 px-6 text-base font-medium transition-colors duration-300 hover:border-text hover:bg-text hover:text-bg md:text-lg";

function PillLabel({ label, name }: { label: string; name: string }) {
  return (
    <>
      {label}
      <span className="sr-only">: {name}</span>
      <ArrowRight
        aria-hidden
        className="ml-0 size-5 w-0 opacity-0 transition-all duration-300 group-hover/pill:ml-3 group-hover/pill:w-5 group-hover/pill:opacity-100"
      />
    </>
  );
}

function Pill({ href, label, name }: { href: string; label: string; name: string }) {
  return (
    <a href={href} {...external} className={pill}>
      <PillLabel label={label} name={name} />
    </a>
  );
}

function ProjectRow({ project, size, flip }: { project: Project; size: ImageSize | null; flip: boolean }) {
  return (
    <li
      data-row
      className={`flex flex-col gap-6 md:items-center md:gap-[5vw] lg:gap-16 ${flip ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <TransitionLink
        href={`/projects/${project.slug}`}
        color={project.theme.bg}
        data-cursor="view"
        className="group/panel grid aspect-[4/3] w-full shrink-0 place-items-center overflow-hidden rounded-[28px] md:w-[58%] md:rounded-[36px]"
        style={{ backgroundColor: project.theme.bg }}
      >
        <span className="sr-only">Case study: {project.name}</span>
        <div data-frame className="w-[78%]">
          <div className="aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl shadow-black/40 transition-transform duration-500 ease-out group-hover/panel:scale-110 md:rounded-3xl">
            {hasLoop(project) ? (
              <ProjectLoop project={project} />
            ) : size ? (
              <Image
                src={project.image}
                alt=""
                width={size.width}
                height={size.height}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="size-full object-cover motion-safe:animate-[pan_14s_ease-in-out_infinite_alternate]"
              />
            ) : (
              <ProjectArt project={project} size={null} sizes="" />
            )}
          </div>
        </div>
      </TransitionLink>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-3">
          {project.live && <Pill href={project.live} label="Live Demo" name={project.name} />}
          {project.github && <Pill href={project.github} label="View Code" name={project.name} />}
          {!project.live && !project.github && (
            <TransitionLink href={`/projects/${project.slug}`} color={project.theme.bg} className={pill}>
              <PillLabel label="Case Study" name={project.name} />
            </TransitionLink>
          )}
        </div>
        <h3 className="mt-5 text-balance font-display text-4xl font-bold uppercase leading-[1.1] lg:text-[clamp(2.25rem,4.9vw,3.75rem)]">
          {project.name}
        </h3>
        <p className="mt-3 text-base uppercase text-muted md:text-lg">({project.category})</p>
        {project.proof && (
          <p className="mt-3 text-lg font-medium text-accent-soft md:text-xl">{project.proof}</p>
        )}
      </div>
    </li>
  );
}

/** The main projects, one large row each, with the picture on alternating sides. */
export default function ProjectsSection({ media }: { media: Record<string, ProjectMedia> }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: 0.5 },
          })
          .from(q("[data-title]"), { xPercent: -100 }, 0);
        q("[data-row]").forEach((row) => {
          gsap.from(row.querySelector("[data-frame]"), {
            scale: 0.75,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top bottom", end: "top 35%", scrub: 0.5 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="projects"
      ref={root}
      tabIndex={-1}
      aria-labelledby="projects-title"
      className="relative overflow-x-clip py-24 md:py-32"
    >
      <div className="shell">
        <div className="flex items-center justify-between text-lg md:text-2xl">
          <p>Projects</p>
          <a href={site.github} {...external} className="group/git block h-11 overflow-hidden leading-[44px]">
            {/* The second copy rolls into view on hover. */}
            {[false, true].map((copy) => (
              <span
                key={String(copy)}
                aria-hidden={copy}
                className="flex items-center gap-2 transition-transform duration-500 ease-out group-hover/git:-translate-y-full"
              >
                My GitHub <ArrowRight aria-hidden className="size-5" />
              </span>
            ))}
          </a>
        </div>
        <DotStop shape="code" className="right-4 top-32 h-40 md:right-[7vw] md:top-40 md:h-80" />
        <h2
          id="projects-title"
          data-title
          className="mt-8 font-display text-[15vw] font-bold uppercase leading-[1.1] md:mt-12 md:text-[10vw] xl:text-[136px]"
        >
          Latest Work
        </h2>

        <ul className="mt-10 flex flex-col gap-16 md:mt-14 md:gap-20">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.slug}
              project={project}
              size={media[project.slug].screenshot}
              flip={i % 2 === 1}
            />
          ))}
        </ul>

        <div className="mt-20 flex justify-center md:mt-28">
          <a
            href={site.github}
            {...external}
            className="group/all relative isolate inline-flex items-center overflow-hidden rounded-full border border-text/50 px-8 py-4 font-display text-3xl font-bold uppercase transition-colors duration-500 hover:text-bg md:px-12 md:py-6 md:text-5xl"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 translate-y-full rounded-[50%] bg-text transition-all duration-500 group-hover/all:translate-y-0 group-hover/all:rounded-none"
            />
            See All Projects
            <span className="sr-only"> on GitHub</span>
            <ArrowRight
              aria-hidden
              className="ml-4 size-8 transition-transform duration-500 group-hover/all:translate-x-2 md:size-10"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
