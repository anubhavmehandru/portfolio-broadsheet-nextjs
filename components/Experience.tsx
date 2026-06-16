"use client";

import { Section } from "./Section";
import { StaggerGroup, StaggerItem, Reveal } from "./Reveal";
import { record } from "@/lib/data";

export function Experience() {
  const { education, labels } = record;

  return (
    <Section
      id={record.id}
      number={record.number}
      kicker={record.kicker}
      title={record.title}
    >
      {/* Experience ledger */}
      <StaggerGroup className="border-t border-ink">
        {record.experience.map((job) => (
          <StaggerItem key={`${job.company}-${job.role}`}>
            <div className="grid gap-2 border-b border-rule py-7 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-3">
                <p className="font-mono text-[12px] tabular-nums text-ink-soft">
                  {job.period}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  {job.location}
                </p>
              </div>
              <div className="sm:col-span-9">
                <h3 className="font-display text-2xl text-ink sm:text-3xl">
                  {job.role}
                </h3>
                <p className="mt-0.5 font-mono text-[13px] text-signal">
                  {job.company}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {job.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-3 text-[15px] leading-relaxed text-ink-soft"
                    >
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-ink-faint" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Education block */}
      <Reveal className="mt-12">
        <div className="grid gap-4 border border-ink p-6 sm:grid-cols-12 sm:gap-6 sm:p-8">
          <div className="sm:col-span-4">
            <p className="mono-label">{labels.education}</p>
            <h3 className="mt-2 font-display text-3xl text-ink">
              {education.school}
            </h3>
            <p className="mt-1 font-mono text-[12px] text-ink-soft">
              {education.period}
            </p>
            <p className="mt-3 inline-block bg-signal px-2 py-0.5 font-mono text-[12px] text-on-signal">
              {labels.gpaPrefix} {education.gpa}
            </p>
          </div>
          <div className="sm:col-span-8">
            <p className="text-lg leading-relaxed text-ink">{education.degree}</p>
            <p className="mt-5 mono-label">{labels.coursework}</p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
              {education.coursework.map((c) => (
                <span key={c} className="font-mono text-[13px] text-ink-soft">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
