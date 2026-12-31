import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import type { ImageSize } from "@/lib/media";
import ProjectArt from "./ProjectArt";
import TechLogo, { hasLogo } from "./TechLogo";
import TransitionLink from "./TransitionLink";

interface Props {
  project: Project;
  size: ImageSize | null;
}

/** The next project, at the end of a case study. */
export default function ProjectCard({ project, size }: Props) {
  return (
    <article
      data-card
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-colors duration-300 hover:border-accent md:flex-row"
    >
      <div className="aspect-[4/3] md:aspect-auto md:w-1/2">
        <div className="size-full overflow-hidden">
          <div className="size-full transition-transform duration-700 ease-out group-hover:scale-105">
            <ProjectArt
              project={project}
              size={size}
              tilted
              sizes="(min-width: 640px) 640px, 120vw"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:min-h-[400px] md:p-10">
        <p className="text-sm font-medium text-accent-soft">{project.category}</p>
        <h2 className="mt-2 text-balance text-2xl font-extrabold leading-tight tracking-tight md:text-[28px]">
          {project.name}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul aria-label="Tech stack" className="flex min-h-12 flex-wrap items-center gap-3">
            {project.stack.map((tech) => (
              <li key={tech} title={tech} className={hasLogo(tech) ? "" : "text-sm font-medium text-muted"}>
                <TechLogo name={tech} className="size-7" />
                <span className={hasLogo(tech) ? "sr-only" : ""}>{tech}</span>
              </li>
            ))}
          </ul>
          {/* The link stretches over the whole card. */}
          <TransitionLink
            href={`/projects/${project.slug}`}
            color={project.theme.bg}
            draggable={false}
            className="grid size-12 shrink-0 place-items-center rounded-full bg-text text-bg transition-colors duration-300 after:absolute after:inset-0 after:rounded-[28px] group-hover:bg-accent-soft"
          >
            <span className="sr-only">View case study: {project.name}</span>
            <ArrowUpRight
              aria-hidden
              className="size-5 transition-transform duration-300 group-hover:rotate-45"
            />
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}
