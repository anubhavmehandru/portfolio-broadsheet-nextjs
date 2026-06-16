"use client";

import { Reveal } from "./Reveal";
import { contact, profile } from "@/lib/data";

export function Contact() {
  return (
    <section id={contact.id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:py-32">
      <Reveal>
        <div className="border-t border-ink pt-4">
          <div className="flex items-baseline justify-between">
            <span className="mono-label text-ink">{contact.kicker}</span>
            <span className="font-mono text-[12px] text-ink-faint">
              § {contact.number}
            </span>
          </div>

          <h2 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.92] tracking-mega text-ink sm:text-8xl">
            {contact.titleLead}
            <br />
            <span className="italic text-signal">{contact.titleItalic}</span>{" "}
            {contact.titleTail}
          </h2>

          <div className="mt-12 grid gap-10 border-t border-rule pt-8 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="mono-label">{contact.directLabel}</p>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline mt-2 inline-block font-display text-2xl text-ink sm:text-4xl"
              >
                {profile.email}
              </a>
              <p className="mt-6 mono-label">{contact.phoneLabel}</p>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="link-underline mt-1 inline-block font-mono text-lg text-ink"
              >
                {profile.phone}
              </a>
            </div>

            <div className="sm:col-span-5">
              <p className="mono-label">{contact.elsewhereLabel}</p>
              <ul className="mt-2 space-y-2">
                {contact.socials.map((s) => (
                  <ContactLink key={s.label} href={s.href} label={s.label} />
                ))}
              </ul>

              <p className="mt-6 mono-label">{contact.basedLabel}</p>
              <p className="mt-1 font-mono text-[14px] text-ink-soft">
                {profile.location}
              </p>

              <p className="mt-6 mono-label">{contact.languagesLabel}</p>
              <p className="mt-1 font-mono text-[14px] text-ink-soft">
                {contact.languages.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ContactLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-baseline justify-between border-b border-rule py-2 font-mono text-[15px] text-ink transition-colors hover:text-signal"
      >
        <span className="link-underline">{label}</span>
        <span className="transition-transform group-hover:translate-x-1">↗</span>
      </a>
    </li>
  );
}
