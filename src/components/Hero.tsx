"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MediumIcon, PinIcon } from "./Icons";

const commands = {
  whoami: [
    { k: "name", v: '"Supun Sulakshana"' },
    { k: "role", v: '"Senior Software Engineer"' },
    { k: "team", v: '"Android Team Lead @ Treinetic"' },
    { k: "since", v: "2021" },
    { k: "based", v: '"Sri Lanka"' },
  ],
  stack: [
    { k: "languages", v: "[Kotlin, Java, Swift, Dart]" },
    { k: "ui", v: "[Jetpack Compose, XML Views]" },
    { k: "arch", v: "[Clean, MVVM, Modular]" },
    { k: "di", v: "[Hilt, Koin]" },
    { k: "cross", v: "[KMP, Flutter, React Native]" },
  ],
  impact: [
    { k: "cbe_downloads", v: '"10M+"' },
    { k: "apps_delivered", v: '"11+"' },
    { k: "countries", v: '"180+"' },
    { k: "gurulugomi_users", v: '"100K+"' },
    { k: "invia_users", v: '"39K+"' },
  ],
} as const;

type Cmd = keyof typeof commands;

function Terminal() {
  const [cmd, setCmd] = useState<Cmd>("whoami");

  return (
    <div className="glass relative overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">supun@treinetic: ~/android</span>
      </div>

      <div className="flex gap-1.5 border-b border-line px-4 py-2.5" role="tablist" aria-label="Terminal commands">
        {(Object.keys(commands) as Cmd[]).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cmd === c}
            onClick={() => setCmd(c)}
            className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
              cmd === c ? "bg-accent/15 text-accent-ink" : "text-muted hover:text-fg"
            }`}
          >
            ./{c}
          </button>
        ))}
      </div>

      <div className="min-h-[248px] p-5 font-mono text-[13px] leading-7" role="tabpanel">
        <p>
          <span className="text-accent-ink">❯</span> <span className="text-fg">./{cmd}</span>
        </p>
        <p className="text-muted">
          <span className="text-cyan-ink">val</span> {cmd} = <span className="text-fg">{"{"}</span>
        </p>
        <div key={cmd} className="animate-fade-in">
          {commands[cmd].map((row) => (
            <p key={row.k} className="pl-5">
              <span className="text-cyan-ink">{row.k}</span>
              <span className="text-muted"> = </span>
              <span className="text-accent-ink">{row.v}</span>
            </p>
          ))}
        </div>
        <p className="text-fg">{"}"}</p>
        <p>
          <span className="text-accent-ink">❯</span> <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-accent" />
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  const socials = [
    { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.links.medium, label: "Medium", Icon: MediumIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ].filter((s) => s.href);

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="animate-pop-in">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Android Team Lead @ Treinetic
          </p>

          <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-3 block text-2xl font-bold sm:text-3xl lg:text-[2.1rem]">
              <span className="text-gradient">{profile.roleAccent}</span>{" "}
              <span className="text-muted">&amp; {profile.role}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline} {profile.taglineSecondary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-[#06140c] transition hover:brightness-110"
            >
              View Projects
              <ArrowRightIcon width={16} height={16} className="transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-3 text-sm font-semibold text-fg transition hover:border-accent/60 hover:bg-accent/5"
            >
              <DownloadIcon width={16} height={16} /> Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <ul className="flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-ink"
                  >
                    <Icon width={18} height={18} />
                  </a>
                </li>
              ))}
            </ul>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <PinIcon width={16} height={16} /> {profile.location}
            </span>
          </div>
        </div>

        <div className="animate-pop-in [animation-delay:120ms]">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
