"use client";

import { useEffect, useRef, useState } from "react";
import { projectFilters, projects, type Project } from "@/data/portfolio";
import { Pill, Reveal, Section, SectionHeader } from "./ui";
import { ArrowRightIcon, CloseIcon, ExternalIcon, GitHubIcon, PlayIcon } from "./Icons";

type FilterId = (typeof projectFilters)[number]["id"];

const categoryLabel: Record<Project["category"], string> = {
  android: "Native Android",
  cross: "Cross-Platform",
  backend: "Backend / Web",
};

function ProjectLinks({ links, size = "sm" }: { links: Project["links"]; size?: "sm" | "md" }) {
  const cls =
    size === "sm"
      ? "inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-fg transition hover:border-accent/50 hover:text-accent-ink"
      : "inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition hover:border-accent/50 hover:text-accent-ink";
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  return (
    <>
      {links.playStore && (
        <a href={links.playStore} target="_blank" rel="noopener noreferrer" onClick={stop} className={cls}>
          <PlayIcon width={13} height={13} /> Play Store
        </a>
      )}
      {links.live && (
        <a href={links.live} target="_blank" rel="noopener noreferrer" onClick={stop} className={cls}>
          <ExternalIcon width={13} height={13} /> Live Site
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" onClick={stop} className={cls}>
          <GitHubIcon width={13} height={13} /> Repo
        </a>
      )}
    </>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const { caseStudy: cs } = project;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-pop-in max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-line bg-surface shadow-2xl sm:rounded-2xl"
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-line bg-surface/95 p-6 backdrop-blur">
          <div>
            <p className="font-mono text-xs text-cyan-ink">
              Case study · {categoryLabel[project.category]} · {project.company}
            </p>
            <h3 id="case-study-title" className="mt-1.5 text-2xl font-bold text-fg">
              {project.name}
            </h3>
            {project.role && <p className="mt-1 text-sm text-accent-ink">{project.role}</p>}
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close case study"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted hover:text-fg"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </div>

        <div className="space-y-7 p-6">
          <p className="leading-relaxed text-muted">{project.summary}</p>

          <div>
            <h4 className="mb-2 font-mono text-xs tracking-wider text-muted uppercase">Architecture</h4>
            <p className="leading-relaxed text-fg">{cs.architecture}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Pill key={s} tone="cyan">
                  {s}
                </Pill>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs tracking-wider text-muted uppercase">Challenges &amp; scope</h4>
            <ul className="space-y-2">
              {cs.challenges.map((c) => (
                <li key={c} className="flex gap-3 text-fg">
                  <span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-accent/70" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-accent/25 bg-accent/5 p-4">
            <h4 className="mb-1 font-mono text-xs tracking-wider text-accent-ink uppercase">Outcome</h4>
            <p className="text-fg">{cs.outcome}</p>
          </div>

          {Object.keys(project.links).length > 0 && (
            <div className="flex flex-wrap gap-2">
              <ProjectLinks links={project.links} size="md" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article
      onClick={onOpen}
      className="group relative flex h-full cursor-pointer flex-col rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-muted">
          {categoryLabel[project.category]} · {project.company}
        </span>
        {project.status ? (
          <Pill tone="cyan">{project.status}</Pill>
        ) : project.featured ? (
          <Pill tone="accent">Featured</Pill>
        ) : null}
      </div>

      <h3 className="text-xl font-semibold text-fg">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:text-accent-ink"
          aria-label={`Open ${project.name} case study`}
        >
          {project.name}
        </button>
      </h3>
      <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>

      <ul className="mt-4 space-y-1.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-center gap-2 text-sm text-fg/90">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden /> {h}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>

      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-6">
        <ProjectLinks links={project.links} />
        <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-muted transition group-hover:text-accent-ink">
          Case study <ArrowRightIcon width={13} height={13} />
        </span>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = projects.filter((p) => filter === "all" || p.category === filter);
  const count = (id: FilterId) => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length);

  return (
    <Section id="projects">
      <SectionHeader
        index="03"
        eyebrow="Projects"
        title="Shipped to production."
        description="Banking, e-government, identity and productivity apps — most live on Google Play. Select any card for the case study."
      />

      <Reveal>
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
        >
          {projectFilters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-medium transition ${
                filter === f.id
                  ? "border-accent/50 bg-accent/10 text-accent-ink"
                  : "border-line text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {f.label}
              <span className="ml-2 font-mono text-xs opacity-70">{count(f.id)}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <div key={p.name} className="animate-pop-in">
            <ProjectCard project={p} onOpen={() => setSelected(p)} />
          </div>
        ))}
      </div>

      {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
