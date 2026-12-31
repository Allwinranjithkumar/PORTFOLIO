import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import CaseStudyMotion from "@/components/CaseStudyMotion";
import ProjectArt from "@/components/ProjectArt";
import ProjectCard from "@/components/ProjectCard";
import TransitionLink from "@/components/TransitionLink";
import { getNextProject, getProject, projects } from "@/data/projects";
import { diagramPath, getProjectMedia } from "@/lib/media";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const { name: title, description, slug } = project;
  const url = `/projects/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Block({ title, missing, children }: { title: string; missing?: string; children: ReactNode }) {
  // Unwritten sections stay off the live site, with a reminder in development.
  if (missing && process.env.NODE_ENV === "production") return null;
  return (
    <section
      data-reveal
      className="grid gap-4 py-12 md:grid-cols-[1fr_2fr] md:gap-10 md:py-16"
    >
      <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
      <div className="text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
        {missing ? <p className="text-accent">Add caseStudy.{missing} in data/projects.ts</p> : children}
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-[0.65em] size-2 shrink-0 rounded-full bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol
      aria-label="Main steps"
      className="mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:flex-row md:p-6"
    >
      {steps.map((step, i) => (
        <li
          key={step}
          className={`flex flex-col items-center gap-3 sm:flex-row ${i ? "sm:flex-[1.3]" : "sm:flex-1"}`}
        >
          {i > 0 && <ArrowRight aria-hidden className="size-5 shrink-0 text-accent max-sm:rotate-90" />}
          <span className="grid min-h-20 w-full place-items-center rounded-xl bg-surface-2 px-3 py-4 text-center text-[15px] font-semibold leading-snug text-text sm:h-full">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const media = getProjectMedia();
  const { screenshot, diagram } = media[slug];
  const { theme, caseStudy } = project;

  return (
    <CaseStudyMotion>
      <article className="shell pb-16 pt-32 md:pt-44">
        <header data-intro>
          <div data-enter>
            <TransitionLink
              href="/#projects"
              className="link inline-flex items-center gap-2 py-2 text-[15px] font-medium"
            >
              <ArrowLeft aria-hidden className="size-4" />
              All projects
            </TransitionLink>
          </div>
          <p
            data-enter
            className="mt-6 w-fit rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink"
            style={{ backgroundColor: theme.pill }}
          >
            {project.category}
          </p>
          <h1 data-enter className="mt-6 max-w-5xl text-balance break-words text-4xl sm:text-5xl md:text-7xl">
            {project.name}
          </h1>
          <p
            data-enter
            className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed"
          >
            {project.description}
          </p>
          <ul data-enter aria-label="Tech stack" className="mt-8 flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          {(project.github || project.live) && (
            <div data-enter className="mt-8 flex flex-wrap gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-light">
                  Live site <ExternalLink aria-hidden className="size-4" />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  GitHub <ExternalLink aria-hidden className="size-4" />
                </a>
              )}
            </div>
          )}
        </header>

        <div data-intro className="mt-14 md:mt-20">
          <div data-enter className={`overflow-hidden rounded-3xl ${screenshot ? "" : "aspect-[16/9]"}`}>
            <ProjectArt
              project={project}
              size={screenshot}
              preload
              sizes="(min-width: 1200px) 1040px, 92vw"
            />
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <Block title="The Problem">
            <p>{caseStudy.problem}</p>
          </Block>
          <Block title="Architecture">
            <p>{caseStudy.architecture}</p>
            {diagram ? (
              <Image
                src={diagramPath(slug)}
                alt={`Architecture diagram of ${project.name}`}
                width={diagram.width}
                height={diagram.height}
                sizes="(min-width: 1200px) 740px, 92vw"
                className="mt-8 h-auto w-full rounded-2xl border border-line"
              />
            ) : (
              <Flow steps={caseStudy.flow} />
            )}
          </Block>
          <Block title="My Role" missing={caseStudy.role ? undefined : "role"}>
            <p>{caseStudy.role}</p>
          </Block>
          <Block title="Key Challenges" missing={caseStudy.challenges.length ? undefined : "challenges"}>
            <List items={caseStudy.challenges} />
          </Block>
          <Block title="Results" missing={caseStudy.results.length ? undefined : "results"}>
            <List items={caseStudy.results} />
          </Block>
        </div>
      </article>

      <aside aria-label="Next project" className="shell pb-24 md:pb-32">
        <p data-reveal className="mb-8 text-3xl font-extrabold tracking-tight md:text-5xl">
          Next project<span className="text-accent">.</span>
        </p>
        <ProjectCard key={next.slug} project={next} size={media[next.slug].screenshot} />
      </aside>
    </CaseStudyMotion>
  );
}
