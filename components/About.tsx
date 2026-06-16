"use client";

import { Section } from "./Section";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";
import { about } from "@/lib/data";

export function About() {
  return (
    <Section id={about.id} number={about.number} kicker={about.kicker}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <p className="font-display text-2xl leading-[1.3] text-ink sm:text-[2rem]">
            <span className="float-left mr-3 mt-1 font-display text-[5.5rem] font-semibold leading-[0.7] text-signal">
              {about.intro.charAt(0)}
            </span>
            {about.intro.slice(1)}
          </p>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
            {about.philosophy}
          </p>
        </Reveal>

        <StaggerGroup className="flex flex-col justify-end gap-0 divide-y divide-rule border-t border-rule lg:col-span-5">
          {about.stats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="flex items-baseline justify-between py-4">
                <span className="font-mono text-[12px] uppercase tracking-wider text-ink-soft">
                  {s.label}
                </span>
                <span className="font-display text-4xl tabular-nums text-ink sm:text-5xl">
                  {s.value}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </Section>
  );
}
