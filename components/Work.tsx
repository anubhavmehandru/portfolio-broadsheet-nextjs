"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { work, type Project } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Work() {
  const [open, setOpen] = useState<number>(
    Math.max(0, work.projects.findIndex((p) => p.featured))
  );

  return (
    <Section
      id={work.id}
      number={work.number}
      kicker={work.kicker}
      title={work.title}
    >
      <div className="border-t border-ink">
        {work.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <Row
              project={p}
              index={i}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Row({
  project,
  index,
  isOpen,
  onToggle,
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="group border-b border-rule">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 py-6 text-left transition-[padding] duration-500 ease-editorial hover:pl-3 sm:gap-8"
      >
        <span className="font-mono text-[12px] tabular-nums text-ink-faint">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h3
            className={`font-display text-3xl leading-tight tracking-tight transition-colors duration-300 sm:text-5xl ${
              isOpen ? "text-signal" : "text-ink group-hover:text-signal"
            }`}
          >
            {project.title}
            {project.featured && (
              <sup className="ml-2 align-super font-mono text-[10px] uppercase tracking-widest text-signal">
                Flagship
              </sup>
            )}
          </h3>
          <p className="mt-1 font-mono text-[12px] text-ink-soft">
            {project.org}
          </p>
        </div>
        <span className="hidden font-mono text-[12px] tabular-nums text-ink-soft sm:block">
          {project.period}
        </span>
        <span
          className={`font-display text-3xl text-ink transition-transform duration-500 ease-editorial ${
            isOpen ? "rotate-45 text-signal" : "group-hover:rotate-90"
          }`}
          aria-hidden
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-9 sm:grid-cols-12 sm:gap-8">
              <p className="text-lg leading-relaxed text-ink sm:col-span-5">
                {project.summary}
              </p>
              <ul className="space-y-3 sm:col-span-7">
                {project.highlights.map((h, hi) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                    <span className="font-mono text-[11px] tabular-nums text-signal">
                      {String(hi + 1).padStart(2, "0")}
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 sm:col-span-12 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-rule px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {(project.links?.github || project.links?.demo) && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {project.links?.github && (
                      <RepoLink href={project.links.github} label="View on GitHub" />
                    )}
                    {project.links?.demo && (
                      <RepoLink href={project.links.demo} label="Live demo" />
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-widest text-ink transition-colors hover:text-signal"
    >
      <span className="link-underline">{label}</span>
      <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
        ↗
      </span>
    </a>
  );
}
