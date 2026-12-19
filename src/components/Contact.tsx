"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal, Section, SectionHeader } from "./ui";
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, MediumIcon } from "./Icons";

const inputCls =
  "w-full rounded-lg border border-line bg-surface-2/60 px-4 py-3 text-fg placeholder:text-muted/70 transition focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // No backend: compose the message in the visitor's own email client.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const links = [
    { href: profile.links.linkedin, label: "LinkedIn", sub: "supun-sulakshana99", Icon: LinkedInIcon },
    { href: profile.links.github, label: "GitHub", sub: "99SupunSulakshana", Icon: GitHubIcon },
    { href: profile.links.medium, label: "Medium", sub: "Articles", Icon: MediumIcon },
  ].filter((l) => l.href);

  return (
    <Section id="contact">
      <SectionHeader
        index="06"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something <span className="text-gradient">secure &amp; scalable</span>.
          </>
        }
        description="Open to conversations about senior Android, mobile architecture and team-lead roles."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
              <MailIcon width={15} height={15} /> Email
            </p>
            <a href={`mailto:${profile.email}`} className="mt-2 block text-lg font-semibold break-all text-fg hover:text-accent-ink">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#06140c] transition hover:brightness-110"
            >
              {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
              {copied ? "Copied!" : "Copy Email"}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? "Email copied to clipboard" : ""}
            </span>
          </div>

          {links.map(({ href, label, sub, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-accent/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-line text-fg">
                <Icon width={18} height={18} />
              </span>
              <span>
                <span className="block font-semibold text-fg">{label}</span>
                <span className="font-mono text-xs text-muted">{sub}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-fg">Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputCls}
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-fg">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputCls}
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-fg">Message</span>
              <textarea
                required
                name="message"
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputCls} resize-y`}
                placeholder="Tell me about the role or project…"
              />
            </label>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">Opens your email app with the message ready to send.</p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-[#06140c] transition hover:brightness-110"
              >
                <MailIcon width={16} height={16} /> Send message
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  // Read the year on the client so the prerendered page never freezes a stale value.
  const [year, setYear] = useState<number | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          ©{year ? ` ${year}` : ""} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs">
          Built with Next.js &amp; Tailwind CSS · <a href="#top" className="hover:text-accent-ink">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
