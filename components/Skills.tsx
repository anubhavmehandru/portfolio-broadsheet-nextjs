"use client";

import { Section } from "./Section";
import { StaggerGroup, StaggerItem } from "./Reveal";
import { skills } from "@/lib/data";

export function Skills() {
  const ticker = skills.groups.flatMap((g) => g.items);

  return (
    <>
      {/* Edge-to-edge ticker tape */}
      <div className="relative overflow-hidden border-y border-ink bg-ink py-3 text-paper">
        <div className="flex w-max animate-marquee gap-0 will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {ticker.map((t, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="flex items-center font-mono text-[13px] uppercase tracking-widest"
                >
                  <span className="px-5">{t}</span>
                  <span className="text-signal">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Section
        id={skills.id}
        number={skills.number}
        kicker={skills.kicker}
        title={skills.title}
      >
        <StaggerGroup className="divide-y divide-rule border-t border-ink">
          {skills.groups.map((group, gi) => (
            <StaggerItem key={group.label}>
              <div className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                <div className="flex items-baseline gap-3 sm:col-span-4">
                  <span className="font-mono text-[12px] tabular-nums text-ink-faint">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl text-ink">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 sm:col-span-8">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[14px] text-ink-soft transition-colors hover:text-signal"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>
    </>
  );
}
