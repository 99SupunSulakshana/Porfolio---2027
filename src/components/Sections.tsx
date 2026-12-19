import { metrics, philosophy, experience, education, skills, certifications, articles, profile } from "@/data/portfolio";
import { Pill, Reveal, Section, SectionHeader } from "./ui";
import { CategoryIcon, ExternalIcon } from "./Icons";

export function Metrics() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-4">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className={`p-6 sm:p-8 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${
              i === 1 ? "lg:border-r" : ""
            } border-line`}
          >
            <p className="font-mono text-3xl font-bold text-accent-ink sm:text-4xl">{m.value}</p>
            <p className="mt-2 text-sm font-semibold text-fg">{m.label}</p>
            <p className="mt-1 text-xs text-muted">{m.detail}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

export function About() {
  return (
    <Section id="about">
      <SectionHeader
        index="01"
        eyebrow="About"
        title="Engineering apps people trust with their money and identity."
        description={profile.summary}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {philosophy.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 80}
            className="group rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/40 sm:p-7"
          >
            <p className="mb-4 font-mono text-xs text-cyan-ink">0{i + 1}</p>
            <h3 className="text-lg font-semibold text-fg">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        index="02"
        eyebrow="Experience"
        title="Where I've built and led."
        description="From main mobile engineer as an intern to leading the Android team across fintech and e-government products."
      />

      <ol className="relative ml-2 border-l border-line sm:ml-4">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 80} className="relative mb-12 pl-8 last:mb-0 sm:pl-12">
            <span
              className={`absolute top-1.5 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-bg ${
                job.current ? "bg-accent shadow-[0_0_0_4px_rgb(61_220_132/0.2)]" : "bg-cyan"
              }`}
              aria-hidden
            />
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-fg sm:text-xl">{job.title}</h3>
                  <p className="mt-1 text-muted">
                    <span className="font-medium text-accent-ink">{job.company}</span> · {job.location}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted sm:pt-1.5">
                  {job.period}
                  {job.current && <span className="ml-2 rounded bg-accent/15 px-1.5 py-0.5 text-accent-ink">now</span>}
                </span>
              </div>
              <ul className="mt-5 space-y-3">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-2.5 h-1 w-3 shrink-0 rounded bg-accent/70" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-14">
        <h3 className="mb-5 font-mono text-xs tracking-wider text-muted uppercase">Education</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((e) => (
            <div key={e.degree} className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs text-cyan-ink">{e.year}</p>
              <p className="mt-2 font-semibold text-fg">{e.degree}</p>
              <p className="mt-1 text-sm text-muted">{e.school}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        index="04"
        eyebrow="Skills"
        title="Technical toolkit."
        description="The tools and practices I use day to day, grouped by where they fit in the delivery pipeline."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal
            key={group.category}
            delay={(i % 3) * 80}
            className={`rounded-2xl border border-line bg-surface p-6 transition hover:border-cyan/40 ${
              i === 0 ? "lg:col-span-2" : ""
            }`}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent-ink">
                <CategoryIcon name={group.icon} width={18} height={18} />
              </span>
              <h3 className="font-semibold text-fg">{group.category}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-line bg-surface-2/70 px-2.5 py-1 font-mono text-xs text-fg/85 transition hover:border-accent/40 hover:text-accent-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const tagTone = { AI: "accent", Prompting: "cyan", Cloud: "default" } as const;

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeader
        index="05"
        eyebrow={articles.length ? "Certifications & Writing" : "Certifications"}
        title="Always learning."
        description="Completed certifications across AI-assisted engineering, prompting and cloud."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal
            key={c.name}
            delay={(i % 3) * 60}
            className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 transition hover:border-line-strong"
          >
            <div>
              <Pill tone={tagTone[c.tag as keyof typeof tagTone]}>{c.tag}</Pill>
              <p className="mt-3 font-semibold leading-snug text-fg">{c.name}</p>
            </div>
            <p className="mt-4 flex items-center justify-between text-sm text-muted">
              <span>{c.issuer}</span>
              <span className="font-mono text-xs">{c.date}</span>
            </p>
          </Reveal>
        ))}
      </div>

      {articles.length > 0 && (
        <div className="mt-16">
          <Reveal>
            <h3 className="mb-6 text-2xl font-bold text-fg">Technical writing</h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {articles.map((a) => (
              <Reveal key={a.url}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/40"
                >
                  <p className="font-mono text-xs text-muted">{a.date}</p>
                  <h4 className="mt-2 flex items-start justify-between gap-3 text-lg font-semibold text-fg group-hover:text-accent-ink">
                    {a.title}
                    <ExternalIcon width={16} height={16} className="mt-1 shrink-0" />
                  </h4>
                  <p className="mt-2 text-muted">{a.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {a.tags.map((t) => (
                      <Pill key={t}>{t}</Pill>
                    ))}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          {profile.links.medium && (
            <a
              href={profile.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:underline"
            >
              More on Medium <ExternalIcon width={14} height={14} />
            </a>
          )}
        </div>
      )}
    </Section>
  );
}
