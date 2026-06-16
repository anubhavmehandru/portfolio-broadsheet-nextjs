"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MaskLine } from "./Reveal";
import { hero, profile, site } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative mx-auto max-w-6xl px-6 pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* Masthead rule */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        className="flex items-center justify-between border-y border-ink py-2"
      >
        <span className="mono-label text-ink">{site.masthead.left}</span>
        <span className="mono-label hidden text-ink sm:inline">
          {site.masthead.center}
        </span>
        <span className="mono-label text-ink">{site.masthead.right}</span>
      </motion.div>

      <motion.div style={{ y, opacity: fade }}>
        {/* Name */}
        <h1 className="mt-8 font-display font-medium leading-[0.86] tracking-mega text-ink">
          <MaskLine
            delay={0.05}
            className="text-[15vw] sm:text-[15vw] lg:text-[12rem]"
          >
            {hero.firstName}
          </MaskLine>
          <MaskLine
            delay={0.18}
            className={`text-[13.5vw] sm:text-[15vw] lg:text-[12rem] ${
              hero.lastNameItalic ? "italic" : ""
            }`}
          >
            {hero.lastName}
          </MaskLine>
        </h1>

        {/* Sub row — asymmetric */}
        <div className="mt-10 grid gap-8 border-t border-rule pt-6 sm:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            className="sm:col-span-5"
          >
            <p className="mono-label">{hero.disciplineLabel}</p>
            <p className="mt-1 font-display text-2xl sm:text-3xl">
              {profile.role}
            </p>
            <p className="mt-1 font-mono text-[13px] text-ink-soft">
              {hero.roleSub}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.62 }}
            className="sm:col-span-7"
          >
            <p className="mono-label">{hero.statementLabel}</p>
            <p className="mt-1 max-w-md text-lg leading-relaxed text-ink-soft">
              {hero.statement}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={hero.ctaPrimary.href}
                className="group inline-flex items-center gap-2 bg-ink px-5 py-2.5 font-mono text-[12px] uppercase tracking-widest text-paper transition-colors hover:bg-signal hover:text-on-signal"
              >
                {hero.ctaPrimary.label}
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href={hero.ctaSecondary.href}
                className="link-underline font-mono text-[12px] uppercase tracking-widest text-ink"
              >
                {hero.ctaSecondary.label}
              </a>
              <a
                href={site.resume.href}
                download
                className="group inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-widest text-ink transition-colors hover:text-signal"
              >
                <span className="link-underline">{site.resume.label}</span>
                <span className="transition-transform group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Availability marker */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="mono-label mt-12"
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
        {hero.availability}
      </motion.p>
    </section>
  );
}
